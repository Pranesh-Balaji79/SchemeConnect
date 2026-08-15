'use client';

import React from 'react';
import Link from 'next/link';
import { HelpCircle, Sparkles, ChevronRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function HelpPage() {
  const { t } = useLanguage();

  const faqs = [
    {
      q: 'How does ConnectAI verify my eligibility?',
      a: 'ConnectAI connects directly to our deterministic eligibility engine which evaluates your profile against exact criteria defined in official Tamil Nadu Government guidelines (such as 6th to 12th Govt school study for Pudhumai Penn or income thresholds for Post-Matric schemes).'
    },
    {
      q: 'What is the 7.5% Horizontal Reservation Scheme?',
      a: 'Under Tamil Nadu Government regulations, 7.5% of seats in professional courses (Engineering, Medical, Agriculture, Law, etc.) are reserved for government school students, with 100% of college tuition, hostel, and mess fees funded by the state.'
    },
    {
      q: 'Can I ask questions in Tamil?',
      a: 'Yes! ConnectAI provides full native Tamil (தமிழ்) and voice speech support. You can type or speak in Tamil and receive accurate explanations.'
    },
    {
      q: 'How do I save schemes or track application deadlines?',
      a: 'Click the Bookmark icon on any scheme card to save it. You can also view your saved items under the Saved tab, or track your progress across different stages in the Application Tracker.'
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          {t('Help & Frequently Asked Questions', 'உதவி மற்றும் அடிக்கடி கேட்கப்படும் கேள்விகள்')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t(
            'Common queries about scholarships, required certificates, and using ConnectAI.',
            'உதவித்தொகைகள் மற்றும் தகுதி தொடர்பான பொதுவான கேள்விகள்.'
          )}
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2"
          >
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-sm text-emerald-950 dark:text-emerald-300">
            {t('Still have questions?', 'இன்னும் சந்தேகங்கள் உள்ளதா?')}
          </h3>
          <p className="text-xs text-emerald-800/80 dark:text-emerald-400 mt-0.5">
            {t(
              'ConnectAI is available 24/7 in English and Tamil to answer any scheme query.',
              'ConnectAI-யிடம் எந்நேரமும் உங்கள் கேள்விகளை கேட்கலாம்.'
            )}
          </p>
        </div>
        <Link
          href="/connectai"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-extrabold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors shrink-0 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('Ask ConnectAI Now', 'AI-யிடம் கேள்')}</span>
        </Link>
      </div>
    </div>
  );
}
