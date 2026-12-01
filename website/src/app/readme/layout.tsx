import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: "Documentation & Architecture (README)",
  description: "Full developer documentation for Reality: Nightly Protocol, Google Drive/Docs/Calendar/Tasks zero-backend architecture, Strict Mode, Tapasya, BYOK AI, and building from source.",
  alternates: {
    canonical: "/readme",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
