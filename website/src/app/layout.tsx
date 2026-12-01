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
    default: "Reality — Open-Source Android Discipline System & Zero-Backend App Blocker",
    template: "%s | Reality",
  },
  description:
    "Reality is a free, open-source (GNU GPL v3.0) Android discipline system with zero developer servers. Combines Nightly Protocol (Google Drive/Docs diary, reports & plans), Google Calendar & Tasks sync, Strict Mode anti-bypass app & website blocking, Tapasya focus timer, habits, and encrypted backups.",
  keywords: [
    "Reality app",
    "open source Android discipline app",
    "open source app blocker Android",
    "GPL v3 Android productivity app",
    "Nightly Protocol Google Drive diary",
    "zero backend productivity app",
    "Strict Mode anti bypass app blocker",
    "Tapasya focus timer",
    "Google Workspace Gemini diary planner",
    "BYOK AI Android journaling app",
  ],
  authors: [{ name: "Pawan Washudev", url: "https://github.com/pawanwashudev-official" }],
  creator: "Pawan Washudev (Neubofy)",
  publisher: "Neubofy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Reality — Open-Source Android Discipline System (Zero Backend, GPL v3)",
    description:
      "More than an app blocker: Nightly Protocol writes your diaries, reports, and plans into your own Google Drive & Docs, syncs Calendar & Tasks, enforces Strict Mode, and tracks deep focus — 100% open source with zero Neubofy servers.",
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
    title: "Reality — Open-Source Android Discipline System (Zero Backend, GPL v3)",
    description:
      "Nightly Protocol in your own Google Drive & Docs, Strict Mode app/website blocker, Tapasya focus timer, and Google Calendar/Tasks sync. Free & open source under GNU GPL v3.0.",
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
    <html lang="en">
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
                  "description": "Official documentation, APK downloads, and Tapasya Web focus timer for Reality — an open-source (GNU GPL v3.0), zero-backend Android discipline system."
                }
              ]
            })
          }}
        />

        {/* Global Navigation Bar */}
        <nav className="border-b border-gray-800 bg-neural-card/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex-shrink-0 flex items-center gap-3">
                <Image
                  src="https://res.cloudinary.com/dnh4fonis/image/upload/v1781091079/ck39669alz53z3vkeiaq.png"
                  alt="Reality Logo"
                  width={32}
                  height={32}
                  className="rounded-lg"
                />
                <Link href="/" className="font-bold text-xl tracking-tight text-white">Reality</Link>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-6 font-mono text-sm">
                <Link href="/" className="text-gray-300 hover:text-neural-cyan transition-colors px-3 py-2 rounded-md font-medium">HOME</Link>
                <Link href="/tapashya" className="text-gray-300 hover:text-neural-cyan transition-colors px-3 py-2 rounded-md font-medium border border-neural-cyan/30 rounded-lg">TAPASYA WEB</Link>
                <Link href="/readme" className="text-gray-400 hover:text-white transition-colors px-3 py-2 rounded-md font-medium">DOCS</Link>
                <Link href="/privacypolicy" className="text-gray-400 hover:text-white transition-colors px-3 py-2 rounded-md font-medium">PRIVACY</Link>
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
      </body>
    </html>
  );
}
