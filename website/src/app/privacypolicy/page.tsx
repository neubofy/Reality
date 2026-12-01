import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-neural-bg font-outfit text-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-gray-800 pb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Privacy Policy</h1>
          <p className="text-gray-400 text-sm font-mono">100% Free &bull; Zero Developer Backend Servers &bull; Local-First</p>
        </div>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">1. The Short Version</h2>
          <p>
            Reality does not run any Neubofy backend servers, user databases, subscription servers, or AI proxies. Your focus statistics, blocklists, habits, journal reflections, API keys, and Google tokens stay on your device or inside your own Google account.
          </p>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">2. What Stays On Your Device</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Sensitive Credentials:</strong> Your AI provider API keys, Google OAuth tokens, and Google Drive backup passphrase are stored locally in Android <code className="text-neural-cyan">EncryptedSharedPreferences</code>.</li>
            <li><strong>App Data:</strong> Your focus sessions, habits, blocklists, schedules, and Nightly Protocol logs are stored in your phone&apos;s private local Room SQLite database.</li>
            <li><strong>Encrypted Backups:</strong> If you enable Google Drive backup, Reality encrypts your backup on-device using your personal passphrase (PBKDF2-HMAC-SHA256 + AES-256-GCM) before uploading it to your own Google Drive.</li>
          </ul>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">3. Direct Third-Party Connections (Only When You Opt In)</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Google Workspace (Calendar, Tasks, Drive, Docs):</strong> Only used if you sign in and connect your account. Calendar auto-sync runs directly from your device using Android WorkManager to check today&apos;s events.</li>
            <li><strong>BYOK AI Providers (Nightly Protocol):</strong> Only used if you enter an API key (or local Ollama URL) in Nightly Settings. Requests go directly from your device to the provider you chose (such as Google Gemini, OpenAI, Anthropic, OpenRouter, Groq, or your local server) under that provider&apos;s privacy policy.</li>
            <li><strong>Health Connect:</strong> Steps, calories, and sleep data are read locally on-device only if you grant Health Connect permissions.</li>
            <li><strong>Crash Reporting &amp; Website Analytics:</strong> Firebase Analytics and ad personalization are disabled in the Android manifest. The website uses privacy-friendly Vercel Analytics for page view counts.</li>
          </ul>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">4. Android Permissions</h2>
          <p>
            Reality requests sensitive Android permissions (Accessibility Service, Usage Access, Device Admin, Overlay, Exact Alarms, Notifications) strictly to block distracting apps/websites, enforce Strict Mode, and trigger your schedules and alarms. None of this data is ever sent to Neubofy.
          </p>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed border-t border-gray-800 pt-6">
          <h2 className="text-xl font-bold text-white">5. Verify It Yourself &amp; Contact</h2>
          <p>
            Every line of code is available for audit on{' '}
            <a href="https://github.com/neubofy/Reality" className="text-neural-cyan hover:underline">
              GitHub
            </a>
            . For privacy or security questions, email{' '}
            <a href="mailto:support@neubofy.in" className="text-neural-cyan hover:underline">
              support@neubofy.in
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
