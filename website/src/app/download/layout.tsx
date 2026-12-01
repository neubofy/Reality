import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "Download Reality APK (Latest Release)",
  description: "Download the latest stable Android APK of Reality directly from GitHub Releases \u2014 free, open source under GNU GPL v3.0, with zero developer backend servers.",
  alternates: {
    canonical: "/download",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
