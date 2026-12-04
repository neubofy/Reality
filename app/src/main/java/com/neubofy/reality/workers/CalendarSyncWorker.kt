package com.neubofy.reality.workers

import android.content.Context
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import com.neubofy.reality.data.db.AppDatabase
import com.neubofy.reality.data.db.CalendarEvent
import com.neubofy.reality.utils.TerminalLogger
import java.util.Calendar
import java.util.concurrent.TimeUnit

/**
 * Smart Current-Day Calendar Sync Worker (Zero-Backend WorkManager Polling)
 *
 * Sync Logic:
 * 1. Always fetches events for the CURRENT DAY (00:00 -> 24:00 local time).
 * 2. If the calendar day changed since last sync -> clears stale Google events and inserts today's events fresh.
 * 3. Same day -> smart diff:
 *    - Same eventId + title + time -> untouched (no DB write, no notification)
 *    - Same eventId, changed title/time -> updates in place (preserving isEnabled)
 *    - New eventId -> inserts
 *    - Removed eventId -> deletes
 * 4. Interval is user-configurable in Settings (Off, 15m, 30m, 1h, 2h, 4h).
 */
class CalendarSyncWorker(context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {

    companion object {
        const val PREF_NAME = "calendar_sync"
        private const val KEY_LAST_SYNC_DATE = "last_sync_date_millis"
        const val KEY_SYNC_INTERVAL_MINUTES = "sync_interval_minutes"
        const val DEFAULT_INTERVAL_MINUTES = 30L
        const val PERIODIC_WORK_NAME = "reality_periodic_calendar_sync"
        const val ONE_TIME_WORK_NAME = "reality_manual_calendar_sync"

        val INTERVAL_OPTIONS_MINUTES = longArrayOf(0L, 15L, 30L, 60L, 120L, 240L)

        fun getSyncIntervalMinutes(context: Context): Long {
            val prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            return prefs.getLong(KEY_SYNC_INTERVAL_MINUTES, DEFAULT_INTERVAL_MINUTES)
        }

        fun getIntervalLabel(minutes: Long): String = when (minutes) {
            0L -> "Manual only (Off)"
            15L -> "Every 15 minutes"
            30L -> "Every 30 minutes"
            60L -> "Every 1 hour"
            120L -> "Every 2 hours"
            240L -> "Every 4 hours"
            else -> "Every $minutes minutes"
        }

        fun setSyncIntervalMinutes(context: Context, minutes: Long) {
            val clamped = if (minutes <= 0L) 0L else minutes.coerceAtLeast(15L)
            context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
                .edit()
                .putLong(KEY_SYNC_INTERVAL_MINUTES, clamped)
                .apply()
            schedulePeriodicSync(context)
        }

        fun schedulePeriodicSync(context: Context) {
            val appContext = context.applicationContext
            val workManager = WorkManager.getInstance(appContext)
            val intervalMinutes = getSyncIntervalMinutes(appContext)

            if (intervalMinutes <= 0L) {
                workManager.cancelUniqueWork(PERIODIC_WORK_NAME)
                TerminalLogger.log("CALENDAR SYNC: Periodic auto-sync disabled.")
                return
            }

            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .build()

            val request = PeriodicWorkRequestBuilder<CalendarSyncWorker>(
                intervalMinutes.coerceAtLeast(15L),
                TimeUnit.MINUTES
            )
                .setConstraints(constraints)
                .addTag(PERIODIC_WORK_NAME)
                .build()

            workManager.enqueueUniquePeriodicWork(
                PERIODIC_WORK_NAME,
                ExistingPeriodicWorkPolicy.UPDATE,
                request
            )
            TerminalLogger.log("CALENDAR SYNC: Scheduled periodic sync every ${intervalMinutes}m (current day).")
        }

        fun syncNow(context: Context) {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .build()

            val request = OneTimeWorkRequestBuilder<CalendarSyncWorker>()
                .setConstraints(constraints)
                .addTag(ONE_TIME_WORK_NAME)
                .build()

            WorkManager.getInstance(context.applicationContext)
                .enqueueUniqueWork(ONE_TIME_WORK_NAME, ExistingWorkPolicy.REPLACE, request)
        }
    }

    override suspend fun doWork(): Result = withContext(Dispatchers.IO) {
        try {
            if (!com.neubofy.reality.google.GoogleAuthManager.isFullWorkspaceConnected(applicationContext)) {
                TerminalLogger.log("CALENDAR SYNC: Skipped - Google Workspace not connected.")
                return@withContext Result.success()
            }

            val prefs = applicationContext.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            val selectedCalendarIds = prefs.getStringSet("selected_calendar_ids", emptySet()) ?: emptySet()
            val finalCalendarIds = if (selectedCalendarIds.isEmpty()) setOf("primary") else selectedCalendarIds

            val db = AppDatabase.getDatabase(applicationContext)
            val dao = db.calendarEventDao()

            // Always sync strictly for the current local day (00:00 -> 24:00)
            val todayStart = getTodayStartMillis()
            val todayEnd = todayStart + (24 * 60 * 60 * 1000L)
            val lastSyncDate = prefs.getLong(KEY_LAST_SYNC_DATE, 0L)
            val isDayChanged = lastSyncDate < todayStart
            val fetchedEvents = fetchCalendarEvents(applicationContext, finalCalendarIds, todayStart, todayEnd)
            com.neubofy.reality.utils.NetworkIssueReporter.clearLastRequestFailure(applicationContext)

            if (isDayChanged) {
                dao.clearGoogleEvents()
                TerminalLogger.log("CALENDAR SYNC: New day detected — cleared previous Google events")
            }

            var hasChanges = false

            if (isDayChanged) {
                dao.insertAll(fetchedEvents)
                hasChanges = fetchedEvents.isNotEmpty()
                TerminalLogger.log("CALENDAR SYNC: Fresh day sync — inserted ${fetchedEvents.size} events")
            } else {
                val existingEvents = dao.getGoogleEvents()
                val existingMap = existingEvents.associateBy { it.eventId }

                var inserted = 0
                var updated = 0
                var deleted = 0

                for (fetched in fetchedEvents) {
                    val existing = existingMap[fetched.eventId]
                    if (existing == null) {
                        dao.insertAll(listOf(fetched))
                        inserted++
                    } else if (existing.title != fetched.title ||
                        existing.startTime != fetched.startTime ||
                        existing.endTime != fetched.endTime
                    ) {
                        val updatedEvent = fetched.copy(isEnabled = existing.isEnabled)
                        dao.updateEvent(updatedEvent)
                        updated++
                        com.neubofy.reality.utils.FiredEventsCache.clearFired(applicationContext, fetched.eventId)
                    }
                }

                val fetchedIds = fetchedEvents.map { it.eventId }.toSet()
                for (existing in existingEvents) {
                    if (existing.eventId !in fetchedIds) {
                        dao.deleteByEventId(existing.eventId)
                        deleted++
                    }
                }

                hasChanges = inserted > 0 || updated > 0 || deleted > 0
                TerminalLogger.log("CALENDAR SYNC: Current-day diff — I:$inserted U:$updated D:$deleted")

                if (hasChanges) {
                    com.neubofy.reality.utils.NotificationHelper.showInfoNotification(
                        applicationContext,
                        "Calendar Synced",
                        "Today's schedule updated: $inserted new, $updated updated, $deleted removed."
                    )
                }
            }

            prefs.edit().putLong(KEY_LAST_SYNC_DATE, System.currentTimeMillis()).apply()

            if (hasChanges || isDayChanged) {
                com.neubofy.reality.utils.SmartScheduleManager.scheduleNextTransition(applicationContext)
                val intent = android.content.Intent("com.neubofy.reality.refresh.focus_mode")
                intent.setPackage(applicationContext.packageName)
                applicationContext.sendBroadcast(intent)
            }

            Result.success()
        } catch (e: Exception) {
            com.neubofy.reality.utils.NetworkIssueReporter.reportRequestFailure(applicationContext, e)
            TerminalLogger.log("CALENDAR SYNC ERROR: ${e.message}")
            val errorIntent = android.content.Intent("com.neubofy.reality.CALENDAR_SYNC_ERROR").apply {
                setPackage(applicationContext.packageName)
                putExtra("error_message", e.message)
            }
            applicationContext.sendBroadcast(errorIntent)
            Result.failure(
                androidx.work.workDataOf(
                    "error" to (e.message ?: "Unknown error"),
                    "network_error" to com.neubofy.reality.utils.NetworkIssueReporter.isNetworkFailure(e)
                )
            )
        }
    }

    private fun getTodayStartMillis(): Long {
        val cal = Calendar.getInstance()
        cal.set(Calendar.HOUR_OF_DAY, 0)
        cal.set(Calendar.MINUTE, 0)
        cal.set(Calendar.SECOND, 0)
        cal.set(Calendar.MILLISECOND, 0)
        return cal.timeInMillis
    }

    private suspend fun fetchCalendarEvents(
        context: Context,
        calendarIds: Set<String>,
        startTime: Long,
        endTime: Long
    ): List<CalendarEvent> {
        val events = mutableListOf<CalendarEvent>()
        for (calId in calendarIds) {
            val apiEvents = com.neubofy.reality.google.GoogleCalendarManager.getEvents(context, startTime, endTime, calId)
            for (gEvent in apiEvents) {
                val eventId = gEvent.id ?: continue
                val title = gEvent.summary ?: "Untitled"
                val start = gEvent.start.dateTime?.value ?: startTime
                val end = gEvent.end.dateTime?.value ?: endTime
                events.add(CalendarEvent(eventId, title, start, end, calId, isEnabled = true, source = "GOOGLE"))
            }
        }
        return events
    }
}
