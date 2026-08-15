'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, Trash2, ArrowRight, Sparkles, ExternalLink, Calendar, Building2 } from 'lucide-react';
import { Scheme } from '@/types/database';
import { useLanguage } from '@/hooks/useLanguage';

export default function SavedSchemesPage() {
  const { language, t } = useLanguage();
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSaved = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/saved');
      const data = await res.json();
      if (Array.isArray(data)) {
        setSavedSchemes(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleRemove = async (schemeId: string) => {
    try {
      await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schemeId, action: 'remove' })
      });
      setSavedSchemes(prev => prev.filter(s => s.id !== schemeId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddToTracker = async (schemeId: string) => {
    try {
      await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schemeId, status: 'Interested', notes: 'Saved from bookmarks' })
      });
      alert(t('Added to Application Tracker!', 'விண்ணப்ப கண்காணிப்பில் சேர்க்கப்பட்டது!'));
    } catch (err) {
      console.error(err);
    }
  };

  const isTa = language === 'ta';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('Saved Schemes', 'சேமித்த திட்டங்கள்')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t(
              'Bookmarks and shortlisted scholarships for quick access.',
              'நீங்கள் புக்மார்க் செய்த அரசு உதவித்தொகை திட்டங்கள்.'
            )}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="h-32 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : savedSchemes.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mx-auto mb-3">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t('No saved schemes yet', 'சேமிக்கப்பட்ட திட்டங்கள் எதுவும் இல்லை')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            {t(
              'Browse the scheme catalog or ask ConnectAI to bookmark scholarships you are interested in.',
              'திட்டங்களை தேடி புக்மார்க் செய்யவும் அல்லது ConnectAI மூலம் சேர்க்கவும்.'
            )}
          </p>
          <Link
            href="/explore"
            className="inline-block mt-4 px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors shadow-sm"
          >
            {t('Explore Schemes', 'திட்டங்களை காண்க')}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {savedSchemes.map(scheme => (
            <div
              key={scheme.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-emerald-600/50 transition-colors"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {scheme.category}
                  </span>
                  <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                    {scheme.benefits}
                  </span>
                </div>

                <Link
                  href={`/schemes/${scheme.slug}`}
                  className="font-extrabold text-base text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 block transition-colors"
                >
                  {isTa && scheme.name_ta ? scheme.name_ta : scheme.name}
                </Link>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="truncate">{scheme.department}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleAddToTracker(scheme.id)}
                  type="button"
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                >
                  {t('Track', 'கண்காணி')}
                </button>

                <Link
                  href={`/schemes/${scheme.slug}`}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-emerald-800 dark:hover:bg-emerald-400 transition-colors"
                >
                  {t('View', 'விவரம்')}
                </Link>

                <button
                  onClick={() => handleRemove(scheme.id)}
                  type="button"
                  aria-label="Remove saved scheme"
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  title="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
