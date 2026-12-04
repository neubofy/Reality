package com.neubofy.reality.utils

import android.content.Context
import android.content.Intent
import androidx.localbroadcastmanager.content.LocalBroadcastManager
import java.io.IOException
import java.net.ConnectException
import java.net.NoRouteToHostException
import java.net.SocketException
import java.net.SocketTimeoutException
import java.net.UnknownHostException
import javax.net.ssl.SSLException

object NetworkIssueReporter {
    private const val PREFS_NAME = "network_issue_state"
    private const val KEY_LAST_ISSUE = "last_issue"
    private const val ACTION_NETWORK_ISSUE_CHANGED = "com.neubofy.reality.NETWORK_ISSUE_CHANGED"

    fun reportRequestFailure(context: Context, error: Throwable) {
        val message = toUserMessage(error) ?: return
        val appContext = context.applicationContext
        appContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_LAST_ISSUE, message)
            .apply()
        notifyChanged(appContext)
    }

    fun isNetworkFailure(error: Throwable): Boolean = toUserMessage(error) != null

    fun getLastRequestFailure(context: Context): String? =
        context.applicationContext
            .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getString(KEY_LAST_ISSUE, null)

    fun clearLastRequestFailure(context: Context) {
        context.applicationContext
            .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .remove(KEY_LAST_ISSUE)
            .apply()
        notifyChanged(context.applicationContext)
    }

    fun notifyConnectivityChanged(context: Context) {
        notifyChanged(context.applicationContext)
    }

    private fun notifyChanged(context: Context) {
        LocalBroadcastManager.getInstance(context)
            .sendBroadcast(Intent(ACTION_NETWORK_ISSUE_CHANGED))
    }

    fun action(): String = ACTION_NETWORK_ISSUE_CHANGED

    private fun toUserMessage(error: Throwable): String? {
        var current: Throwable? = error
        while (current != null) {
            when (current) {
                is UnknownHostException -> {
                    val host = Regex("""['"]([^'"]+)['"]""")
                        .find(current.message.orEmpty())
                        ?.groupValues
                        ?.getOrNull(1)
                    return if (host.isNullOrBlank()) {
                        "Could not resolve a server address. Check your internet or DNS connection."
                    } else {
                        "Could not resolve $host. Check your internet or DNS connection."
                    }
                }
                is SocketTimeoutException ->
                    return "The internet request timed out. Check your connection and try again."
                is ConnectException, is NoRouteToHostException ->
                    return "Could not connect to the internet service. Check your connection and try again."
                is SocketException ->
                    return "The internet connection was interrupted. Check your connection and try again."
                is SSLException ->
                    return "A secure connection to the internet service failed. Check your connection and device date/time."
                is IOException -> {
                    val message = current.message.orEmpty()
                    if (message.contains("unable to resolve host", ignoreCase = true) ||
                        message.contains("no address associated with hostname", ignoreCase = true) ||
                        message.contains("failed to connect", ignoreCase = true) ||
                        message.contains("connection refused", ignoreCase = true) ||
                        message.contains("connection aborted", ignoreCase = true) ||
                        message.contains("unexpected end of stream", ignoreCase = true) ||
                        message.contains("unable to tunnel", ignoreCase = true) ||
                        message.contains("failed to establish a new connection", ignoreCase = true) ||
                        message.contains("network is unreachable", ignoreCase = true) ||
                        message.contains("connection reset", ignoreCase = true) ||
                        message.contains("timed out", ignoreCase = true)
                    ) {
                        return "The internet request failed. Check your connection and try again."
                    }
                }
            }
            current = current.cause
        }
        return null
    }
}
