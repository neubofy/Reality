package com.neubofy.reality.receivers

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.neubofy.reality.BuildConfig
import com.neubofy.reality.utils.TerminalLogger
import com.neubofy.reality.workers.CalendarSyncWorker
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import java.io.File

/**
 * AppUpdateReceiver
 *
 * Runs when the app is updated (MY_PACKAGE_REPLACED) and also exposes
 * cleanupLegacyData() for one-time migration on first launch after an update.
 *
 * Cleans up deprecated backend/subscription/FCM/agentic-chat preferences and
 * ensures periodic WorkManager Calendar Sync is scheduled.
 */
class AppUpdateReceiver : BroadcastReceiver() {

    companion object {
        private const val MIGRATION_PREFS = "reality_migration_prefs"
        private const val KEY_CLEANED_VERSION = "cleaned_legacy_version"
        private const val CURRENT_CLEANUP_VERSION = 2

        private val DEPRECATED_PREF_NAMES = listOf(
            "reality_identity_prefs",
            "reality_identity_prefs_secure",
            "reality_pro_prefs",
            "reality_pro_prefs_secure",
            "rate_limit_prefs",
            "rate_limit_prefs_secure",
            "ai_settings"
        )

        private val DEPRECATED_REALITY_PREFS_KEYS = listOf(
            "reality_fcm_token",
            "registered_fcm_token",
            "calendar_channel_id",
            "calendar_resource_id",
            "calendar_channel_registered",
            "fcm_token_registered"
        )

        fun cleanupLegacyData(context: Context, force: Boolean = false) {
            val appContext = context.applicationContext
            val migPrefs = appContext.getSharedPreferences(MIGRATION_PREFS, Context.MODE_PRIVATE)
            val lastCleaned = migPrefs.getInt(KEY_CLEANED_VERSION, 0)
            if (!force && lastCleaned >= CURRENT_CLEANUP_VERSION) return

            try {
                // 1. Clear and remove deprecated SharedPreferences files
                val sharedPrefsDir = File(appContext.filesDir.parentFile, "shared_prefs")
                for (prefName in DEPRECATED_PREF_NAMES) {
                    try {
                        appContext.getSharedPreferences(prefName, Context.MODE_PRIVATE).edit().clear().apply()
                        val xmlFile = File(sharedPrefsDir, "$prefName.xml")
                        if (xmlFile.exists()) xmlFile.delete()
                    } catch (_: Exception) {}
                }

                // 2. Remove deprecated FCM/webhook keys from reality_prefs
                val realityPrefs = appContext.getSharedPreferences("reality_prefs", Context.MODE_PRIVATE)
                val editor = realityPrefs.edit()
                for (key in DEPRECATED_REALITY_PREFS_KEYS) {
                    editor.remove(key)
                }
                editor.apply()

                // 3. Remove legacy Pro/trial/AI-chat keys from reality_features_secure if present
                try {
                    val featPrefs = com.neubofy.reality.utils.SecurePreferences.get(appContext, "reality_features")
                    val featEditor = featPrefs.edit()
                    for (key in featPrefs.all.keys) {
                        if (key.startsWith("feature_reality_pro") ||
                            key.startsWith("trial_") ||
                            key == "feature_ai" ||
                            key == "last_subscription_validation_timestamp" ||
                            key == "reality_pro_basic_sign_in"
                        ) {
                            featEditor.remove(key)
                        }
                    }
                    featEditor.apply()
                } catch (_: Exception) {}

                // 4. Clean up legacy Cloudflare AI model selection if set
                try {
                    val aiPrefs = com.neubofy.reality.utils.SecurePreferences.get(appContext, "ai_prefs")
                    val savedModel = aiPrefs.getString("nightly_model", null)
                    if (savedModel != null && savedModel.startsWith("@cf/")) {
                        aiPrefs.edit()
                            .remove("nightly_model")
                            .remove("ai_request_count")
                            .remove("ai_request_date")
                            .apply()
                    }
                } catch (_: Exception) {}

                migPrefs.edit()
                    .putInt(KEY_CLEANED_VERSION, CURRENT_CLEANUP_VERSION)
                    .putInt("last_app_version_code", BuildConfig.VERSION_CODE)
                    .apply()

                TerminalLogger.log("MIGRATION: Cleaned deprecated backend, Pro, FCM, and AI Chat data.")
            } catch (e: Exception) {
                TerminalLogger.log("MIGRATION ERROR: ${e.message}")
            }
        }
    }

    override fun onReceive(context: Context, intent: Intent?) {
        if (intent?.action != Intent.ACTION_MY_PACKAGE_REPLACED) return

        val pendingResult = goAsync()
        val appContext = context.applicationContext

        CoroutineScope(Dispatchers.IO).launch {
            try {
                TerminalLogger.log("APP UPDATE: Running post-update cleanup and rescheduling calendar sync...")
                cleanupLegacyData(appContext, force = true)
                CalendarSyncWorker.schedulePeriodicSync(appContext)
            } catch (e: Exception) {
                TerminalLogger.log("APP UPDATE ERROR: ${e.message}")
            } finally {
                pendingResult.finish()
            }
        }
    }
}
