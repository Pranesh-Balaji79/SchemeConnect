'use client';

import React from 'react';
import { Scheme } from '@/types/database';
import { SchemeCard } from './SchemeCard';
import { Sparkles, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface SchemeGridProps {
  schemes: Scheme[];
  isLoading?: boolean;
  onAskAI?: (scheme: Scheme) => void;
  emptyTitle?: string;
  emptySubtitle?: string;
}

export function SchemeGrid({
  schemes,
  isLoading = false,
  onAskAI,
  emptyTitle,
  emptySubtitle
}: SchemeGridProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 animate-pulse space-y-4"
          >
            <div className="flex justify-between">
              <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-full w-24" />
              <div className="h-6 w-6 bg-slate-200 dark:bg-slate-800 rounded-full" />
            </div>
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-xl w-3/4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/2" />
            <div className="h-12 bg-slate-100 dark:bg-slate-800/60 rounded-2xl" />
            <div className="flex justify-between pt-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-20" />
              <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (schemes.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto mb-3">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h4 className="font-bold text-base text-slate-900 dark:text-white">
          {emptyTitle || t('No schemes match your current filters', 'பொருந்தக்கூடிய திட்டங்கள் எதுவும் இல்லை')}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
          {emptySubtitle ||
            t(
              'Try clearing some filter criteria or ask ConnectAI to recommend matching schemes.',
              'வடிகட்டிகளை மாற்றி மீண்டும் முயற்சிக்கவும் அல்லது ConnectAI-யிடம் பரிந்துரைகளை கேளுங்கள்.'
            )}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {schemes.map(scheme => (
        <SchemeCard key={scheme.id} scheme={scheme} onAskAI={onAskAI} />
      ))}
    </div>
  );
}
