package com.neubofy.reality.utils

import android.content.Context

/**
 * FeatureManager — Reality is 100% free with all features enabled out of the box.
 */
class FeatureManager(@Suppress("UNUSED_PARAMETER") private val context: Context) {
    fun isRealityProEnabled(): Boolean = true
    fun isRealityProVerified(): Boolean = true
    fun isTrialActive(): Boolean = false
    fun isTapasyaEnabled(): Boolean = true
    fun isReminderEnabled(): Boolean = true
    fun isHealthConnectEnabled(): Boolean = true
    fun isNightlyEnabled(): Boolean = true
}
