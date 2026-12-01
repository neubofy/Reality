# Reality — Free, Local-First Focus & Productivity App for Android

**Reality** helps you stay focused, block distractions, track deep work, and plan your days — **100% free, with zero developer backend servers, no subscriptions, and no ads.**

Every feature is unlocked out of the box, and all code is open here on GitHub so anyone can inspect how it works.

---

## What Reality Does (Features & Everyday Use Cases)

* **App & Website Blocker:** Set daily usage limits per app or app group, block distracting websites in your browser, and schedule automatic focus windows.
* **Strict Mode (Anti-Bypass):** Lock your blocklist, limits, and settings with a timer or password so you cannot weaken your own rules or uninstall the app on impulse.
* **Tapasya Deep Focus (+ Tapasya Web):** Distraction-free AMOLED focus timer with pause limits. You can also run sessions on your laptop at [reality.neubofy.in/tapashya](https://reality.neubofy.in/tapashya) and sync them to your phone via QR code.
* **Nightly Protocol (BYOK Multi-Provider AI):** A guided evening routine that reviews your day, saves reflections, and helps plan tomorrow. Plug in your own API key in **Nightly Settings** from **15+ providers**:
  * Google Gemini, OpenAI, Anthropic Claude, OpenRouter (200+ models), Groq, DeepSeek, Mistral AI, xAI (Grok), Perplexity, Together AI, Fireworks AI, Cerebras, SambaNova, Cohere, Hugging Face, or any **Custom / Local OpenAI-Compatible endpoint** (Ollama, LM Studio, etc.).
* **Auto-Refreshing Today's Google Calendar Sync:** Uses Android `WorkManager` to check today's Google Calendar events on your chosen interval (`Manual`, `15m`, `30m`, `1h`, `2h`, `4h`) and automatically syncs any changes to your focus schedules.
* **Bedtime, Smart Sleep & Habits:** Automatically block distractions at bedtime, set smart wake-up alarms, track daily habits, and view steps, calories, and sleep through Android Health Connect.
* **Encrypted Google Drive Backups:** Back up your settings, habits, and focus history to your own Google Drive, encrypted on-device using your personal passphrase (`PBKDF2-HMAC-SHA256` + `AES-256-GCM`).

---

## Privacy & Zero-Backend Architecture

* **Zero Neubofy servers:** There are no Cloudflare Workers, no subscription databases, and no AI proxy servers.
* **On-device storage:** API keys, OAuth tokens, and your backup passphrase are stored in Android `EncryptedSharedPreferences`. Focus metrics, habits, and logs stay in your private local Room SQLite database.
* **Direct connections only:** Google Workspace (Calendar, Tasks, Drive, Docs) and your chosen Nightly AI provider connect directly from your phone — never through Neubofy.

---

## Repository Structure

```text
Reality/
├── app/                     # Android app (Kotlin, Jetpack Compose + XML, Room, WorkManager)
├── website/                 # Next.js website (reality.neubofy.in + Tapasya Web)
├── .github/workflows/       # Automated Android APK build & GitHub Release workflow
├── README.md
├── ABOUT.md
└── LICENSE / NOTICE
```

---

## Building From Source

### Android App
1. Open the repository in **Android Studio** (JDK 17, Android SDK 36).
2. *(Optional)* Copy `signing.properties.template` to `local.properties` if you want to sign release APKs.
3. Build a debug APK:
   ```bash
   ./gradlew assembleDebug
   ```

### Website (`website/`)
```bash
cd website
npm ci
npm run dev
```

---

## Download & Support

* **Website & Downloads:** [reality.neubofy.in](https://reality.neubofy.in)
* **GitHub Releases:** [github.com/neubofy/Reality/releases](https://github.com/neubofy/Reality/releases)
* **Issues & Feedback:** [github.com/neubofy/Reality/issues](https://github.com/neubofy/Reality/issues)
* **Email:** support@neubofy.in
