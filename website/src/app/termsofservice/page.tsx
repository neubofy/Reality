import React from 'react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-neural-bg font-outfit text-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-gray-800 pb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Terms of Service</h1>
          <p className="text-gray-400 text-sm font-mono">Reality by Neubofy &bull; Free &amp; Source-Available</p>
        </div>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">1. Free to Use</h2>
          <p>
            Reality is provided completely free of charge with all features unlocked. There are no subscriptions, paid tiers, or in-app purchases.
          </p>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">2. Source-Available License</h2>
          <p>
            The Reality codebase (Android app, website, and release build workflows) is public on GitHub for transparency and security auditing. Please review the <code className="text-neural-cyan">LICENSE</code> and <code className="text-neural-cyan">NOTICE</code> files in the repository for permitted uses and restrictions.
          </p>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">3. Your Responsibility for Strict Mode &amp; API Keys</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Strict Mode:</strong> Enabling timed or password locks restricts changes to your blocking settings and app uninstallation until the timer ends or the password is entered. Use Strict Mode responsibly and remember your password and backup passphrase.</li>
            <li><strong>Third-Party API Keys:</strong> When using Nightly Protocol AI with your own API key (Gemini, OpenAI, Claude, OpenRouter, etc.), any usage costs or rate limits are governed directly by your agreement with that provider.</li>
          </ul>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white">4. No Warranty</h2>
          <p>
            Reality is provided &quot;as is&quot; without warranties of any kind. Neubofy is not liable for data loss, missed alarms, or third-party API charges.
          </p>
        </section>

        <section className="space-y-3 text-gray-300 text-sm leading-relaxed border-t border-gray-800 pt-6">
          <h2 className="text-xl font-bold text-white">5. Contact</h2>
          <p>
            Questions or licensing inquiries:{' '}
            <a href="mailto:support@neubofy.in" className="text-neural-cyan hover:underline">
              support@neubofy.in
            </a>{' '}
            &bull;{' '}
            <a href="https://github.com/neubofy/Reality/issues" className="text-neural-cyan hover:underline">
              Report an issue on GitHub
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
