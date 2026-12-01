'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/5 focus:outline-none"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-neural-card/95 backdrop-blur-xl border-b border-gray-800 p-4 flex flex-col gap-1.5 text-sm shadow-2xl z-50">
          <Link onClick={() => setIsOpen(false)} href="/#nightly-protocol" className="text-gray-200 hover:text-neural-cyan hover:bg-white/5 px-3 py-2.5 rounded-lg font-medium">
            Nightly Protocol (6 Steps)
          </Link>
          <Link onClick={() => setIsOpen(false)} href="/#blocker" className="text-gray-200 hover:text-neural-cyan hover:bg-white/5 px-3 py-2.5 rounded-lg font-medium">
            App Blocker &amp; Strict Mode
          </Link>
          <Link onClick={() => setIsOpen(false)} href="/#tapasya" className="text-gray-200 hover:text-neural-cyan hover:bg-white/5 px-3 py-2.5 rounded-lg font-medium">
            Tapasya Clock
          </Link>
          <Link onClick={() => setIsOpen(false)} href="/#sleep-habits" className="text-gray-200 hover:text-neural-cyan hover:bg-white/5 px-3 py-2.5 rounded-lg font-medium">
            Sleep, Math Alarm &amp; Habits
          </Link>
          <Link onClick={() => setIsOpen(false)} href="/tapashya" className="text-neural-cyan hover:bg-neural-cyan/10 px-3 py-2.5 rounded-lg font-semibold">
            Tapasya Web Timer
          </Link>
          <div className="border-t border-gray-800 my-1.5" />
          <div className="grid grid-cols-2 gap-2">
            <Link onClick={() => setIsOpen(false)} href="/readme" className="text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg">
              Docs
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/#faq" className="text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg">
              FAQ
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/privacypolicy" className="text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg">
              Privacy
            </Link>
            <Link onClick={() => setIsOpen(false)} href="/termsofservice" className="text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg">
              GPL v3
            </Link>
          </div>
          <Link
            onClick={() => setIsOpen(false)}
            href="/download"
            className="mt-2 w-full text-center px-4 py-2.5 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Download APK
          </Link>
        </div>
      )}
    </div>
  );
}
