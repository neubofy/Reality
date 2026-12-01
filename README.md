# Reality

**Your discipline system, running on your own Google account.**

**Reality** is a free, open-source (**GNU GPL v3.0**) Android discipline system built with **zero developer backend servers**. It is not just another app blocker or habit tracker — it connects your daily diary, tomorrow's plan, tasks, calendar, device usage stats, phone sleep sensors, and Android Health Connect into one system that runs directly between your phone and your own Google account.

Neubofy never sits in between, never stores your data, and controls nothing.

---

## Why Your Own Google Account?

Most people already use Google and have already trusted Google with years of data, yet barely use what the platform can actually do. Instead of running our own servers and charging subscriptions, Reality uses **your own Google Drive, Docs, Calendar, and Tasks** as your personal backend:

* **Direct phone-to-Google connection:** Zero Neubofy servers, zero Cloudflare Workers, zero middlemen.
* **Works on any device:** Your diaries, plans, and daily PDF reports are regular files inside your own Google Drive.
* **Native Google Gemini — no clunky in-app agent:** Because your diaries, reports, plans, tasks, and calendar all live cleanly inside your own Google account, **Google Gemini inside Drive, Docs, and Workspace** already has native access to your real history and can act on it directly — far better than any custom in-app chatbot, and mostly free.

---

## Star Feature: Nightly Protocol (6-Step Evening Ritual)

Done manually each night before sleeping (**ideal window: 10:00 PM – 12:00 AM**), Nightly Protocol helps you recall your entire day, get scored honestly (report + XP across everything), and set up tomorrow automatically. Because Reality connects directly to your diary, plan, tasks, Google Calendar, Android Health Connect, and device usage stats, it already knows almost everything you did today.

1. **Step 1 — Fetch Today's Data:** Pulls everything from your day — screen time, distracting/blocked app usage, Tapasya focus sessions, habits, Google Calendar events, Google Tasks, and Android Health Connect (steps, calories, sleep).
2. **Step 2 — Generate a Smart Diary (Google Docs):** Not an empty document with just a date heading. Using Step 1's data, Reality creates a Google Doc in your Drive that asks specific questions based on what you actually did — why a mistake happened, what went off track, how you will improve it, and prompts you to explain your whole day.
3. **Step 3 — Honesty Check & Scoring:** Reads your completed diary Doc. If you answered honestly and thoroughly, it scores your reflection and awards XP; if your answers are lazy or incomplete, it **rejects** the entry and asks you to answer properly.
4. **Step 4 — Write Tomorrow's Plan (Google Docs, Not a Rigid Form):** Creates tomorrow's plan Doc pre-filled from your repeating template, so you only edit what's changing. Because it's a Google Doc — not a form — you can write naturally like an essay or like talking to ChatGPT.
5. **Step 5 — AI Parses Your Plan & Applies Everything Automatically:** AI reads your plain-text Google Doc plan and extracts your sleep start time, wake-up alarm time, tasks, study/productive sessions, and allotted free/distraction time — then automatically updates your **Google Calendar**, **Google Tasks**, **wake-up alarm**, **bedtime/sleep schedule**, and **daily distracting-app time limits**.
6. **Step 6 — Daily Report PDF Saved to Your Drive:** Combines all 5 steps into a complete daily PDF report (with score and XP breakdown) and saves it straight into your own Google Drive.

For Step 2, Step 3, and Step 5, Reality supports **Bring Your Own Key (BYOK)** across 15+ AI providers (Google Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, DeepSeek, Mistral, xAI, Perplexity, Together, Fireworks, Cerebras, SambaNova, Cohere, Hugging Face) or a local **Ollama / LM Studio** server — directly from your phone.

---

## Core Features

### App & Website Blocker + Dedicated Strict Mode
* **Optimized Accessibility Service Blocker:** Blocks distracting apps, App Groups, browser URLs, and short-form feeds with per-app daily limits and schedules.
* **Dedicated Strict Mode:** Maximum strictness enforced via timer or password locks and optional Device Admin anti-uninstall protection so you cannot weaken your rules on impulse.
* **Calendar-Driven Auto-Focus & DND:** Syncs directly with Google Calendar via Android `WorkManager` (configurable interval: `15m` to `4h`). When a study or productive session starts — even one added from Google Calendar — Reality automatically blocks distracting apps and turns on **Do Not Disturb (DND)**.

### Tapasya Clock (Built by Neubofy)
Tapasya is not a standard timer, stopwatch, or Pomodoro — it has its own discipline logic designed for real deep work:
* **Target Duration + Break Limit (Auto-Stop):** Set your target study duration and a strict break/pause limit. Cross the break limit and the session **auto-stops**.
* **15-Minute Backward Rounding:** Effective focus time rounds **down** to the last completed 15-minute block — for example, **44 minutes logs as 30 minutes**, while **45 to 59 minutes logs as 45 minutes**. No padded minutes; finish the full block to earn it.
* **Tapasya Web + Offline QR Sync:** Run desktop sessions at [reality.neubofy.in/tapashya](https://reality.neubofy.in/tapashya) (with Google Calendar sync and Picture-in-Picture mini mode) and scan the QR code to import them into your Android history.

### Sleep Schedule, Sensor Sleep Tracking & Math Wake-Up Alarm
* **Automatic Bedtime Environment:** Your sleep schedule automatically enables **Grayscale** and **Do Not Disturb (DND)** and locks distracting apps at bedtime.
* **Phone-Sensor Sleep Tracking:** Tracks sleep using your phone's sensors alongside Android Health Connect.
* **Multiplication Wake-Up Alarm:** Not a slide-to-dismiss alarm — you must solve a **multiplication problem** to confirm you're awake.

### Habit Tracker, XP System & Health Connect
* Track daily habits and streaks alongside focus time, screen usage, and steps/calories/sleep from Android Health Connect, all rolled into a unified daily XP score.

### Encrypted Google Drive Backups
* Back up your local settings, habits, and history to your own Google Drive, encrypted on-device with your personal passphrase (`PBKDF2-HMAC-SHA256` + `AES-256-GCM`).

---

## Security & Local-First Storage

* **On-device encryption:** Google OAuth tokens, BYOK AI API keys, and your backup passphrase stay in Android `EncryptedSharedPreferences`.
* **Local SQLite database:** Focus metrics, habits, blocklists, and protocol logs live in your private local Room database.
* **Optional BYOC:** Plug in your own Google Cloud OAuth Client ID and Client Secret under **Profile → Cloud Settings**.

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

Reality is free and open-source software licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE).

---

## Links & Support

* **Website:** [reality.neubofy.in](https://reality.neubofy.in)
* **Tapasya Web:** [reality.neubofy.in/tapashya](https://reality.neubofy.in/tapashya)
* **Releases & APK Downloads:** [github.com/neubofy/Reality/releases](https://github.com/neubofy/Reality/releases)
* **Issues & Feedback:** [github.com/neubofy/Reality/issues](https://github.com/neubofy/Reality/issues)
* **Email:** support@neubofy.in
