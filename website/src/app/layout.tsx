import Script from "next/script";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Link from 'next/link';
import Image from 'next/image';
import { Analytics } from '@vercel/analytics/next';
import MobileNav from './MobileNav';
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL("https://reality.neubofy.in"),
  title: {
    default: "Reality — Your Discipline System, Running on Your Own Google Account",
    template: "%s | Reality",
  },
  description:
    "Reality is a free, open-source (GNU GPL v3.0) Android discipline system with zero developer servers. Features the 6-step Nightly Protocol (smart Google Docs diary, honesty check, essay-style plan, auto Calendar/Tasks/alarm/limits & PDF report to Drive), Strict Mode app blocker, Tapasya Clock, sensor sleep tracking, and multiplication alarm.",
  keywords: [
    "Reality app",
    "open source Android discipline app",
    "open source app blocker Android",
    "GPL v3 Android productivity app",
    "Nightly Protocol Google Drive diary",
    "zero backend productivity app",
    "Strict Mode anti bypass app blocker",
    "Tapasya clock focus timer",
    "multiplication math alarm Android",
    "Google Workspace Gemini diary planner",
  ],
  authors: [{ name: "Pawan Washudev", url: "https://github.com/pawanwashudev-official" }],
  creator: "Pawan Washudev (Neubofy)",
  publisher: "Neubofy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Reality — Your Discipline System, Running on Your Own Google Account",
    description:
      "6-step Nightly Protocol in your own Google Drive & Docs, Accessibility app blocker + Strict Mode, Tapasya Clock with 15-min backward rounding, sensor sleep + math alarm. Free & open source under GNU GPL v3.0.",
    url: "https://reality.neubofy.in",
    siteName: "Reality",
    images: [
      {
        url: "/dashboard_mockup.png",
        width: 1200,
        height: 630,
        alt: "Reality Android discipline app dashboard preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reality — Your Discipline System, Running on Your Own Google Account",
    description:
      "6-step Nightly Protocol in Google Drive & Docs, Strict Mode blocker, Tapasya Clock, sensor sleep + math alarm. Zero backend servers, GNU GPL v3.0.",
    images: ["/dashboard_mockup.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.className} bg-neural-bg text-gray-100 min-h-screen flex flex-col overflow-x-hidden`}>
        {/* Global Organization & WebSite JSON-LD for SEO / AEO / GEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://reality.neubofy.in/#organization",
                  "name": "Neubofy",
                  "url": "https://reality.neubofy.in",
                  "logo": "https://reality.neubofy.in/Realitylogo.png",
                  "founder": {
                    "@type": "Person",
                    "name": "Pawan Washudev",
                    "sameAs": [
                      "https://github.com/pawanwashudev-official",
                      "https://linkedin.com/in/pawanwashudev",
                      "https://instagram.com/pawanwashudev"
                    ]
                  },
                  "sameAs": [
                    "https://github.com/neubofy/Reality"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://reality.neubofy.in/#website",
                  "name": "Reality",
                  "url": "https://reality.neubofy.in",
                  "publisher": {
                    "@id": "https://reality.neubofy.in/#organization"
                  },
                  "description": "Your discipline system, running on your own Google account. Official docs, APK downloads, and Tapasya Web for Reality (GNU GPL v3.0)."
                }
              ]
            })
          }}
        />

        {/* Redesigned Global Navigation Bar — 1-Click Access to Every Feature */}
        <nav className="border-b border-gray-800/90 bg-neural-bg/85 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center gap-4">
              <Link href="/" className="flex-shrink-0 flex items-center gap-2.5 group">
                <Image
                  src="https://res.cloudinary.com/dnh4fonis/image/upload/v1781091079/ck39669alz53z3vkeiaq.png"
                  alt="Reality Logo"
                  width={32}
                  height={32}
                  className="rounded-lg"
                />
                <span className="font-bold text-lg tracking-tight text-white group-hover:text-neural-cyan transition-colors">
                  Reality
                </span>
                <span className="hidden lg:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-neural-cyan/10 text-neural-cyan border border-neural-cyan/25">
                  GPL v3
                </span>
              </Link>

              <div className="hidden md:flex items-center space-x-1 text-sm">
                <Link href="/#nightly-protocol" className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  Nightly Protocol
                </Link>
                <Link href="/#blocker" className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  Blocker
                </Link>
                <Link href="/#tapasya" className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  Tapasya
                </Link>
                <Link href="/#sleep-habits" className="text-gray-300 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  Sleep &amp; Habits
                </Link>
                <Link href="/tapashya" className="text-neural-cyan hover:bg-neural-cyan/10 transition-colors px-3 py-2 rounded-lg font-medium">
                  Tapasya Web
                </Link>
                <Link href="/readme" className="text-gray-400 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  Docs
                </Link>
                <Link href="/#faq" className="text-gray-400 hover:text-white hover:bg-white/5 transition-colors px-3 py-2 rounded-lg font-medium">
                  FAQ
                </Link>
              </div>

              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/download"
                  className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Download APK
                </Link>
              </div>

              <MobileNav />
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-neural-card/50 py-12 border-t border-gray-800 mt-20 relative z-10">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <div className="flex flex-wrap justify-center gap-6 mb-8 font-mono text-sm">
                    <Link href="/" className="text-gray-400 hover:text-neural-cyan transition-colors">Home</Link>
                    <Link href="/#nightly-protocol" className="text-gray-400 hover:text-neural-cyan transition-colors">Nightly Protocol</Link>
                    <Link href="/download" className="text-gray-400 hover:text-neural-cyan transition-colors">Download APK</Link>
                    <Link href="/tapashya" className="text-gray-400 hover:text-neural-cyan transition-colors">Tapasya Web</Link>
                    <Link href="/readme" className="text-gray-400 hover:text-neural-cyan transition-colors">Docs</Link>
                    <Link href="/privacypolicy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="/termsofservice" className="text-gray-400 hover:text-white transition-colors">Terms &amp; GPL v3</Link>
                </div>

                <div className="mb-8 border-t border-gray-800/50 pt-8 max-w-2xl mx-auto">
                    <p className="text-white font-medium mb-4">Questions, bug reports, or feedback:</p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm font-mono">
                        <a href="https://github.com/neubofy/Reality" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-white hover:text-white transition-all text-gray-300">
                            GitHub (GPL v3)
                        </a>
                        <a href="mailto:support@neubofy.in" className="flex items-center gap-2 bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-neural-cyan hover:text-neural-cyan transition-all text-gray-300">
                            Support Email
                        </a>
                        <a href="https://wa.me/pawanwashudev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-green-500 hover:text-green-500 transition-all text-gray-300">
                            WhatsApp
                        </a>
                        <a href="https://t.me/pawanwashudev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-blue-400 hover:text-blue-400 transition-all text-gray-300">
                            Telegram
                        </a>
                        <a href="https://linkedin.com/in/pawanwashudev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 hover:border-blue-600 hover:text-blue-600 transition-all text-gray-300">
                            LinkedIn
                        </a>
                    </div>
                </div>

                <p className="text-gray-500 text-sm font-mono">
                  &copy; {new Date().getFullYear()} Neubofy &bull; Free &amp; Open Source under{' '}
                  <a href="https://github.com/neubofy/Reality/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-neural-cyan underline">
                    GNU GPL v3.0
                  </a>
                </p>
            </div>
        </footer>
        <Analytics />
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={'{"token":"b5431c20efb1420fa8f101763b4903d0"}'}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
