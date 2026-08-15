'use client';

import React from 'react';
import { ConnectAIChat } from '@/components/connectai/ConnectAIChat';
import { useLanguage } from '@/hooks/useLanguage';

export default function ConnectAiPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span>ConnectAI Intelligent Assistant</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t(
              'Voice-enabled bilingual assistant grounded on Tamil Nadu Government scheme databases.',
              'தமிழ்நாடு அரசு திட்ட தரவுத்தளத்துடன் இணைக்கப்பட்ட நேரடி AI வழிகாட்டி.'
            )}
          </p>
        </div>
      </div>

      <ConnectAIChat isFullPage={true} />
    </div>
  );
}
