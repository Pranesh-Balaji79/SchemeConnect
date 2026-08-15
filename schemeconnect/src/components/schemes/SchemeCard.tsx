'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  Sparkles,
  Calendar,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { Scheme } from '@/types/database';
import { useLanguage } from '@/hooks/useLanguage';

interface SchemeCardProps {
  scheme: Scheme;
  onAskAI?: (scheme: Scheme) => void;
  isSavedInitial?: boolean;
}

export function SchemeCard({ scheme, onAskAI, isSavedInitial = false }: SchemeCardProps) {
  const { language, t } = useLanguage();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Check save state from API
    fetch(`/api/saved?checkId=${scheme.id}`)
      .then(res => res.json())
      .then(data => {
        if (typeof data.isSaved === 'boolean') {
          setIsSaved(data.isSaved);
        }
      })
      .catch(() => {});
  }, [scheme.id]);

  const handleToggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaving(true);
    try {
      const res = await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemeId: scheme.id,
          action: isSaved ? 'remove' : 'save'
        })
      });
      const data = await res.json();
      setIsSaved(data.saved);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const isTa = language === 'ta';
  const name = isTa && scheme.name_ta ? scheme.name_ta : scheme.name;
  const shortDesc = isTa && scheme.short_description_ta ? scheme.short_description_ta : scheme.short_description;
  const dept = isTa && scheme.department_ta ? scheme.department_ta : scheme.department;
  const benefits = isTa && scheme.benefits_ta ? scheme.benefits_ta : scheme.benefits;
  const category = isTa && scheme.category_ta ? scheme.category_ta : scheme.category;

  const getStatusBadge = () => {
    if (scheme.status === 'Expiring Soon') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <Calendar className="w-3 h-3 mr-1" />
          {t('Expiring Soon', 'விரைவில் முடிகிறது')}
        </span>
      );
    }
    if (scheme.status === 'Upcoming') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
          <Calendar className="w-3 h-3 mr-1" />
          {t('Upcoming', 'வரவிருப்பது')}
        </span>
      );
    }
    if (scheme.status === 'Expired') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
          {t('Expired', 'காலாவதியானது')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
        <CheckCircle2 className="w-3 h-3 mr-1" />
        {t('Active', 'செயலில் உள்ளது')}
      </span>
    );
  };

  return (
    <div className="group relative flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300">
      {/* Top badges & Save action */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {category}
            </span>
            {getStatusBadge()}
            {scheme.verification_status === 'verified' && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800" title="Verified with official Government Gazette">
                <ShieldCheck className="w-3 h-3 mr-0.5 text-emerald-600" />
                Verified
              </span>
            )}
          </div>

          <button
            onClick={handleToggleSave}
            disabled={isSaving}
            aria-label={isSaved ? 'Remove from saved' : 'Save scheme'}
            className={`p-2 rounded-full transition-all ${
              isSaved
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Scheme Title */}
        <Link href={`/schemes/${scheme.slug}`} className="block group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
            {name}
          </h3>
        </Link>

        {/* Department Info */}
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-1.5">
          <Building2 className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{dept}</span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 line-clamp-2 leading-relaxed">
          {shortDesc}
        </p>

        {/* Highlighted Benefits Card */}
        <div className="mt-4 p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100/80 dark:border-emerald-900/50">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-900 dark:text-emerald-300">
            <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t('Key Benefit', 'முக்கிய பயன்')}:</span>
          </div>
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 line-clamp-1">
            {benefits}
          </p>
        </div>
      </div>

      {/* Card Footer: Deadline & Action Buttons */}
      <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          {scheme.application_end ? (
            <span>
              {t('Deadline', 'கடைசி தேதி')}:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {new Date(scheme.application_end).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </strong>
            </span>
          ) : (
            <span>{t('Year-round Open', 'ஆண்டு முழுவதும்')}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Ask ConnectAI Button for this Scheme */}
          {onAskAI && (
            <button
              onClick={() => onAskAI(scheme)}
              type="button"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
              title="Ask ConnectAI about this scheme"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">{t('Ask AI', 'AI')}</span>
            </button>
          )}

          {/* View Details Link */}
          <Link
            href={`/schemes/${scheme.slug}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-emerald-800 dark:hover:bg-emerald-400 transition-colors"
          >
            <span>{t('View', 'விவரம்')}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
