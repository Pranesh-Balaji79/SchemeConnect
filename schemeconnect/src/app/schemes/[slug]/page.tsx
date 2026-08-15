'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Bookmark,
  Calendar,
  Building2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Award,
  FileText,
  ListOrdered,
  HelpCircle,
  ArrowLeft,
  Share2
} from 'lucide-react';
import { Scheme } from '@/types/database';
import { useLanguage } from '@/hooks/useLanguage';
import { ConnectAIModal } from '@/components/connectai/ConnectAIModal';
import { SchemeCard } from '@/components/schemes/SchemeCard';

export default function SchemeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { language, t } = useLanguage();
  const slug = params?.slug as string;

  const [scheme, setScheme] = useState<Scheme | null>(null);
  const [relatedSchemes, setRelatedSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  useEffect(() => {
    if (slug) {
      fetch(`/api/schemes?slug=${slug}`)
        .then(res => res.json())
        .then(data => {
          if (data && !data.error) {
            setScheme(data);

            // Fetch related schemes in same category
            fetch(`/api/schemes?category=${encodeURIComponent(data.category)}`)
              .then(r => r.json())
              .then(list => {
                if (Array.isArray(list)) {
                  setRelatedSchemes(list.filter(s => s.id !== data.id).slice(0, 3));
                }
              });
          }
        })
        .catch(err => console.error(err))
        .finally(() => setIsLoading(false));
    }
  }, [slug]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse p-4">
        <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-28" />
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-2xl w-3/4" />
        <div className="h-40 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {t('Scheme Not Found', 'திட்டம் கிடைக்கவில்லை')}
        </h2>
        <p className="text-xs text-slate-500 mt-2">
          {t('The scheme you are looking for does not exist or has been removed.', 'நீங்கள் தேடும் திட்டம் கிடைக்கவில்லை.')}
        </p>
        <Link
          href="/explore"
          className="inline-block mt-4 px-5 py-2 rounded-full text-xs font-bold bg-emerald-800 text-white"
        >
          {t('Back to Explore', 'திட்டங்கள் பக்கத்திற்கு திரும்பு')}
        </Link>
      </div>
    );
  }

  const isTa = language === 'ta';
  const name = isTa && scheme.name_ta ? scheme.name_ta : scheme.name;
  const desc = isTa && scheme.description_ta ? scheme.description_ta : scheme.description;
  const dept = isTa && scheme.department_ta ? scheme.department_ta : scheme.department;
  const benefits = isTa && scheme.benefits_ta ? scheme.benefits_ta : scheme.benefits;
  const docs = isTa && scheme.documents_ta ? scheme.documents_ta : scheme.documents;
  const steps = isTa && scheme.how_to_apply_ta ? scheme.how_to_apply_ta : scheme.how_to_apply || [];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in pb-12">
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('Back to Schemes Catalog', 'திட்டங்கள் பட்டியலுக்கு திரும்பு')}</span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Ask ConnectAI with Scheme Context Button */}
          <button
            onClick={() => setIsAiModalOpen(true)}
            type="button"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-800 to-teal-800 text-white hover:from-emerald-900 hover:to-teal-900 transition-all shadow-md active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-spin" />
            <span>{t('Ask ConnectAI about this Scheme', 'இந்த திட்டத்தை பற்றி AI-யிடம் கேள்')}</span>
          </button>
        </div>
      </div>

      {/* Main Header Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {scheme.category}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            {scheme.status}
          </span>
          {scheme.verification_status === 'verified' && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified Government Source
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
          {name}
        </h1>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Building2 className="w-4 h-4 text-slate-400" />
          <span>{dept}</span>
        </div>

        {/* Benefits Highlight Box */}
        <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-900/60">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-300 mb-1">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>{t('Financial Benefit / Grant', 'நிதி உதவி / பயன்கள்')}:</span>
          </div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {benefits}
          </p>
        </div>

        {/* Action Button Strip */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {scheme.application_url && (
            <a
              href={scheme.application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-extrabold bg-emerald-800 hover:bg-emerald-900 text-white transition-all shadow-md active:scale-95"
            >
              <span>{t('Apply on Official Website', 'அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்க')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          <Link
            href="/eligibility"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{t('Check My Eligibility', 'என் தகுதியை சோதி')}</span>
          </Link>
        </div>
      </div>

      {/* Structured Details Sections */}
      <div className="space-y-6">
        {/* 1. Overview */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-700" />
            <span>{t('Overview & Objective', 'திட்டத்தின் நோக்கம்')}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {desc}
          </p>
        </section>

        {/* 2. Eligibility Criteria */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            <span>{t('Eligibility Guidelines', 'தகுதி வரம்புகள்')}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">
                {t('Eligible Education Levels', 'பொருந்தும் கல்வி நிலைகள்')}:
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {scheme.education_level.join(', ')}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">
                {t('Eligible Communities', 'பொருந்தும் ஜாதிப் பிரிவுகள்')}:
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {scheme.community.join(', ')}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">
                {t('Annual Income Ceiling', 'வருமான உச்சவரம்பு')}:
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {scheme.income_limit
                  ? `Below ₹${scheme.income_limit.toLocaleString('en-IN')} / year`
                  : t('No Family Income Limit', 'வருமான வரம்பு இல்லை')}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">
                {t('Gender Scope', 'பாலின வரம்பு')}:
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {scheme.gender === 'All' ? 'All Genders (ஆண் / பெண் / மூன்றாம் பாலினம்)' : scheme.gender}
              </span>
            </div>
          </div>

          {scheme.academic_requirement && (
            <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-300">
              <strong>{t('Academic Criteria', 'கல்வித் தகுதி')}: </strong>
              {isTa && scheme.academic_requirement_ta ? scheme.academic_requirement_ta : scheme.academic_requirement}
            </div>
          )}
        </section>

        {/* 3. Required Documents */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-700" />
            <span>{t('Required Documents & Certificates', 'தேவையான சான்றிதழ்கள்')}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {docs.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center text-[10px] font-bold shrink-0">
                  {idx + 1}
                </div>
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. How to Apply */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-emerald-700" />
            <span>{t('Step-by-Step Application Procedure', 'விண்ணப்பிக்கும் வழிமுறைகள்')}</span>
          </h2>
          <div className="space-y-3">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
              >
                <span className="w-6 h-6 rounded-xl bg-emerald-800 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="leading-relaxed font-medium mt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Official Verification Source & Gazette Link */}
        <section className="bg-gradient-to-r from-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-emerald-300">
              {t('Official Source Verification', 'அதிகாரப்பூர்வ சரிபார்ப்பு ஆதாரம்')}
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            <strong>{t('Department / Authority', 'துறை')}: </strong> {scheme.official_source}
          </p>
          <p className="text-xs text-slate-300">
            <strong>{t('Last Verified', 'கடைசியாக சரிபார்க்கப்பட்டது')}: </strong>{' '}
            {new Date(scheme.last_verified).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </p>
          <div className="pt-2">
            <a
              href={scheme.official_website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white text-slate-900 hover:bg-emerald-100 transition-colors"
            >
              <span>{t('Visit Official Government Portal', 'அரசு இணையதளத்திற்கு செல்லவும்')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Related Schemes Carousel / Grid */}
        {relatedSchemes.length > 0 && (
          <section className="space-y-4 pt-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t('Related Government Schemes', 'தொடர்புடைய பிற திட்டங்கள்')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedSchemes.map(r => (
                <SchemeCard key={r.id} scheme={r} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ConnectAI Modal when clicked with Scheme Context */}
      <ConnectAIModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        currentSchemeContext={scheme}
      />
    </div>
  );
}
