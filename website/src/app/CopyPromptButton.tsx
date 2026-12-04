'use client';

import React from 'react';

export default function CopyPromptButton({ prompt }: { prompt: string }) {
  return (
    <button 
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(prompt);
          window.alert('Prompt copied to clipboard!');
        } catch (error) {
          console.error('Unable to copy the setup prompt:', error);
          window.alert('Unable to copy the prompt. Select and copy the text below.');
        }
      }}
      className="absolute top-4 right-4 bg-neural-purple hover:bg-neural-purple/80 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-lg flex items-center gap-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
      Copy Prompt
    </button>
  );
}
