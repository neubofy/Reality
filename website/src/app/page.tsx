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
  CheckCircle,
  GitFork,
  FileText,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

const CORE_FEATURES = [
  {
    icon: Moon,
    title: 'Nightly Protocol (Star Feature)',
    desc: 'Your evening routine writes a daily diary, generates a daily report, and builds tomorrow’s plan straight into Google Docs inside your own Google Drive — accessible on any device, with zero Neubofy servers.',
    useCase: 'Syncs only the schedule and task metadata you need to Google Calendar and Google Tasks, so your whole record stays clean and readable.',
  },
  {
    icon: Shield,
    title: 'App, Website & Feed Blocker',
    desc: 'Set daily time limits per app, group related apps together under a shared cap, block distracting URLs in your browser, and block short-form feeds automatically during focus windows.',
    useCase: 'Example: Cap Instagram + YouTube together at 20 minutes a day, or block social sites automatically during study hours.',
  },
  {
    icon: Lock,
    title: 'Strict Mode (Anti-Bypass)',
    desc: 'Lock your blocklists, usage limits, and settings behind a timer or password, with optional Device Admin uninstall protection so you cannot disable your own rules on impulse.',
    useCase: 'Example: Lock your exam-prep rules for 7 days. Settings only unlock when the timer finishes or your password is entered.',
  },
  {
    icon: Zap,
    title: 'Tapasya Deep Focus + Web Sync',
    desc: 'AMOLED distraction-free focus timer with pause limits and 15-minute effective focus fragments. Run desktop sessions at reality.neubofy.in/tapashya and import them to Android via offline QR code.',
    useCase: 'Example: Track a 90-minute coding block on your laptop in Tapasya Web, then scan the QR code to log it into your Android history.',
  },
  {
    icon: Calendar,
    title: 'Auto-Refreshing Today’s Calendar',
    desc: 'Uses Android WorkManager to check today’s Google Calendar events on your chosen interval (15 min to 4 hours) and automatically keep your focus schedules in sync — no webhook server needed.',
    useCase: 'Example: Add "Deep Work 4–6 PM" in Google Calendar on your laptop and Reality automatically activates your focus schedule on Android.',
  },
  {
    icon: HeartPulse,
    title: 'Habits, Bedtime & Health Connect',
    desc: 'Track daily habits and streaks, block distracting apps automatically at bedtime, wake up with smart alarms, and view steps, calories, and sleep locally via Android Health Connect.',
    useCase: 'Example: Automatically lock distractions at 11 PM so bedtime actually happens on time, and review sleep + habits in your nightly summary.',
  },
  {
    icon: HardDrive,
    title: 'Encrypted Google Drive Backups',
    desc: 'Back up your local settings, habits, and focus history to your own Google Drive, encrypted on your phone before upload using your personal passphrase (PBKDF2-HMAC-SHA256 + AES-256-GCM).',
    useCase: 'Example: Switching phones? Sign in to your Google Drive, enter your passphrase, and restore everything cleanly.',
  },
  {
    icon: Sparkles,
    title: 'GNU GPL v3.0 & Zero Backend',
    desc: 'Completely free and open source under GNU GPL v3.0. No developer databases, no Cloudflare Workers, no subscriptions, and no ads — every line of code is public on GitHub.',
    useCase: 'You can inspect the Android app, website, and release workflow, or even plug in your own Google Cloud OAuth credentials.',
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
  'Ollama / LM Studio / Local OpenAI-Compatible',
];

const FAQ_ITEMS = [
  {
    q: 'What makes Reality different from a regular Android app blocker or habit tracker?',
    a: 'Reality is a full discipline system rather than a single-purpose blocker. It combines per-app/group/website blocking, anti-bypass Strict Mode, Tapasya deep focus (with desktop web + QR sync), habits, bedtime blocking, Health Connect stats, Google Calendar auto-sync, and Nightly Protocol journaling/planning — all without running any developer backend server.',
  },
  {
    q: 'How does Nightly Protocol work without a Neubofy backend server?',
    a: 'Reality talks directly from your Android phone to your own Google account. Every evening, Nightly Protocol writes your daily diary, generates your daily report, and saves tomorrow’s plan as real Google Docs inside your own Google Drive, while syncing only the needed schedule and task metadata to Google Calendar and Google Tasks. That means your diaries, plans, and reports work on any device without touching any Neubofy server.',
  },
  {
    q: 'Why doesn’t Reality include its own built-in agentic AI chatbot?',
    a: 'Because your entire daily record — diaries, reports, plans, tasks, and calendar — already lives cleanly structured inside your own Google account. Google’s own Gemini inside Google Drive, Docs, and Workspace can read your real files and help you act on them directly, which is far better than any custom in-app agent we could build — and mostly free. For automated nightly diary and report generation itself, Reality lets you plug in your own API key from 15+ providers or run local Ollama.',
  },
  {
    q: 'Why does Reality integrate so deeply with Google Drive, Docs, Calendar, and Tasks?',
    a: 'Most people already have a Google account and have already shared plenty of data with Google, yet rarely use what the platform can actually do. Using your own Google account as your personal backend gives you cross-device sync, 15 GB of free storage, and native Gemini access with zero server overhead, zero monthly subscriptions, and full user ownership.',
  },
  {
    q: 'Is Reality completely free and open source?',
    a: 'Yes. Reality is 100% free with every feature unlocked, and the entire codebase (Android app, website, and release CI) is open source under the GNU General Public License v3.0 (GPL-3.0) on GitHub.',
  },
  {
    q: 'Where are my Google tokens, AI API keys, and focus history stored?',
    a: 'Your OAuth tokens, BYOK AI keys, and backup passphrase stay encrypted on your phone in Android EncryptedSharedPreferences. Your focus metrics, habits, and blocklists live in a private local Room SQLite database. Optional Google Drive backups are encrypted on-device with PBKDF2-HMAC-SHA256 + AES-256-GCM before upload.',
  },
];

export default async function Home() {
  let latestVersion = '1.2.0';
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

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://reality.neubofy.in/#software',
        name: 'Reality',
        alternateName: 'Reality Discipline System',
        operatingSystem: 'Android',
        applicationCategory: 'ProductivityApplication',
        softwareVersion: latestVersion,
        isAccessibleForFree: true,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        codeRepository: 'https://github.com/neubofy/Reality',
        downloadUrl: 'https://reality.neubofy.in/download',
        url: 'https://reality.neubofy.in',
        screenshot: 'https://reality.neubofy.in/dashboard_mockup.png',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: {
          '@type': 'Person',
          name: 'Pawan Washudev',
          url: 'https://github.com/pawanwashudev-official',
        },
        publisher: {
          '@id': 'https://reality.neubofy.in/#organization',
        },
        featureList: [
          'Nightly Protocol daily diary, reports, and next-day planning saved directly to Google Drive and Google Docs',
          'Clean metadata sync with Google Calendar and Google Tasks for native Google Gemini compatibility',
          'BYOK multi-provider AI (15+ cloud providers and local Ollama/LM Studio)',
          'Per-app time limits, App Groups, website URL blocker, and short-form feed blocker',
          'Strict Mode anti-bypass timer/password locks and Device Admin uninstall protection',
          'Tapasya AMOLED deep focus timer with desktop Tapasya Web and offline QR sync',
          'Auto-refreshing today Google Calendar sync via Android WorkManager',
          'Habits, bedtime blocking, smart wake-up alarms, and Android Health Connect',
          'On-device PBKDF2-HMAC-SHA256 + AES-256-GCM encrypted Google Drive backups',
        ],
        description:
          'Reality is a free, open-source (GNU GPL v3.0) Android discipline system with zero developer backend servers. It combines Nightly Protocol (Google Drive/Docs diaries, reports, and plans), Google Calendar and Tasks sync, Strict Mode app and website blocking, Tapasya deep focus, habits, sleep, and encrypted backups.',
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://reality.neubofy.in/#faq',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': 'https://reality.neubofy.in/#byoc-howto',
        name: 'How to connect your own Google Cloud OAuth credentials to Reality (Optional BYOC)',
        description:
          'Optional 4-step setup to use your own Google Cloud project for Google Calendar, Tasks, Docs, and Drive sync in Reality.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Create a Google Cloud project and enable APIs',
            text: 'Open Google Cloud Console, create a project, and enable Google Calendar API, Google Tasks API, and Google Drive API.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Configure the OAuth Consent Screen',
            text: 'Create an External OAuth Consent Screen, add your Google email under Test Users, and add scopes: calendar.events, drive.file, tasks, userinfo.email, userinfo.profile, and openid.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Create a Desktop OAuth Client ID',
            text: 'Go to Credentials -> Create Credentials -> OAuth client ID, select Desktop app, and copy your Client ID and Client Secret.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Save credentials in Reality',
            text: 'Open Reality -> Profile -> Settings icon (top right), paste your Client ID and Client Secret, and tap Save.',
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-neural-bg font-outfit text-gray-100 selection:bg-neural-cyan selection:text-black overflow-x-hidden">
      {/* Structured Data (@graph: SoftwareApplication + FAQPage + HowTo) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <header id="hero-section" className="relative overflow-hidden border-b border-gray-800 py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neural-purple/20 via-neural-bg to-neural-bg opacity-50 z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neural-cyan/30 bg-neural-cyan/10 text-neural-cyan text-xs font-mono tracking-wider uppercase">
                <span>GNU GPL v3.0 &bull; Open Source &bull; Zero Developer Backend</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                A Full Android Discipline System —{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neural-cyan to-neural-purple">
                  Zero Backend Servers
                </span>
              </h1>

              <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
                Reality is more than an app blocker or habit tracker. It combines app &amp; website blocking, anti-bypass Strict Mode, Tapasya deep focus, habits, sleep, and <strong>Nightly Protocol</strong> — writing your daily diary, reports, and next-day plans directly into your own Google Drive, Docs, Calendar, and Tasks.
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
                  <span className="font-mono text-sm">GPL v3.0 Open Source</span>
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
                    alt="Reality Android discipline app dashboard preview"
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

      {/* Star Feature: Nightly Protocol & Why Google-Native */}
      <section id="nightly-protocol" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Star Feature &amp; Architecture
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Nightly Protocol: Your Diary, Plans &amp; Reports in Your Own Google Account
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              You&apos;ve already given Google plenty of your data — so why not actually use the full Google platform properly instead of paying another app to store your life on its servers? Reality runs zero backend infrastructure of its own and turns your existing Google Drive, Docs, Calendar, and Tasks into a private, cross-device discipline system.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <FileText size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">1. Diary &amp; Reports in Google Drive / Docs</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Every night, Nightly Protocol reviews your day, writes your diary, generates your daily report, and saves tomorrow&apos;s plan directly as Google Docs inside your own Google Drive. Open, search, or edit them from any phone, tablet, or laptop.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-purple/10 border border-neural-purple/20 flex items-center justify-center">
                <Calendar size={20} className="text-neural-purple" />
              </div>
              <h3 className="text-lg font-bold text-white">2. Only Needed Metadata in Calendar &amp; Tasks</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Tomorrow&apos;s schedule blocks and action items sync cleanly into your Google Calendar and Google Tasks — only the metadata needed, nothing proprietary. Your Android app then auto-syncs today&apos;s events directly via WorkManager.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <Moon size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">3. Native Google Gemini — No Clunky In-App Agent</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                We intentionally don&apos;t ship a separate in-app agentic AI chatbot. Because your diaries, plans, reports, tasks, and calendar already live cleanly inside your own Google account, <strong>Google Gemini inside Drive &amp; Docs</strong> can read your real history and act on it natively — far better than any custom agent we could build, and mostly free.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Complete Feature Breakdown */}
      <section id="features" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Full Feature Set
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Everything Inside Reality — Documented Plainly
            </h2>
            <p className="text-gray-400 text-base">
              Every single tool in a discipline stack, built local-first with zero server overhead and every feature unlocked out of the box.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <article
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* App Screenshots */}
      <section id="screenshots-gallery" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Inside the App
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Screens &amp; Controls</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm">
              Select any screen below to inspect how each part of Reality works on Android.
            </p>
          </div>
          <ScreenshotGallery />
        </div>
      </section>

      {/* Nightly Protocol BYOK AI Providers */}
      <section id="nightly-ai" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Automated Nightly Generation (BYOK)
            </span>
            <h2 className="text-3xl font-extrabold text-white">Use Any AI Provider — Directly From Your Phone</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
              For automated Nightly Protocol report and plan generation, open <strong>Nightly Settings</strong> and plug in your own API key (or a local Ollama URL). Your key stays encrypted in Android <code className="text-neural-cyan">EncryptedSharedPreferences</code> and calls go straight from your device to your chosen provider.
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

      {/* Security & Open Source */}
      <section id="privacy" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Security &amp; Open Source
            </span>
            <h2 className="text-3xl font-extrabold text-white">Built So You Don&apos;t Have to Trust Our Servers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">1. Encrypted Locally on Android</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                OAuth tokens, BYOK AI keys, and your Drive backup passphrase live in Android <code className="text-neural-cyan">EncryptedSharedPreferences</code>. Usage metrics, habits, and logs stay in your private Room SQLite database.
              </p>
            </div>
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">2. Zero Neubofy Infrastructure</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                No Cloudflare Workers, no central user database, no AI proxy. Your device communicates directly with Google Workspace APIs and whichever AI provider you configure.
              </p>
            </div>
            <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">3. GNU GPL v3.0 Open Source</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The Android app, Next.js website, and GitHub Actions APK release pipeline are 100% open source under{' '}
                <a
                  href="https://github.com/neubofy/Reality/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neural-cyan hover:underline"
                >
                  GNU GPL v3.0
                </a>
                . Inspect, fork, or build it from source yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Google Workspace Setup (BYOC) */}
      <section id="byok-setup" className="py-20 bg-neural-bg border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-3xl font-extrabold text-white">Optional: Bring Your Own Google Cloud Project</h2>
            <p className="text-gray-400 text-sm">
              Want Google Calendar, Tasks, Docs, and Drive Backup running under your own Google Cloud OAuth credentials? Here is the 4-step setup.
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
              <h3 className="text-base font-bold text-white mb-2">Prefer step-by-step guidance?</h3>
              <p className="text-gray-400 text-xs mb-3">
                Copy this prompt into Gemini or ChatGPT to walk through the Google Cloud setup one step at a time.
              </p>
              <div className="relative">
                <div className="bg-[#0d1117] text-gray-300 text-xs font-mono p-4 rounded-xl overflow-x-auto border border-gray-800">
                  <pre className="whitespace-pre-wrap">
{`Help me set up a Google Cloud Console project for an open-source local-first Android app called "Reality".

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

      {/* Developer FAQ (AEO & GEO Optimized) */}
      <section id="faq" className="py-20 bg-neural-card/20 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl font-extrabold text-white">Straight Answers From the Developer</h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <article key={item.q} className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-white flex items-start gap-2.5">
                  <HelpCircle size={18} className="text-neural-cyan shrink-0 mt-1" />
                  <span>{item.q}</span>
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed pl-7">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Note */}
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
