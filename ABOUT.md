# About Reality

Reality is a free, open-source (**GNU GPL v3.0**) discipline system for Android, built by **Pawan Washudev (Neubofy)** with **zero developer backend servers**.

## Why I Built It This Way

Reality is more than an app blocker or habit tracker. It brings together app/website blocking, Strict Mode, deep focus sessions, habits, sleep schedules, calendar-driven focus blocks, and a nightly diary/planning workflow — without running a single Neubofy server.

Most people already use Google and have already trusted Google with years of data, yet barely use what the Google platform can actually do. Instead of building my own cloud backend and charging a monthly subscription to cover server bills, Reality uses **your own Google account** (Google Drive, Docs, Calendar, and Tasks) as your personal backend.

## The Star Feature: Nightly Protocol

Every night, **Nightly Protocol** walks you through your day and does three things without any custom server:

1. **Writes your daily diary & report directly into your own Google Drive / Google Docs** — so you can open, search, or edit your history from any phone, tablet, or laptop.
2. **Builds tomorrow's plan** and syncs only the metadata you actually need straight into **Google Calendar** and **Google Tasks**.
3. **Makes Google Gemini actually useful on your own life data:** Because your diaries, plans, reports, tasks, and calendar all live cleanly inside your own Google account, you don't need a separate in-app agentic AI chatbot. Google's own Gemini inside Drive, Docs, and Workspace already has native access to your files and is far better than anything a small indie app could build — and mostly free.

For generating the nightly diary and reports automatically, Reality also supports **Bring Your Own Key (BYOK)** across 15+ AI providers (Google Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, DeepSeek, Mistral, xAI, and more) or a local **Ollama / LM Studio** server — straight from your phone.

## Security & Open Source

- **Zero developer servers:** No Cloudflare Workers, no central database, no telemetry backend.
- **On-device encryption:** OAuth tokens, AI API keys, and your Google Drive backup passphrase stay in Android `EncryptedSharedPreferences`.
- **GNU GPL v3.0:** Every line of the Android app, website, and build pipeline is open source.

## Links

- **Website:** https://reality.neubofy.in
- **Tapasya Web Timer:** https://reality.neubofy.in/tapashya
- **Source Code (GPL v3.0):** https://github.com/neubofy/Reality
- **Contact:** support@neubofy.in
