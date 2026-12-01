import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "Tapasya Web \u2014 Deep Focus Timer & Android QR Sync",
  description: "Distraction-free desktop focus timer with pause limits, Google Calendar sync, Picture-in-Picture mini mode, and offline QR code sync to the Reality Android app.",
  alternates: {
    canonical: "/tapashya",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
