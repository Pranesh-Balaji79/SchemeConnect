'use client';

import React from 'react';
import { EligibilityWizard } from '@/components/eligibility/EligibilityWizard';
import { useLanguage } from '@/hooks/useLanguage';

export default function EligibilityPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in pb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          {t('Personalized Eligibility Evaluator', 'தனிப்பயனாக்கப்பட்ட தகுதி மதிப்பீடு')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t(
            'Answer 3 quick steps to check which Tamil Nadu scholarships, fee concessions, and hostel facilities you are 100% eligible for.',
            '3 எளிய படிநிலைகளில் உங்கள் கல்வி மற்றும் வருமான விவரங்களை அளித்து, பொருந்தக்கூடிய உதவித்தொகைகளை அறியலாம்.'
          )}
        </p>
      </div>

      <EligibilityWizard />
    </div>
  );
}
