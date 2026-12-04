import React from 'react';
import Image from 'next/image';

interface Screenshot {
  title: string;
  img: string;
  desc: string;
}

const SCREENS: Screenshot[] = [
  { title: 'Life OS Dashboard', img: '/dashboard_mockup.png', desc: 'A central view of focus, habits, activity, and daily progress.' },
  { title: 'Tapasya Focus Timer', img: '/tapasya_timer_mockup.png', desc: 'A focus session with target duration and break limits.' },
  { title: 'Nightly Protocol', img: '/nightly_protocol_mockup.png', desc: 'An evening workflow for reflection, planning, and Google Workspace actions.' },
  { title: 'Settings Console', img: '/settings_mockup.png', desc: 'Controls for app blocking, schedules, sync, and backups.' },
  { title: 'Usage Statistics', img: '/usage_stats_mockup.png', desc: 'On-device screen-time and app-usage information.' },
  { title: 'XP Analytics', img: '/progress_mockup.png', desc: 'Progress history for focus sessions and daily goals.' },
  { title: 'Google Profile Sync', img: '/profile_mockup.png', desc: 'Connect your Google account for supported Drive, Docs, Calendar, and Tasks features.' },
  { title: 'Tapasya Settings', img: '/tapasya_settings_mockup.png', desc: 'Configure focus targets, pause limits, and app restrictions.' },
  { title: 'Permissions', img: '/permissions_mockup.png', desc: 'Review the permissions used by Android features.' },
  { title: 'Nightly Protocol Settings', img: '/nightly_settings_mockup.png', desc: 'Choose an AI provider and configure the evening workflow.' },
];

export default function ScreenshotGallery() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {SCREENS.map((screen) => (
        <figure
          key={screen.img}
          className="overflow-hidden rounded-2xl border border-gray-800 bg-neural-card"
        >
          <Image
            src={screen.img}
            alt={`Reality app screen: ${screen.title}`}
            width={500}
            height={1000}
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 20vw"
            className="h-auto w-full bg-black object-contain"
          />
          <figcaption className="space-y-2 p-4">
            <h3 className="font-bold text-white">{screen.title}</h3>
            <p className="text-sm leading-relaxed text-gray-400">{screen.desc}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
