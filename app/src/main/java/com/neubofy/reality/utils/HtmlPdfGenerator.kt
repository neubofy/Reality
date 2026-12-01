package com.neubofy.reality.utils

import android.content.Context
import android.graphics.pdf.PdfDocument
import android.webkit.WebView
import android.webkit.WebViewClient
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileOutputStream
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

object HtmlPdfGenerator {

    /**
     * Generates a PDF from an HTML string using an isolated, hardened WebView.
     * Ensures file/content/JS access are disabled and WebView is always destroyed.
     */
    suspend fun generatePdf(context: Context, htmlContent: String, outputFile: File): File {
        return withContext(Dispatchers.Main) {
            suspendCancellableCoroutine { continuation ->
                var webView: WebView? = null
                fun cleanup() {
                    try {
                        webView?.stopLoading()
                        webView?.destroy()
                    } catch (_: Exception) {}
                    webView = null
                }

                continuation.invokeOnCancellation { cleanup() }

                try {
                    val wv = WebView(context.applicationContext)
                    webView = wv
                    wv.settings.apply {
                        javaScriptEnabled = false
                        allowFileAccess = false
                        allowContentAccess = false
                        @Suppress("DEPRECATION")
                        allowFileAccessFromFileURLs = false
                        @Suppress("DEPRECATION")
                        allowUniversalAccessFromFileURLs = false
                        blockNetworkLoads = true
                    }

                    val printWidth = 794 // A4 width at ~96dpi
                    wv.layout(0, 0, printWidth, 1)

                    wv.webViewClient = object : WebViewClient() {
                        override fun onPageFinished(view: WebView, url: String) {
                            val document = PdfDocument()
                            try {
                                var contentHeight = view.measuredHeight
                                val internalHeight = (view.contentHeight * view.scale).toInt()
                                if (internalHeight > contentHeight) contentHeight = internalHeight
                                if (contentHeight < 1123) contentHeight = 1123

                                view.layout(0, 0, printWidth, contentHeight)

                                val pageInfo = PdfDocument.PageInfo.Builder(printWidth, contentHeight, 1).create()
                                val page = document.startPage(pageInfo)
                                view.draw(page.canvas)
                                document.finishPage(page)

                                FileOutputStream(outputFile).use { fos ->
                                    document.writeTo(fos)
                                }

                                if (continuation.isActive) {
                                    continuation.resume(outputFile)
                                }
                            } catch (e: Exception) {
                                if (continuation.isActive) {
                                    continuation.resumeWithException(e)
                                }
                            } finally {
                                try { document.close() } catch (_: Exception) {}
                                cleanup()
                            }
                        }
                    }

                    wv.loadDataWithBaseURL(null, htmlContent, "text/html", "UTF-8", null)
                } catch (e: Exception) {
                    cleanup()
                    if (continuation.isActive) {
                        continuation.resumeWithException(e)
                    }
                }
            }
        }
    }
}
