# Reality

**Reality** is a complete, open-source (**GNU GPL v3.0**) discipline system for Android — built with **zero developer backend servers**.

It goes far beyond a basic app blocker or habit tracker. Reality combines app & website blocking, anti-bypass Strict Mode, deep focus timers, habit & sleep tracking, Google Calendar-driven schedules, and an automated **Nightly Protocol** that writes your diaries, daily reports, and next-day plans directly into your own Google Drive, Docs, Calendar, and Tasks.

No custom servers. No subscriptions. No ads. Your data stays on your phone and inside your own Google account.

---

## The Architecture Idea: Why Use Your Own Google Account?

Most productivity apps ask you to create yet another account, store your journals and habits on their servers, and pay a monthly subscription to cover their cloud bills.

Reality takes a different approach: **you already have a Google account and have already given Google plenty of data — why not actually use the full Google platform properly?**

* **Zero Neubofy infrastructure:** There are no Neubofy databases, no Cloudflare Workers, and no AI proxy servers sitting in the middle.
* **Cross-device without our servers:** Your diaries, reports, and plans are regular Google Docs inside your own Google Drive, so you can read or edit them on any phone, tablet, or laptop.
* **Only the needed metadata is synced:** Schedules and action items sync cleanly to **Google Calendar** and **Google Tasks** — nothing bloated, nothing proprietary.
* **Why there is no built-in in-app agentic AI:** Because your entire daily record (diaries, reports, plans, tasks, and calendar) already lives cleanly inside your own Google account, **Google Gemini inside Drive, Docs, and Workspace** can read your real history and help you execute tasks natively. Google's own Gemini is way more capable than any custom agentic AI an indie app could build — and for most users it's free.

---

## Core Features

### 1. Nightly Protocol (Star Feature)
A structured evening workflow that closes your day and sets up tomorrow — with zero developer backend:
* Reviews your day's focus sessions, habits, tasks, and reflections.
* Writes your **daily diary**, **daily report**, and **next-day plan** directly into **Google Docs** in your own **Google Drive**.
* Syncs tomorrow's planned blocks and tasks to **Google Calendar** and **Google Tasks**.
* **BYOK Multi-Provider AI:** For automated nightly report/plan generation, plug in your own API key in **Nightly Settings** from 15+ providers (Google Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, DeepSeek, Mistral, xAI, Perplexity, Together, Fireworks, Cerebras, SambaNova, Cohere, Hugging Face) or point it to a local **Ollama / LM Studio** endpoint. Calls go directly from your phone to your chosen provider.

### 2. App, Website & Short-Form Blocker
* Per-app daily time limits, **App Groups** (shared limits across multiple apps), and a **Unified Blocklist**.
* Browser website/URL blocking and short-form feed blocking.
* Scheduled focus windows that activate automatically.

### 3. Strict Mode (Anti-Bypass)
* Lock your blocklists, usage limits, and settings with a timer or password so you cannot weaken your rules in a moment of impulse.
* Optional Device Admin uninstall protection to prevent impulse uninstalls while a lock is active.

### 4. Tapasya Deep Focus (+ Tapasya Web)
* Distraction-free AMOLED focus timer with configurable target duration, pause limits, and 15-minute effective focus fragments/XP.
* **Tapasya Web** ([reality.neubofy.in/tapashya](https://reality.neubofy.in/tapashya)): Run focus sessions on your desktop/laptop with optional Google Calendar sync, Picture-in-Picture mini mode, and offline QR code sync back into the Android app.

### 5. Auto-Refreshing Today's Google Calendar Sync
* Uses Android `WorkManager` to check today's Google Calendar events on your chosen interval (`Manual`, `15m`, `30m`, `1h`, `2h`, `4h`) and keep your active focus schedules in sync automatically — no webhook server required.

### 6. Habits, Bedtime, Smart Sleep & Health Connect
* Track daily habits and streaks alongside your focus stats.
* Bedtime mode to block distractions automatically at night, plus smart wake-up alarms.
* Read steps, calories, and sleep locally on-device through **Android Health Connect**.

### 7. Encrypted Google Drive Backups
* Back up your local settings, habits, and focus history to your own Google Drive.
* Encrypted on-device before upload using your personal passphrase (`PBKDF2-HMAC-SHA256` + `AES-256-GCM`).

---

## Security & Local-First Storage

* **Credentials stay on your phone:** Google OAuth tokens, BYOK AI keys, and your backup passphrase are stored in Android `EncryptedSharedPreferences`.
* **Local SQLite database:** Focus metrics, habits, blocklists, and protocol logs live in your private local Room database.
* **Direct API calls only:** Your phone talks directly to Google APIs and your chosen AI provider.
* **Bring Your Own Google Cloud (BYOC):** Optional support in **Profile → Cloud Settings** to use your own Google Cloud OAuth Client ID and Client Secret.

---

## Repository Structure

```text
Reality/
├── app/                     # Android app (Kotlin, Jetpack Compose + XML, Room, WorkManager)
├── website/                 # Next.js website (reality.neubofy.in + Tapasya Web)
├── .github/workflows/       # Android APK release build & Website CI workflows
├── README.md
├── ABOUT.md
├── LICENSE                  # GNU General Public License v3.0
└── NOTICE
```

---

## Building From Source

### Android App
1. Open the repository in **Android Studio** (JDK 17, Android SDK 36).
2. *(Optional)* Copy `signing.properties.template` to `local.properties` to sign release builds.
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

## License

Reality is free and open-source software licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE) for full details.

---

## Links & Support

* **Website:** [reality.neubofy.in](https://reality.neubofy.in)
* **Tapasya Web:** [reality.neubofy.in/tapashya](https://reality.neubofy.in/tapashya)
* **Releases & APK Downloads:** [github.com/neubofy/Reality/releases](https://github.com/neubofy/Reality/releases)
* **Issues & Contributions:** [github.com/neubofy/Reality/issues](https://github.com/neubofy/Reality/issues)
* **Email:** support@neubofy.in
