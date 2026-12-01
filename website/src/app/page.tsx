import React from 'react';
import Image from 'next/image';
import HeroActions from './HeroActions';
import ScreenshotGallery from './ScreenshotGallery';
import CopyPromptButton from './CopyPromptButton';
import {
  Download,
  Star,
  Shield,
  Lock,
  Moon,
  Zap,
  Calendar,
  HeartPulse,
  HardDrive,
  Sparkles,
  CheckCircle,
  GitFork,
  Clock,
  Smartphone,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Shield,
    title: 'App & Website Blocker',
    desc: 'Block distracting apps, short-form feeds, and websites using daily time limits, app groups, or scheduled focus windows.',
    useCase: 'Example: Limit Instagram and YouTube to 20 minutes a day, or block social media completely during study hours.',
  },
  {
    icon: Lock,
    title: 'Strict Mode (Anti-Bypass)',
    desc: 'Lock your blocking rules with a timer or password so you cannot weaken your limits or uninstall Reality in a moment of impulse.',
    useCase: 'Example: Lock your exam-prep blocklist for 7 days. Changes only open during your chosen window or after the timer ends.',
  },
  {
    icon: Zap,
    title: 'Tapasya Deep Focus',
    desc: 'A distraction-free AMOLED focus timer with pause limits and optional desktop sync via Tapasya Web and QR code.',
    useCase: 'Example: Start a 60-minute deep work session on your laptop via Tapasya Web and scan the QR code to save it to your phone.',
  },
  {
    icon: Moon,
    title: 'Nightly Protocol (BYOK AI)',
    desc: 'Wind down each night with a guided review of your day, journal reflection, and tomorrow’s plan — powered by your own API key.',
    useCase: 'Example: Plug in a free Google Gemini key (or OpenAI, Claude, OpenRouter, Groq, DeepSeek, or local Ollama) directly in Nightly Settings.',
  },
  {
    icon: Calendar,
    title: 'Auto-Refreshing Today’s Calendar',
    desc: 'Automatically checks your Google Calendar for today’s schedule on your chosen interval (15 min to 4 hours) and syncs changes.',
    useCase: 'Example: Add a "Math Revision 4–6 PM" event in Google Calendar and Reality automatically activates your focus schedule for it.',
  },
  {
    icon: HeartPulse,
    title: 'Habits, Sleep & Health',
    desc: 'Track daily habits, set bedtime blocking and smart wake-up alarms, and view steps, calories, and sleep via Health Connect.',
    useCase: 'Example: Block phone distractions automatically at 11 PM so you wind down on time and wake up to a smart alarm.',
  },
  {
    icon: HardDrive,
    title: 'Encrypted Google Drive Backups',
    desc: 'Back up your settings, habits, and focus history to your own Google Drive, encrypted on your device with your personal passphrase.',
    useCase: 'Example: Switching phones? Sign in to Google Drive, enter your backup passphrase, and restore everything safely.',
  },
  {
    icon: Sparkles,
    title: '100% Free & Zero Developer Servers',
    desc: 'No subscriptions, no paywalls, no ads, and no Neubofy backend servers. Everything is unlocked out of the box.',
    useCase: 'Example: Your focus stats, journals, API keys, and Google tokens stay strictly on your phone and your own Google account.',
  },
];

const AI_PROVIDERS = [
  'Google Gemini',
  'OpenAI (GPT-4.1 / GPT-4o / o4-mini)',
  'Anthropic Claude',
  'OpenRouter (200+ Models)',
  'Groq',
  'DeepSeek',
  'Mistral AI',
  'xAI (Grok)',
  'Perplexity',
  'Together AI',
  'Fireworks AI',
  'Cerebras',
  'SambaNova',
  'Cohere',
  'Hugging Face',
  'Ollama / LM Studio / Custom Local URL',
];

export default async function Home() {
  let latestVersion = '1.1.1';
  let downloadCount = '1000+';

  try {
    const res = await fetch('https://api.github.com/repos/neubofy/Reality/releases', {
      next: { revalidate: 360 },
    });
    if (res.ok) {
      const releases = await res.json();
      if (releases && releases.length > 0) {
        latestVersion = releases[0].name || latestVersion;
        let totalDownloads = 0;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        releases.forEach((release: any) => {
          if (release.assets) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            release.assets.forEach((asset: any) => {
              totalDownloads += asset.download_count;
            });
          }
        });
        downloadCount = totalDownloads.toString() + '+';
      }
    }
  } catch (e) {
    console.error('Failed to fetch release info', e);
  }

  return (
    <div className="min-h-screen bg-neural-bg font-outfit text-gray-100 selection:bg-neural-cyan selection:text-black overflow-x-hidden">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Reality',
            operatingSystem: 'Android',
            applicationCategory: 'Productivity',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Neubofy',
              url: 'https://reality.neubofy.in',
            },
            description:
              'Reality is a 100% free, zero-backend, local-first focus and productivity app for Android with app blocking, Strict Mode, Tapasya deep focus, Nightly Protocol with BYOK multi-provider AI, and direct Google Workspace sync.',
            url: 'https://reality.neubofy.in',
          }),
        }}
      />

      {/* Hero Section */}
      <header id="hero-section" className="relative overflow-hidden border-b border-gray-800 py-16 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neural-purple/20 via-neural-bg to-neural-bg opacity-50 z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neural-cyan/30 bg-neural-cyan/10 text-neural-cyan text-xs font-mono tracking-wider uppercase">
                <span>100% Free &bull; Zero Backend &bull; Source Available</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Stay Focused Without Losing Control of Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neural-cyan to-neural-purple">
                  Time or Privacy
                </span>
              </h1>

              <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
                Reality is a free Android focus app that blocks distracting apps and websites, protects your rules with Strict Mode, tracks deep work sessions, syncs today&apos;s Google Calendar, and helps you plan each evening with your own AI key.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <Download size={16} className="text-neural-cyan" />
                  <span className="font-mono text-sm">{downloadCount} Downloads</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <Star size={16} className="text-neural-purple" />
                  <span className="font-mono text-sm">v{latestVersion}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <GitFork size={16} className="text-neural-cyan" />
                  <span className="font-mono text-sm">No Subscriptions</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <HeroActions latestVersion={latestVersion} />
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-neural-cyan to-neural-purple rounded-[32px] blur-lg opacity-30 group-hover:opacity-60 transition duration-700" />
                <div className="relative rounded-[28px] border border-gray-700 bg-neural-card p-3 shadow-2xl">
                  <Image
                    src="/dashboard_mockup.png"
                    alt="Reality Android app dashboard preview"
                    width={400}
                    height={800}
                    priority
                    className="rounded-[20px] w-full h-auto border border-gray-800 bg-black"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* What Reality Does (Simple Features & Everyday Use Cases) */}
      <section id="features" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Features &amp; Everyday Use Cases
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Everything You Need to Build Real Discipline
            </h2>
            <p className="text-gray-400 text-base">
              Every feature is unlocked by default — no confusing feature gates, no paid tiers, and no hidden cloud servers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-neural-card/50 border border-gray-800 rounded-2xl p-6 flex flex-col justify-between hover:border-neural-cyan/40 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center mb-4">
                      <Icon size={20} className="text-neural-cyan" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{f.desc}</p>
                  </div>
                  <p className="text-xs text-gray-400 bg-black/40 border border-gray-800/80 rounded-lg p-3 leading-relaxed">
                    {f.useCase}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">How People Use Reality Every Day</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-neural-cyan font-bold">
                <Clock size={18} /> Students &amp; Exam Prep
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Lock distracting apps with Strict Mode, track study blocks with Tapasya, and review daily progress each evening with Nightly Protocol.
              </p>
            </div>
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-neural-purple font-bold">
                <Smartphone size={18} /> Professionals &amp; Builders
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Sync today&apos;s Google Calendar automatically so focus blocks turn on by themselves, and use Tapasya Web on your laptop while working.
              </p>
            </div>
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-neural-cyan font-bold">
                <Shield size={18} /> Privacy-First Users
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Zero developer servers. Use your own Google Cloud keys, your own AI provider (even local Ollama), and your own backup passphrase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots */}
      <section id="screenshots-gallery" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Inside the App
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Simple, Distraction-Free Interface</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm">
              Click any screen below to preview how Reality works on Android.
            </p>
          </div>
          <ScreenshotGallery />
        </div>
      </section>

      {/* Nightly Protocol BYOK AI Providers */}
      <section id="nightly-ai" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Nightly Protocol AI
            </span>
            <h2 className="text-3xl font-extrabold text-white">Bring Your Own AI Key (15+ Providers)</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
              Reality doesn&apos;t run a middleman AI server. For Nightly Protocol reflections and planning, pick any provider in <strong>Nightly Settings</strong> and paste your own API key — it stays encrypted on your phone and talks directly to your chosen provider.
            </p>
          </div>

          <div className="bg-neural-card border border-gray-800 rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {AI_PROVIDERS.map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-2 bg-black/40 border border-gray-800 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-gray-200"
                >
                  <CheckCircle size={14} className="text-neural-cyan shrink-0" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Simple Privacy Promise */}
      <section id="privacy" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              How Your Data Is Handled
            </span>
            <h2 className="text-3xl font-extrabold text-white">Local-First &amp; Transparent</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neural-card/50 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">1. Stays On Your Phone</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                API keys, Google tokens, and your backup passphrase are stored in Android EncryptedSharedPreferences. Focus stats, habits, and logs live in your private local SQLite database.
              </p>
            </div>
            <div className="bg-neural-card/50 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">2. Zero Neubofy Servers</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We do not run backend servers, subscription databases, or AI proxies. Google Calendar, Tasks, and Drive sync directly between your phone and your Google account.
              </p>
            </div>
            <div className="bg-neural-card/50 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">3. Auditable Code</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every line of the Android app, website, and release build workflow is public on{' '}
                <a
                  href="https://github.com/neubofy/Reality"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neural-cyan hover:underline"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Google Workspace Setup (BYOC) */}
      <section id="byok-setup" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-3xl font-extrabold text-white">Optional: Connect Your Own Google Cloud Project</h2>
            <p className="text-gray-400 text-sm">
              Want Google Calendar, Tasks, Docs, and Drive Backup using your own Google Cloud credentials? Follow these 4 quick steps.
            </p>
          </div>

          <div className="bg-neural-card p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6">
            <ol className="space-y-4 text-sm text-gray-300 list-decimal pl-5">
              <li>
                Open{' '}
                <a
                  href="https://console.cloud.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neural-cyan hover:underline"
                >
                  Google Cloud Console
                </a>
                , create a project, and enable <strong>Google Calendar API</strong>, <strong>Google Tasks API</strong>, and <strong>Google Drive API</strong>.
              </li>
              <li>
                Set up an <strong>External</strong> OAuth Consent Screen, add your Google email under <strong>Test Users</strong>, and add scopes:{' '}
                <code className="text-xs text-neural-cyan">calendar.events</code>,{' '}
                <code className="text-xs text-neural-cyan">drive.file</code>,{' '}
                <code className="text-xs text-neural-cyan">tasks</code>,{' '}
                <code className="text-xs text-neural-cyan">userinfo.email</code>,{' '}
                <code className="text-xs text-neural-cyan">userinfo.profile</code>, and{' '}
                <code className="text-xs text-neural-cyan">openid</code>.
              </li>
              <li>
                Under <strong>Credentials &rarr; Create Credentials &rarr; OAuth client ID</strong>, choose <strong>Desktop app</strong> and copy your Client ID and Client Secret.
              </li>
              <li>
                In Reality, open <strong>Profile &rarr; Settings icon</strong> (top right), paste your Client ID and Client Secret, and tap <strong>Save</strong>.
              </li>
            </ol>

            <div className="pt-6 border-t border-gray-800">
              <h3 className="text-base font-bold text-white mb-2">Prefer step-by-step help from an AI?</h3>
              <p className="text-gray-400 text-xs mb-3">
                Copy this prompt into Gemini or ChatGPT to walk through the Google Cloud setup one step at a time.
              </p>
              <div className="relative">
                <div className="bg-[#0d1117] text-gray-300 text-xs font-mono p-4 rounded-xl overflow-x-auto border border-gray-800">
                  <pre className="whitespace-pre-wrap">
{`Help me set up a Google Cloud Console project for a local-first Android app called "Reality".

Walk me through these steps one by one. Don't give me the next step until I say "done".

Step 1: Go to Google Cloud Console and create a new project.
Step 2: Enable: Google Calendar API, Google Tasks API, Google Drive API.
Step 3: Setup OAuth Consent Screen as External and add my email under Test Users.
Step 4: Add scopes:
- https://www.googleapis.com/auth/calendar.events
- https://www.googleapis.com/auth/drive.file
- https://www.googleapis.com/auth/tasks
- https://www.googleapis.com/auth/userinfo.email
- https://www.googleapis.com/auth/userinfo.profile
- openid
Step 5: Go to Credentials -> Create Credentials -> OAuth Client ID -> Desktop app.
Step 6: Give me the Client ID and Client Secret so I can paste them in Reality -> Profile -> Settings icon.`}
                  </pre>
                </div>
                <CopyPromptButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Quote */}
      <section className="py-20 bg-black">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
            &quot;Your data. Your focus. Your life.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neural-cyan to-neural-purple">
              On your terms.
            </span>
            &quot;
          </h2>
          <p className="text-gray-400 italic text-base">
            Built by someone who lost control of their own fingers. Designed for those who want it back.
          </p>
          <p className="text-gray-500 font-mono text-sm">&mdash; Pawan Washudev</p>
        </div>
      </section>
    </div>
  );
}
