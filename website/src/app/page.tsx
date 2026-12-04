import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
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
  HelpCircle,
  Clock,
  AlarmClock,
  EyeOff,
  ArrowRight,
  Cpu,
} from 'lucide-react';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: 'Reality — Open-Source Android Focus & Life Planning App' },
  description:
    'Reality is a free, open-source Android app for focus, app blocking, daily planning, sleep routines, and Google Workspace sync. See features, screenshots, the latest GitHub release, and project activity.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Reality — Open-Source Android Focus & Life Planning App',
    description:
      'Build better routines with an Android focus and life-planning app that connects directly to your Google account.',
    url: 'https://reality.neubofy.in/',
    siteName: 'Reality',
    images: [
      {
        url: '/dashboard_mockup.png',
        width: 841,
        height: 1870,
        alt: 'Reality Android app dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reality — Open-Source Android Focus & Life Planning App',
    description:
      'Explore Reality’s Android focus tools, Nightly Protocol, screenshots, and live GitHub release information.',
    images: ['/dashboard_mockup.png'],
  },
};

interface GitHubRepository {
  description: string | null;
  language: string | null;
  topics: string[];
  stargazers: number;
  forks: number;
  openIssues: number;
  pushedAt: string | null;
  defaultBranch: string;
  license: string | null;
}

interface GitHubRepositoryResponse {
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string | null;
  default_branch: string;
  license: { name: string | null } | null;
}

interface GitHubReleaseAsset {
  name: string;
  size: number;
  downloads: number;
  url: string;
}

interface GitHubRelease {
  tag: string;
  title: string | null;
  url: string;
  publishedAt: string | null;
  assets: GitHubReleaseAsset[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item: unknown) => typeof item === 'string');
}

function isGitHubRepository(value: unknown): value is GitHubRepositoryResponse {
  if (!isRecord(value)) return false;
  const license = value.license;

  return (
    (value.description === null || typeof value.description === 'string') &&
    (value.language === null || typeof value.language === 'string') &&
    (value.topics === undefined || isStringArray(value.topics)) &&
    isNonNegativeInteger(value.stargazers_count) &&
    isNonNegativeInteger(value.forks_count) &&
    isNonNegativeInteger(value.open_issues_count) &&
    typeof value.default_branch === 'string' &&
    (value.pushed_at === null || typeof value.pushed_at === 'string') &&
    (license === null ||
      (isRecord(license) &&
        (typeof license.name === 'string' || license.name === null)))
  );
}

function isTrustedGitHubUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;

  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'github.com' || url.hostname === 'objects.githubusercontent.com')
    );
  } catch {
    return false;
  }
}

function parseGitHubRepository(value: unknown): GitHubRepository | null {
  if (!isGitHubRepository(value)) return null;

  return {
    description: value.description,
    language: value.language,
    topics: value.topics ?? [],
    stargazers: value.stargazers_count,
    forks: value.forks_count,
    openIssues: value.open_issues_count,
    pushedAt:
      typeof value.pushed_at === 'string' && !Number.isNaN(Date.parse(value.pushed_at))
        ? value.pushed_at
        : null,
    defaultBranch: value.default_branch,
    license: value.license?.name ?? null,
  };
}

function parseGitHubRelease(value: unknown): GitHubRelease | null {
  if (
    !isRecord(value) ||
    typeof value.tag_name !== 'string' ||
    value.tag_name.trim().length === 0
  ) {
    return null;
  }

  const releaseUrl = isTrustedGitHubUrl(value.html_url)
    ? value.html_url
    : `https://github.com/neubofy/Reality/releases/tag/${encodeURIComponent(value.tag_name)}`;
  const assets = Array.isArray(value.assets)
    ? value.assets.flatMap((asset): GitHubReleaseAsset[] => {
        if (
          !isRecord(asset) ||
          typeof asset.name !== 'string' ||
          !isNonNegativeInteger(asset.size) ||
          !isNonNegativeInteger(asset.download_count) ||
          !isTrustedGitHubUrl(asset.browser_download_url)
        ) {
          return [];
        }

        return [
          {
            name: asset.name,
            size: asset.size,
            downloads: asset.download_count,
            url: asset.browser_download_url,
          },
        ];
      })
    : [];

  return {
    tag: value.tag_name,
    title: typeof value.name === 'string' ? value.name : null,
    url: releaseUrl,
    publishedAt:
      typeof value.published_at === 'string' && !Number.isNaN(Date.parse(value.published_at))
        ? value.published_at
        : null,
    assets,
  };
}

async function fetchGitHubJson(path: string): Promise<unknown | null> {
  const url = `https://api.github.com/repos/neubofy/Reality${path ? `/${path}` : ''}`;

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      next: { revalidate },
    });

    if (!response.ok) {
      console.error(`GitHub API request failed (${response.status}): ${path}`);
      return null;
    }

    return (await response.json()) as unknown;
  } catch (error) {
    console.error(`Unable to load GitHub data for ${path}:`, error);
    return null;
  }
}

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

function formatDate(value: string | null): string {
  if (!value) return 'Unavailable';

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(value));
}

function formatFileSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/[<>&]/g, (character) => {
    const escapes: Record<string, string> = {
      '<': '\\u003c',
      '>': '\\u003e',
      '&': '\\u0026',
    };
    return escapes[character];
  });
}

const NIGHTLY_STEPS = [
  {
    num: '01',
    title: 'Collect Today’s Connected Data',
    desc: 'Collects available device-usage, blocked-app, Tapasya, habit, Google Calendar, Google Tasks, and Health Connect data according to your account connections and granted permissions.',
  },
  {
    num: '02',
    title: 'Generate a Smart Diary in Google Docs',
    desc: 'Not an empty page with a date heading. Using Step 1’s data, Reality creates a Google Doc that asks pointed questions about what you actually did, why mistakes happened, how you will fix them, and asks you to explain your day.',
  },
  {
    num: '03',
    title: 'Honesty Check & XP Scoring',
    desc: 'Reads your completed diary Doc. Answer honestly and thoroughly to earn your score and XP — write lazy or incomplete answers and Reality rejects it and asks you to answer properly.',
  },
  {
    num: '04',
    title: 'Write a Plan in Google Docs (Not Forms)',
    desc: 'Creates a plan document from your repeating template. You can write naturally and include tomorrow or other explicit future dates for the AI to interpret.',
  },
  {
    num: '05',
    title: 'AI Turns Your Dated Plan into Actions',
    desc: 'AI reads dates and times in your plan and can create tasks and calendar events, set alarms and sleep schedules, and adjust app limits or supported settings. Plans can include tomorrow or later dates; available actions depend on your settings and permissions.',
  },
  {
    num: '06',
    title: 'Save Daily Report PDF to Your Drive',
    desc: 'Combines all 5 steps into a complete daily PDF report with your score and XP breakdown, saved directly into your own Google Drive — accessible from any device.',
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

const GOOGLE_CLOUD_SETUP_PROMPT = `Help me set up a Google Cloud Console project for an open-source local-first Android app called "Reality".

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
Step 6: Give me the Client ID and Client Secret so I can paste them in Reality -> Profile -> Settings icon.`;

const FAQ_ITEMS = [
  {
    q: 'How does the 6-step Nightly Protocol work without a Neubofy backend server?',
    a: 'The Nightly Protocol runs from your Android phone and uses your own Google account for supported Docs, Drive, Calendar, and Tasks features. It collects selected daily metrics, prepares a diary, evaluates the completed reflection, and helps turn your written plan into scheduled actions and a report. AI can use the dates and times written in the plan, including dates beyond tomorrow; available actions depend on your settings, permissions, and connected accounts.',
  },
  {
    q: 'How does AI work in Reality?',
    a: 'Reality uses configurable AI for Nightly Protocol tasks such as preparing diary prompts, evaluating reflections, and interpreting written plans. You can connect a supported provider with your own API key or use a compatible local model; availability depends on your configuration. Google Gemini can also be used independently with files in your Google account.',
  },
  {
    q: 'How is Tapasya Clock different from a normal timer or Pomodoro?',
    a: 'Tapasya was designed by Neubofy specifically for strict deep work. You set a target study duration and a break limit — if you cross the break limit, the session auto-stops. It also rounds effective focus time backward to 15-minute blocks: 44 minutes logs as 30 minutes, while 45 to 59 minutes logs as 45 minutes, so you have to finish the full block to earn it.',
  },
  {
    q: 'What makes the App Blocker, Strict Mode, and Sleep Alarm harder to bypass?',
    a: 'The Accessibility Service blocker is paired with a dedicated Strict Mode (timer/password locks + anti-uninstall protection) and syncs with Google Calendar so study sessions automatically block distracting apps and turn on Do Not Disturb. At bedtime, your sleep schedule automatically enables Grayscale and DND, tracks sleep with phone sensors, and wakes you with a multiplication math alarm instead of a slide-to-dismiss button.',
  },
  {
    q: 'Is Reality free and open source?',
    a: 'Reality is published under the GNU General Public License v3.0. Check the current release and repository for the latest source code, licensing details, and distribution information.',
  },
  {
    q: 'Where are my tokens, AI API keys, and backups stored?',
    a: 'Your Google OAuth tokens, BYOK AI keys, and backup passphrase stay encrypted on your phone in Android EncryptedSharedPreferences. Focus history and habits stay in a local Room SQLite database, and optional Drive backups are encrypted on-device with PBKDF2-HMAC-SHA256 + AES-256-GCM before upload.',
  },
];

export default async function Home() {
  const [repositoryPayload, releasePayload] = await Promise.all([
    fetchGitHubJson(''),
    fetchGitHubJson('releases/latest'),
  ]);
  const repository = parseGitHubRepository(repositoryPayload);
  const latestRelease = parseGitHubRelease(releasePayload);
  if (repositoryPayload !== null && !repository) {
    console.error('GitHub returned an invalid Reality repository response.');
  }
  if (releasePayload !== null && !latestRelease) {
    console.error('GitHub returned an invalid latest release response.');
  }
  const apkAssets = latestRelease?.assets.filter((asset) => /\.apk$/i.test(asset.name)) ?? [];
  const apkDownloads = apkAssets.reduce((total, asset) => total + asset.downloads, 0);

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
        ...(latestRelease ? { softwareVersion: latestRelease.tag } : {}),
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
          '6-step Nightly Protocol: gathers connected daily data, prepares a Google Docs diary, evaluates reflections, parses explicit plan dates, applies supported tasks/calendar/alarm/sleep/app-limit actions, and saves a report to Google Drive',
          'Direct phone-to-Google Workspace architecture with zero Neubofy backend servers and native Google Gemini compatibility',
          'BYOK multi-provider AI (15+ providers and local Ollama/LM Studio)',
          'Optimized Accessibility Service app & website blocker with dedicated Strict Mode and Calendar-synced auto-blocking & auto-DND',
          'Tapasya Clock with target duration, auto-stop break limit, strict 15-minute backward rounding (44m -> 30m, 45-59m -> 45m), and Tapasya Web QR sync',
          'Sleep schedule with auto Grayscale + DND, phone-sensor sleep tracking, Health Connect, and multiplication math wake-up alarm',
          'Habit tracker, unified XP scoring, and on-device PBKDF2-HMAC-SHA256 + AES-256-GCM encrypted Google Drive backups',
        ],
        description:
          'Reality is a free, open-source Android focus and life-planning app with app blocking, Nightly Protocol, Tapasya focus timer, sleep routines, and direct Google Workspace integrations.',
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      {/* Hero Section */}
      <header id="hero-section" className="relative overflow-hidden border-b border-gray-800 py-14 lg:py-22">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neural-purple/20 via-neural-bg to-neural-bg opacity-50 z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neural-cyan/30 bg-neural-cyan/10 text-neural-cyan text-xs font-mono tracking-wider uppercase">
                <span>GNU GPL v3.0 &bull; Zero Developer Backend &bull; Android</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Your discipline system,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neural-cyan to-neural-purple">
                  running on your own Google account.
                </span>
              </h1>

              <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
                Reality is more than an app blocker. It connects your 6-step <strong>Nightly Protocol</strong>, Accessibility app blocker + <strong>Strict Mode</strong>, <strong>Tapasya Clock</strong>, phone-sensor sleep &amp; multiplication alarm, habits, and XP — talking directly to your own Google Drive, Docs, Calendar, and Tasks with zero Neubofy servers in between.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <Star size={16} className="text-neural-purple" />
                  <span className="font-mono text-sm">
                    {repository ? `${formatCount(repository.stargazers)} GitHub stars` : 'GitHub stars unavailable'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <Download size={16} className="text-neural-cyan" />
                  <span className="font-mono text-sm">
                    {apkAssets.length > 0
                      ? `${formatCount(apkDownloads)} latest-release APK downloads`
                      : 'Latest APK data unavailable'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 bg-neural-card/60 px-4 py-2 rounded-lg border border-gray-800">
                  <GitFork size={16} className="text-neural-cyan" />
                  <span className="font-mono text-sm">
                    {latestRelease ? `Latest release ${latestRelease.tag}` : 'Latest release unavailable'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <HeroActions />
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

      <section id="github-project" className="border-b border-gray-800 bg-neural-card/30 py-12">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-neural-cyan">
                Live project information
              </p>
              <h2 className="text-2xl font-extrabold text-white">Built in public on GitHub</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-gray-400">
                Repository activity and release asset counts are fetched on the server from GitHub and refreshed hourly.
              </p>
            </div>
            <a
              href="https://github.com/neubofy/Reality"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-neural-cyan"
            >
              Open GitHub repository <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Stars', value: repository ? formatCount(repository.stargazers) : 'Unavailable' },
              { label: 'Forks', value: repository ? formatCount(repository.forks) : 'Unavailable' },
              { label: 'Open issues', value: repository ? formatCount(repository.openIssues) : 'Unavailable' },
              { label: 'License', value: repository?.license ?? 'Unavailable' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-gray-800 bg-neural-card p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-gray-400">{item.label}</p>
                <p className="mt-2 text-xl font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-gray-800 bg-neural-card p-6">
              <h3 className="text-lg font-bold text-white">Repository activity</h3>
              {repository ? (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">
                    {repository.description || 'No repository description is currently published.'}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-gray-400">Primary language</dt>
                      <dd className="mt-1 text-gray-100">{repository.language || 'Not reported'}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-400">Default branch</dt>
                      <dd className="mt-1 font-mono text-gray-100">{repository.defaultBranch}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-400">Last repository push</dt>
                      <dd className="mt-1 text-gray-100">{formatDate(repository.pushedAt)}</dd>
                    </div>
                  </dl>
                  {repository.topics.length > 0 && (
                    <ul aria-label="GitHub topics" className="mt-4 flex flex-wrap gap-2">
                      {repository.topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-full border border-neural-cyan/20 bg-neural-cyan/5 px-3 py-1 text-xs text-neural-cyan"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <p className="mt-3 text-sm text-gray-400">
                  GitHub repository details are temporarily unavailable. View the repository for current information.
                </p>
              )}
            </article>

            <article className="rounded-2xl border border-gray-800 bg-neural-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white">Latest stable release</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {latestRelease
                      ? `${latestRelease.title || latestRelease.tag} · ${formatDate(latestRelease.publishedAt)}`
                      : 'Release details are temporarily unavailable.'}
                  </p>
                </div>
                {latestRelease && (
                  <a
                    href={latestRelease.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-neural-cyan hover:underline"
                  >
                    Release notes
                  </a>
                )}
              </div>
              {apkAssets.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {apkAssets.map((asset) => (
                    <li key={asset.url}>
                      <a
                        href={asset.url}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-800 bg-black/30 px-3 py-2 text-sm hover:border-neural-cyan/50"
                      >
                        <span className="break-all font-mono text-gray-200">{asset.name}</span>
                        <span className="whitespace-nowrap text-xs text-gray-400">
                          {formatFileSize(asset.size)} · {formatCount(asset.downloads)} downloads
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-gray-400">
                  No APK download metrics are available for the latest stable release.
                </p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Quick Feature Jump Bar — 1-Click Access to Every System */}
      <section aria-label="Quick feature navigation" className="bg-neural-card/40 border-b border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
            <span className="text-gray-500 font-mono mr-2 hidden sm:inline">Jump to:</span>
            <a href="#nightly-protocol" className="px-3.5 py-1.5 rounded-full bg-neural-cyan/10 text-neural-cyan border border-neural-cyan/30 hover:bg-neural-cyan/20 transition-colors font-medium">
              1. Nightly Protocol (6 Steps)
            </a>
            <a href="#blocker" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              2. Blocker &amp; Strict Mode
            </a>
            <a href="#tapasya" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              3. Tapasya Clock
            </a>
            <a href="#sleep-habits" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              4. Sleep, Math Alarm &amp; Habits
            </a>
            <a href="#screenshots-gallery" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              5. App Screens
            </a>
            <a href="#nightly-ai" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              6. BYOK AI &amp; Setup
            </a>
            <a href="#faq" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              7. FAQ
            </a>
            <a href="#github-project" className="px-3.5 py-1.5 rounded-full bg-white/5 text-gray-200 border border-gray-800 hover:border-gray-600 transition-colors">
              GitHub Project
            </a>
          </div>
        </div>
      </section>

      {/* 1. Star Feature: 6-Step Nightly Protocol */}
      <section id="nightly-protocol" className="py-20 bg-neural-bg border-b border-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              <Moon size={14} /> Star Feature &bull; Best Done 10:00 PM – 12:00 AM Before Sleeping
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Nightly Protocol: The 6-Step Evening Ritual
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Nightly Protocol is a manual evening routine for reflecting on connected activity and preparing your upcoming schedule. It can use available diary, plan, task, Calendar, Health Connect, and device-usage data; the data and actions available depend on your permissions and account setup.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NIGHTLY_STEPS.map((step) => (
              <article
                key={step.num}
                className="bg-neural-card/60 border border-gray-800 rounded-2xl p-6 space-y-3 hover:border-neural-cyan/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neural-cyan/10 text-neural-cyan border border-neural-cyan/25">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{step.desc}</p>
              </article>
            ))}
          </div>

          {/* Direct-to-Google + AI configuration callout */}
          <div className="bg-neural-card border border-gray-800 rounded-2xl p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FileText size={20} className="text-neural-cyan" />
                Direct Phone &rarr; Google Drive. Zero Neubofy Middleman.
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Reality writes lots of structured files in your Google Drive, but it is 100% yours — the app talks straight to Google APIs. Neubofy never sits in between, never sees your diaries or plans, and controls nothing.
              </p>
            </div>
            <div className="space-y-3 border-t md:border-t-0 md:border-l border-gray-800 pt-6 md:pt-0 md:pl-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu size={20} className="text-neural-purple" />
                AI for Your Evening Workflow
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Reality uses configurable AI for specific Nightly Protocol tasks, including interpreting your written plan. You choose a supported provider and key or a compatible local model; you can also use Google Gemini independently with documents in your Google account.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. App & Website Blocker + Dedicated Strict Mode */}
      <section id="blocker" className="py-20 bg-neural-card/20 border-b border-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Blocker &amp; Anti-Bypass Protection
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              App &amp; Website Blocker + Dedicated Strict Mode
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Built as optimized as possible on Android&apos;s Accessibility Service, paired with maximum strictness so you cannot cheat on your own rules when willpower drops.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <Shield size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">Optimized Accessibility Blocker</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Set daily limits per app, group distracting apps under a shared cap, block distracting URLs in browsers, and block short-form feeds without draining battery.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-purple/10 border border-neural-purple/20 flex items-center justify-center">
                <Lock size={20} className="text-neural-purple" />
              </div>
              <h3 className="text-lg font-bold text-white">Dedicated Strict Mode</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Maximum strictness enforced with timer or password locks plus optional Device Admin anti-uninstall protection — preventing impulse rule changes or uninstalls until your lock ends.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <Calendar size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">Calendar-Synced Auto-Block &amp; DND</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Syncs today&apos;s Google Calendar automatically via WorkManager (15m to 4h). Whenever a study or productive session starts — even one created in Google Calendar — Reality automatically blocks distracting apps and turns on <strong>Do Not Disturb (DND)</strong>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Tapasya Clock (Built by Neubofy) */}
      <section id="tapasya" className="py-20 bg-neural-bg border-b border-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
                  Original Focus Engine by Neubofy
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                  Tapasya Clock — Not a Timer, Stopwatch, or Pomodoro
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  Tapasya has its own strict discipline logic built specifically to reward real unbroken focus and eliminate fake &quot;I studied for 4 hours&quot; padding.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-neural-cyan font-bold text-sm">
                    <Clock size={16} /> Target Duration + Break Limit
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Set your target study duration and a strict total break limit. If you pause too long and cross your break limit, Tapasya <strong>auto-stops</strong> the session.
                  </p>
                </div>

                <div className="bg-neural-card/60 border border-gray-800 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-neural-purple font-bold text-sm">
                    <Zap size={16} /> Strict 15-Min Backward Rounding
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Effective time rounds <strong>down</strong> to completed 15-minute blocks: <strong>44 min logs as 30 min</strong>, while <strong>45–59 min logs as 45 min</strong>. Finish the block to earn it.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/tapashya"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-neural-cyan text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors"
                >
                  Open Tapasya Web <ArrowRight size={18} />
                </Link>
                <span className="text-xs text-gray-400 font-mono">
                  Desktop timer + Picture-in-Picture + offline QR sync to Android
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-mono uppercase tracking-wider text-gray-400">
                  How Tapasya Logs Effective Time
                </h3>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-gray-800">
                    <span className="text-gray-300">Focused 29 min</span>
                    <span className="text-neural-cyan font-bold">&rarr; Logged as 15 min</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-gray-800">
                    <span className="text-gray-300">Focused 44 min</span>
                    <span className="text-neural-cyan font-bold">&rarr; Logged as 30 min</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-neural-cyan/30">
                    <span className="text-white">Focused 45–59 min</span>
                    <span className="text-neural-cyan font-bold">&rarr; Logged as 45 min</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-black/50 border border-red-500/30">
                    <span className="text-gray-300">Break limit exceeded</span>
                    <span className="text-red-400 font-bold">&rarr; Session Auto-Stops</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sleep Schedule, Sensor Tracking, Multiplication Alarm, Habits & Backups */}
      <section id="sleep-habits" className="py-20 bg-neural-card/20 border-b border-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Sleep, Wake-Up, Habits &amp; Backups
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Built for Your Full 24-Hour Cycle
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <EyeOff size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">Auto Grayscale &amp; DND Sleep Mode</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                When your sleep schedule starts, Reality automatically turns on <strong>Grayscale</strong> and <strong>Do Not Disturb</strong> and locks distracting apps so scrolling ends on time.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-purple/10 border border-neural-purple/20 flex items-center justify-center">
                <AlarmClock size={20} className="text-neural-purple" />
              </div>
              <h3 className="text-lg font-bold text-white">Multiplication Wake-Up Alarm</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Not a slide-to-dismiss alarm you turn off half-asleep — you must solve a <strong>multiplication problem</strong> to confirm you&apos;re actually awake.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-cyan/10 border border-neural-cyan/20 flex items-center justify-center">
                <HeartPulse size={20} className="text-neural-cyan" />
              </div>
              <h3 className="text-lg font-bold text-white">Sensor Sleep, Habits &amp; Health Connect</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Tracks sleep using your phone&apos;s sensors, reads steps/calories/sleep from Android Health Connect, and pairs with a built-in <strong>Habit Tracker</strong> and unified XP score.
              </p>
            </article>

            <article className="bg-neural-card border border-gray-800 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neural-purple/10 border border-neural-purple/20 flex items-center justify-center">
                <HardDrive size={20} className="text-neural-purple" />
              </div>
              <h3 className="text-lg font-bold text-white">Encrypted Google Drive Backups</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Back up settings, habits, and history to your own Google Drive, encrypted on-device with your passphrase (<code className="text-xs text-neural-cyan">PBKDF2</code> + <code className="text-xs text-neural-cyan">AES-256-GCM</code>).
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 5. App Screenshots */}
      <section id="screenshots-gallery" className="py-20 bg-neural-bg border-b border-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
              Inside the App
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Screens &amp; Controls</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm">
              A server-rendered visual tour of the Android app, available in the initial page response.
            </p>
          </div>
          <ScreenshotGallery />
        </div>
      </section>

      {/* 6. Nightly Protocol BYOK AI + Optional BYOC Setup */}
      <section id="nightly-ai" className="py-20 bg-neural-card/20 border-b border-gray-800 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="text-center mb-10 space-y-3">
              <span className="text-xs uppercase font-mono tracking-widest text-neural-cyan font-bold">
                BYOK AI for Nightly Protocol (Steps 2, 3 &amp; 5)
              </span>
              <h2 className="text-3xl font-extrabold text-white">Plug In Any AI Provider — Straight From Your Phone</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
                Open <strong>Nightly Settings</strong> and paste your own API key (or a local Ollama URL). Keys stay encrypted in Android <code className="text-neural-cyan">EncryptedSharedPreferences</code> and calls go directly to your chosen provider.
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

          <div id="byok-setup" className="max-w-4xl mx-auto">
            <div className="text-center mb-8 space-y-2">
              <h3 className="text-2xl font-extrabold text-white">Optional: Bring Your Own Google Cloud Project</h3>
              <p className="text-gray-400 text-sm">
                Want Google Drive, Docs, Calendar, and Tasks running under your own Google Cloud OAuth credentials?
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
                <h4 className="text-base font-bold text-white mb-2">Prefer step-by-step guidance?</h4>
                <p className="text-gray-400 text-xs mb-3">
                  Use this prompt with an AI assistant for step-by-step guidance. The prompt is included in the server-rendered page and can be selected and copied.
                </p>
                <details className="relative rounded-xl border border-gray-800 bg-[#0d1117]">
                  <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-neural-cyan">
                    Show Google Cloud setup prompt
                  </summary>
                  <div className="px-4 pb-4 text-gray-300 text-xs font-mono overflow-x-auto">
                    <CopyPromptButton prompt={GOOGLE_CLOUD_SETUP_PROMPT} />
                    <pre className="whitespace-pre-wrap pt-8">{GOOGLE_CLOUD_SETUP_PROMPT}</pre>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Developer FAQ (AEO & GEO Optimized) */}
      <section id="faq" className="py-20 bg-neural-bg border-b border-gray-800 scroll-mt-20">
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
