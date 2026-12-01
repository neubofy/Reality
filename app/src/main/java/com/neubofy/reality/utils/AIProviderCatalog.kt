package com.neubofy.reality.utils

import android.content.Context

/**
 * Vast BYOK (Bring Your Own Key) Multi-Provider AI Catalog for Nightly Protocol.
 *
 * Zero developer servers — requests go directly from the user's device to their
 * chosen provider using their own encrypted API key stored in SecurePreferences.
 */
object AIProviderCatalog {

    enum class ApiFormat {
        OPENAI_COMPATIBLE,
        ANTHROPIC_MESSAGES
    }

    data class AIProvider(
        val id: String,
        val displayName: String,
        val baseUrl: String,
        val models: List<String>,
        val apiFormat: ApiFormat = ApiFormat.OPENAI_COMPATIBLE,
        val requiresApiKey: Boolean = true,
        val keyHint: String = "Paste your API key",
        val docsUrl: String = ""
    )

    private const val PREFS_NAME = "ai_prefs"
    private const val KEY_ACTIVE_PROVIDER = "nightly_ai_provider"
    private const val KEY_ACTIVE_MODEL = "nightly_model"
    private const val KEY_CUSTOM_BASE_URL = "nightly_custom_base_url"

    val PROVIDERS: List<AIProvider> = listOf(
        AIProvider(
            id = "gemini",
            displayName = "Google Gemini",
            baseUrl = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
            models = listOf(
                "gemini-2.5-flash",
                "gemini-2.5-pro",
                "gemini-2.5-flash-lite",
                "gemini-2.0-flash",
                "gemini-2.0-flash-lite"
            ),
            keyHint = "AIza...",
            docsUrl = "https://aistudio.google.com/apikey"
        ),
        AIProvider(
            id = "openai",
            displayName = "OpenAI",
            baseUrl = "https://api.openai.com/v1/chat/completions",
            models = listOf(
                "gpt-4.1-mini",
                "gpt-4.1",
                "gpt-4.1-nano",
                "gpt-4o-mini",
                "gpt-4o",
                "o4-mini",
                "o3-mini"
            ),
            keyHint = "sk-...",
            docsUrl = "https://platform.openai.com/api-keys"
        ),
        AIProvider(
            id = "anthropic",
            displayName = "Anthropic Claude",
            baseUrl = "https://api.anthropic.com/v1/messages",
            models = listOf(
                "claude-sonnet-4-20250514",
                "claude-3-7-sonnet-20250219",
                "claude-3-5-haiku-20241022",
                "claude-3-5-sonnet-20241022"
            ),
            apiFormat = ApiFormat.ANTHROPIC_MESSAGES,
            keyHint = "sk-ant-...",
            docsUrl = "https://console.anthropic.com/settings/keys"
        ),
        AIProvider(
            id = "openrouter",
            displayName = "OpenRouter (200+ Models)",
            baseUrl = "https://openrouter.ai/api/v1/chat/completions",
            models = listOf(
                "google/gemini-2.5-flash",
                "openai/gpt-4.1-mini",
                "anthropic/claude-sonnet-4",
                "deepseek/deepseek-chat-v3-0324",
                "meta-llama/llama-3.3-70b-instruct",
                "qwen/qwen-2.5-72b-instruct",
                "mistralai/mistral-large"
            ),
            keyHint = "sk-or-v1-...",
            docsUrl = "https://openrouter.ai/keys"
        ),
        AIProvider(
            id = "groq",
            displayName = "Groq (Ultra-Fast)",
            baseUrl = "https://api.groq.com/openai/v1/chat/completions",
            models = listOf(
                "llama-3.3-70b-versatile",
                "llama-3.1-8b-instant",
                "deepseek-r1-distill-llama-70b",
                "qwen-qwq-32b",
                "gemma2-9b-it"
            ),
            keyHint = "gsk_...",
            docsUrl = "https://console.groq.com/keys"
        ),
        AIProvider(
            id = "deepseek",
            displayName = "DeepSeek",
            baseUrl = "https://api.deepseek.com/v1/chat/completions",
            models = listOf(
                "deepseek-chat",
                "deepseek-reasoner"
            ),
            keyHint = "sk-...",
            docsUrl = "https://platform.deepseek.com/api_keys"
        ),
        AIProvider(
            id = "mistral",
            displayName = "Mistral AI",
            baseUrl = "https://api.mistral.ai/v1/chat/completions",
            models = listOf(
                "mistral-small-latest",
                "mistral-large-latest",
                "open-mistral-nemo",
                "codestral-latest"
            ),
            keyHint = "Mistral API key",
            docsUrl = "https://console.mistral.ai/api-keys"
        ),
        AIProvider(
            id = "xai",
            displayName = "xAI (Grok)",
            baseUrl = "https://api.x.ai/v1/chat/completions",
            models = listOf(
                "grok-3-mini",
                "grok-3",
                "grok-2-latest"
            ),
            keyHint = "xai-...",
            docsUrl = "https://console.x.ai/"
        ),
        AIProvider(
            id = "perplexity",
            displayName = "Perplexity",
            baseUrl = "https://api.perplexity.ai/chat/completions",
            models = listOf(
                "sonar",
                "sonar-pro",
                "sonar-reasoning"
            ),
            keyHint = "pplx-...",
            docsUrl = "https://www.perplexity.ai/settings/api"
        ),
        AIProvider(
            id = "together",
            displayName = "Together AI",
            baseUrl = "https://api.together.xyz/v1/chat/completions",
            models = listOf(
                "meta-llama/Llama-3.3-70B-Instruct-Turbo",
                "deepseek-ai/DeepSeek-V3",
                "Qwen/Qwen2.5-72B-Instruct-Turbo",
                "mistralai/Mixtral-8x22B-Instruct-v0.1"
            ),
            keyHint = "Together API key",
            docsUrl = "https://api.together.xyz/settings/api-keys"
        ),
        AIProvider(
            id = "fireworks",
            displayName = "Fireworks AI",
            baseUrl = "https://api.fireworks.ai/inference/v1/chat/completions",
            models = listOf(
                "accounts/fireworks/models/llama-v3p3-70b-instruct",
                "accounts/fireworks/models/deepseek-v3",
                "accounts/fireworks/models/qwen2p5-72b-instruct"
            ),
            keyHint = "fw_...",
            docsUrl = "https://fireworks.ai/account/api-keys"
        ),
        AIProvider(
            id = "cerebras",
            displayName = "Cerebras",
            baseUrl = "https://api.cerebras.ai/v1/chat/completions",
            models = listOf(
                "llama-3.3-70b",
                "llama3.1-8b",
                "qwen-3-32b"
            ),
            keyHint = "csk-...",
            docsUrl = "https://cloud.cerebras.ai/"
        ),
        AIProvider(
            id = "sambanova",
            displayName = "SambaNova",
            baseUrl = "https://api.sambanova.ai/v1/chat/completions",
            models = listOf(
                "Meta-Llama-3.3-70B-Instruct",
                "DeepSeek-R1-Distill-Llama-70B",
                "Qwen2.5-72B-Instruct"
            ),
            keyHint = "SambaNova API key",
            docsUrl = "https://cloud.sambanova.ai/apis"
        ),
        AIProvider(
            id = "cohere",
            displayName = "Cohere",
            baseUrl = "https://api.cohere.ai/compatibility/v1/chat/completions",
            models = listOf(
                "command-a-03-2025",
                "command-r-plus",
                "command-r"
            ),
            keyHint = "Cohere API key",
            docsUrl = "https://dashboard.cohere.com/api-keys"
        ),
        AIProvider(
            id = "huggingface",
            displayName = "Hugging Face Inference",
            baseUrl = "https://router.huggingface.co/v1/chat/completions",
            models = listOf(
                "meta-llama/Llama-3.3-70B-Instruct",
                "Qwen/Qwen2.5-72B-Instruct",
                "mistralai/Mistral-Small-24B-Instruct-2501"
            ),
            keyHint = "hf_...",
            docsUrl = "https://huggingface.co/settings/tokens"
        ),
        AIProvider(
            id = "custom",
            displayName = "Custom / Local (Ollama, LM Studio, OpenAI-Compatible)",
            baseUrl = "http://127.0.0.1:11434/v1/chat/completions",
            models = listOf(
                "llama3.2",
                "qwen2.5:7b",
                "gemma3:4b",
                "mistral"
            ),
            requiresApiKey = false,
            keyHint = "Optional API key (leave blank for local Ollama)"
        )
    )

    fun getProviderById(id: String?): AIProvider {
        return PROVIDERS.firstOrNull { it.id == id } ?: PROVIDERS.first()
    }

    fun getActiveProvider(context: Context): AIProvider {
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        val savedId = prefs.getString(KEY_ACTIVE_PROVIDER, "gemini")
        return getProviderById(savedId)
    }

    fun setActiveProvider(context: Context, providerId: String) {
        val provider = getProviderById(providerId)
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        val editor = prefs.edit().putString(KEY_ACTIVE_PROVIDER, provider.id)
        val currentModel = prefs.getString(KEY_ACTIVE_MODEL, null)
        if (currentModel.isNullOrBlank() || currentModel.startsWith("@cf/")) {
            editor.putString(KEY_ACTIVE_MODEL, provider.models.first())
        }
        editor.apply()
    }

    fun getActiveModel(context: Context): String {
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        val provider = getActiveProvider(context)
        val saved = prefs.getString(KEY_ACTIVE_MODEL, null)
        return if (!saved.isNullOrBlank() && !saved.startsWith("@cf/")) {
            saved
        } else {
            provider.models.first()
        }
    }

    fun setActiveModel(context: Context, model: String) {
        SecurePreferences.get(context, PREFS_NAME)
            .edit()
            .putString(KEY_ACTIVE_MODEL, model.trim())
            .apply()
    }

    fun getApiKey(context: Context, providerId: String): String {
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        val key = prefs.getString("api_key_$providerId", null)
        if (!key.isNullOrBlank()) return key
        // Backward compatibility with legacy gemini_api_key
        if (providerId == "gemini") {
            return prefs.getString("gemini_api_key", "") ?: ""
        }
        return ""
    }

    fun setApiKey(context: Context, providerId: String, apiKey: String) {
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        val editor = prefs.edit().putString("api_key_$providerId", apiKey.trim())
        if (providerId == "gemini") {
            editor.putString("gemini_api_key", apiKey.trim())
        }
        editor.apply()
    }

    fun getCustomBaseUrl(context: Context): String {
        val prefs = SecurePreferences.get(context, PREFS_NAME)
        return prefs.getString(KEY_CUSTOM_BASE_URL, "http://127.0.0.1:11434/v1/chat/completions")
            ?: "http://127.0.0.1:11434/v1/chat/completions"
    }

    fun setCustomBaseUrl(context: Context, url: String) {
        SecurePreferences.get(context, PREFS_NAME)
            .edit()
            .putString(KEY_CUSTOM_BASE_URL, url.trim())
            .apply()
    }

    fun getResolvedEndpoint(context: Context, provider: AIProvider): String {
        return if (provider.id == "custom") {
            getCustomBaseUrl(context).ifBlank { provider.baseUrl }
        } else {
            provider.baseUrl
        }
    }
}
