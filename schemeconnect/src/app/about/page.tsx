'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in pb-12">
      <div className="text-center space-y-3">
        <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-emerald-800 to-emerald-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-emerald-950/20">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          About SchemeConnect
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
          {t(
            'Discover. Understand. Connect. Bridging the gap between Tamil Nadu students and government welfare programs.',
            'கண்டறி. அறிந்துகொள். இணை. தமிழ்நாட்டு மாணவர்களுக்கான அரசு நலத்திட்ட வழிகாட்டி.'
          )}
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed shadow-xs">
        <div>
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white mb-2">
            Our Mission
          </h2>
          <p>
            Every year, hundreds of crores in scholarship funds and fee concessions across Tamil Nadu go underutilized simply because students and parents are unaware of eligibility criteria or complex application procedures.
          </p>
          <p className="mt-2">
            SchemeConnect combines verified government data with a deterministic eligibility engine and an intelligent bilingual AI assistant (ConnectAI) to empower students from all 38 districts to claim their rightful educational support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-1 text-center">
            <ShieldCheck className="w-6 h-6 text-emerald-600 mx-auto" />
            <h3 className="font-bold text-slate-900 dark:text-white">Verified Data</h3>
            <p className="text-[11px] text-slate-500">Official Gazettes &amp; TN portals</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-1 text-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
            <h3 className="font-bold text-slate-900 dark:text-white">Zero Guesswork</h3>
            <p className="text-[11px] text-slate-500">Deterministic matching engine</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-1 text-center">
            <Sparkles className="w-6 h-6 text-emerald-600 mx-auto" />
            <h3 className="font-bold text-slate-900 dark:text-white">ConnectAI</h3>
            <p className="text-[11px] text-slate-500">English &amp; Tamil Voice AI</p>
          </div>
        </div>
      </div>
    </div>
  );
}
