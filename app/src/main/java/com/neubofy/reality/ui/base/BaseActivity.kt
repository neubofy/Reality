package com.neubofy.reality.ui.base

import android.app.Dialog
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.os.Bundle
import android.provider.Settings
import android.view.View
import android.view.ViewGroup
import android.view.Gravity
import android.view.Window
import android.widget.FrameLayout
import android.widget.TextView
import android.widget.ImageView
import android.view.animation.AnimationUtils
import androidx.appcompat.app.AppCompatActivity
import androidx.localbroadcastmanager.content.LocalBroadcastManager
import com.google.android.material.snackbar.Snackbar
import com.neubofy.reality.R
import com.neubofy.reality.utils.NetworkIssueReporter
import com.neubofy.reality.utils.NetworkUtils
import com.neubofy.reality.utils.ThemeManager

/**
 * Base Activity to apply global personalization (Theming, Backgrounds, Glassmorphism).
 */
open class BaseActivity : AppCompatActivity() {

    private var loadingDialog: Dialog? = null
    private var networkBanner: Snackbar? = null
    private var networkBannerMessage: String? = null
    private var lastValidatedInternet: Boolean? = null

    private val networkIssueReceiver = object : android.content.BroadcastReceiver() {
        override fun onReceive(context: android.content.Context?, intent: android.content.Intent?) {
            refreshNetworkBanner()
        }
    }

    private val networkCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) = refreshNetworkBannerOnMainThread()
        override fun onLost(network: Network) = refreshNetworkBannerOnMainThread()
        override fun onCapabilitiesChanged(network: Network, capabilities: NetworkCapabilities) {
            refreshNetworkBannerOnMainThread()
        }
    }

    private var networkCallbackRegistered = false

    override fun attachBaseContext(newBase: android.content.Context) {
        val scale = ThemeManager.getFontSizeScale(newBase)
        val config = android.content.res.Configuration(newBase.resources.configuration)
        config.fontScale = scale
        val context = newBase.createConfigurationContext(config)
        super.attachBaseContext(context)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        ThemeManager.applyTheme(this)
        ThemeManager.applyAccentTheme(this)
        
        // Elite Motion: Apply Activity Transitions
        applyEliteTransitions()
        
        super.onCreate(savedInstanceState)
    }

    private fun applyEliteTransitions() {
        val preset = ThemeManager.getMotionPreset(this)
        // Note: For real "Stiff" vs "Bouncy", we'd use custom XML animations with different interpolators.
        // For now, we'll map them to system/app animations or overridePendingTransition.
        // In a real premium app, we'd have Anim/motion_stiff_enter.xml etc.
    }

    private val identityUpdateReceiver = object : android.content.BroadcastReceiver() {
        override fun onReceive(context: android.content.Context?, intent: android.content.Intent?) {
            if (intent == null || isFinishing || isDestroyed) return
            
            hideLoading()
            onIdentityUpdated()
        }
    }

    override fun onResume() {
        super.onResume()
        // Re-enforce Edge-to-Edge flags (Fixes nav bar glitch on back nav)
        ThemeManager.enforceEdgeToEdge(this)
        
        // Apply Global Background (Color + Pattern)
        ThemeManager.applyAppBackground(window.decorView)

        // Recursively apply all personalization
        // Force Insets Update to prevent spacing glitches
        val rootView = findViewById<View>(android.R.id.content)
        if (rootView != null) {
            ThemeManager.applyGlobalPersonalization(rootView)
            androidx.core.view.ViewCompat.requestApplyInsets(rootView)
        }

        val filter = android.content.IntentFilter().apply {
            addAction("com.neubofy.reality.IDENTITY_UPDATED")
        }
        androidx.localbroadcastmanager.content.LocalBroadcastManager.getInstance(this).registerReceiver(
            identityUpdateReceiver,
            filter
        )
        LocalBroadcastManager.getInstance(this).registerReceiver(
            networkIssueReceiver,
            IntentFilter(NetworkIssueReporter.action())
        )
        registerNetworkCallback()
        refreshNetworkBanner()
    }

    override fun onPause() {
        LocalBroadcastManager.getInstance(this).unregisterReceiver(networkIssueReceiver)
        if (networkCallbackRegistered) {
            val connectivityManager = getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
            connectivityManager.unregisterNetworkCallback(networkCallback)
            networkCallbackRegistered = false
        }
        networkBanner?.dismiss()
        networkBanner = null
        networkBannerMessage = null
        super.onPause()
        androidx.localbroadcastmanager.content.LocalBroadcastManager.getInstance(this).unregisterReceiver(identityUpdateReceiver)
    }

    private fun registerNetworkCallback() {
        if (networkCallbackRegistered) return
        val connectivityManager = getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        try {
            connectivityManager.registerDefaultNetworkCallback(networkCallback)
            networkCallbackRegistered = true
        } catch (e: RuntimeException) {
            com.neubofy.reality.utils.TerminalLogger.log("NETWORK: Unable to monitor connectivity - ${e.message}")
        }
    }

    private fun refreshNetworkBannerOnMainThread() {
        runOnUiThread { refreshNetworkBanner() }
    }

    private fun refreshNetworkBanner() {
        if (isFinishing || isDestroyed) return

        val hasInternet = NetworkUtils.isInternetAvailable(this)
        val hadValidatedInternet = lastValidatedInternet
        lastValidatedInternet = hasInternet
        if (hadValidatedInternet == false && hasInternet) {
            NetworkIssueReporter.clearLastRequestFailure(this)
        }
        val requestFailure = NetworkIssueReporter.getLastRequestFailure(this)
        val message = when {
            !hasInternet -> "Internet connection unavailable. Check Wi-Fi or mobile data."
            requestFailure != null -> requestFailure
            else -> null
        }

        if (message == null) {
            networkBanner?.dismiss()
            networkBanner = null
            networkBannerMessage = null
            return
        }

        if (networkBannerMessage == message && networkBanner != null) return

        networkBanner?.dismiss()
        val banner = Snackbar.make(
            findViewById(android.R.id.content),
            message,
            Snackbar.LENGTH_INDEFINITE
        )
        when (val params = banner.view.layoutParams) {
            is FrameLayout.LayoutParams -> params.gravity = Gravity.TOP
            is androidx.coordinatorlayout.widget.CoordinatorLayout.LayoutParams -> params.gravity = Gravity.TOP
        }
        banner.setBackgroundTint(Color.rgb(155, 44, 44))
        banner.setTextColor(Color.WHITE)
        banner.setActionTextColor(Color.WHITE)
        if (hasInternet) {
            banner.setAction("Dismiss") {
                NetworkIssueReporter.clearLastRequestFailure(this)
            }
        } else {
            banner.setAction("Settings") {
                startActivity(Intent(Settings.ACTION_WIRELESS_SETTINGS))
            }
        }
        banner.addCallback(object : Snackbar.Callback() {
            override fun onDismissed(transientBottomBar: Snackbar?, event: Int) {
                if (networkBanner === banner) {
                    networkBanner = null
                    networkBannerMessage = null
                }
            }
        })
        networkBanner = banner
        networkBannerMessage = message
        banner.show()
    }

    open fun onIdentityUpdated() {
        // Can be overridden by subclasses to update UI dynamically
    }
    
    override fun setContentView(layoutResID: Int) {
        super.setContentView(layoutResID)
        applyGlobalPersonalization()
    }
    
    override fun setContentView(view: View?) {
        super.setContentView(view)
        applyGlobalPersonalization()
    }
    
    override fun setContentView(view: View?, params: ViewGroup.LayoutParams?) {
        super.setContentView(view, params)
        applyGlobalPersonalization()
    }

    private fun applyGlobalPersonalization() {
        val rootView = findViewById<View>(android.R.id.content)
        if (rootView != null) {
            ThemeManager.applyGlobalPersonalization(rootView)
        }
    }

    private val loadingHandler = android.os.Handler(android.os.Looper.getMainLooper())
    private val hideLoadingRunnable = Runnable { hideLoading() }

    fun showLoading(message: String = "Loading...") {
        runOnUiThread {
            if (isFinishing || isDestroyed) return@runOnUiThread
            
            loadingHandler.removeCallbacks(hideLoadingRunnable)
            
            if (loadingDialog == null) {
                loadingDialog = Dialog(this@BaseActivity, android.R.style.Theme_Black_NoTitleBar_Fullscreen).apply {
                    requestWindowFeature(Window.FEATURE_NO_TITLE)
                    setContentView(R.layout.fragment_auth_loading)
                    window?.setBackgroundDrawableResource(android.R.color.transparent)
                    setCancelable(false)
                }
            }
            
            loadingDialog?.findViewById<TextView>(R.id.tv_loading_message)?.apply {
                text = message
                startAnimation(AnimationUtils.loadAnimation(this@BaseActivity, R.anim.pulse_alpha))
            }

            loadingDialog?.findViewById<ImageView>(R.id.iv_logo)?.apply {
                startAnimation(AnimationUtils.loadAnimation(this@BaseActivity, R.anim.pulse_zoom))
            }
            
            if (loadingDialog?.isShowing == false) {
                loadingDialog?.show()
            }
            
            // Safety timeout: 5 seconds max
            loadingHandler.postDelayed(hideLoadingRunnable, 5000)
        }
    }

    fun hideLoading() {
        runOnUiThread {
            if (isFinishing || isDestroyed) return@runOnUiThread
            loadingHandler.removeCallbacks(hideLoadingRunnable)
            if (loadingDialog?.isShowing == true) {
                loadingDialog?.dismiss()
            }
        }
    }
}
