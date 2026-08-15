'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Search,
  ArrowRight,
  GraduationCap,
  Award,
  ShieldCheck,
  CheckCircle2,
  Users,
  Building2,
  BookOpen,
  HeartHandshake,
  Clock,
  ChevronRight,
  Compass
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/useAuth';
import { SchemeCard } from '@/components/schemes/SchemeCard';
import { Scheme } from '@/types/database';

export default function HomePage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const { user, studentProfile } = useAuth();

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/schemes')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setSchemes(data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    {
      id: 'Scholarships',
      name: t('Scholarships', 'கல்வி உதவித்தொகை'),
      count: '6 Schemes',
      icon: Award,
      color: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'Higher Education',
      name: t('Higher Education', 'உயர்கல்வி'),
      count: '8 Schemes',
      icon: GraduationCap,
      color: 'from-teal-600 to-cyan-700'
    },
    {
      id: 'Government School Students',
      name: t('Govt School Students', 'அரசுப் பள்ளி மாணவர்கள்'),
      count: '4 Schemes',
      icon: Building2,
      color: 'from-emerald-700 to-green-800'
    },
    {
      id: 'First-Generation',
      name: t('First-Generation', 'முதல் தலைமுறை'),
      count: '2 Schemes',
      icon: Users,
      color: 'from-green-600 to-emerald-700'
    },
    {
      id: 'Disability Support',
      name: t('Disability Support', 'மாற்றுத்திறனாளி உதவி'),
      count: '3 Schemes',
      icon: HeartHandshake,
      color: 'from-blue-600 to-teal-700'
    },
    {
      id: 'Hostel Support',
      name: t('Hostel Support', 'இலவச விடுதி'),
      count: '2 Schemes',
      icon: BookOpen,
      color: 'from-slate-700 to-slate-900'
    }
  ];

  const featuredSchemes = schemes.slice(0, 6);

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 text-white p-6 sm:p-12 shadow-2xl border border-emerald-800/40">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Tagline / User greeting */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>
              {user
                ? `${t('Vanakkam', 'வணக்கம்')}, ${user.display_name || 'Student'}!`
                : t('Verified Tamil Nadu Student Welfare Portal', 'அங்கீகரிக்கப்பட்ட தமிழ்நாடு மாணவ நலத் தளம்')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {t('Find Government Schemes Made for You', 'உங்களுக்கான அரசு நலத் திட்டங்களை கண்டறியுங்கள்')}
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 mt-4 leading-relaxed max-w-2xl font-normal">
            {t(
              'Explore Tamil Nadu student scholarships, financial assistance, higher education fee waivers, and welfare schemes — all in one trusted platform.',
              'தமிழ்நாடு பள்ளி மற்றும் கல்லூரி மாணவர்களுக்கான கல்வி உதவித்தொகை, கட்டணச் சலுகைகள், அரசு நலத்திட்டங்களை ஒரே இடத்தில் கண்டறியுங்கள்.'
            )}
          </p>

          {/* Quick Search Form */}
          <form onSubmit={handleSearch} className="mt-7 flex flex-col sm:flex-row gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Search Pudhumai Penn, 7.5% Quota, Post-Matric...',
                  'புதுமைப் பெண், 7.5% இடஒதுக்கீடு, போஸ்ட் மெட்ரிக்...'
                )}
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-white/95 text-slate-900 rounded-2xl sm:rounded-full placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl sm:rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 shrink-0 flex items-center justify-center gap-1.5"
            >
              <span>{t('Search', 'தேடு')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <Link
              href="/explore"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-white text-emerald-950 hover:bg-emerald-50 transition-colors shadow-md flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              <span>{t('Explore All Schemes', 'திட்டங்களை காண்க')}</span>
            </Link>

            <Link
              href="/eligibility"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-emerald-800/80 hover:bg-emerald-800 text-white border border-emerald-700/60 transition-colors flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{t('Check My Eligibility', 'என் தகுதியை சோதி')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {t('Explore by Category', 'பிரிவுகள் வாரியாக காண்க')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t(
                'Browse curated Tamil Nadu schemes tailored to your specific background.',
                'உங்கள் கல்வி மற்றும் சமூகப் பின்னணிக்கு ஏற்ற திட்டங்களைத் தேர்வு செய்யவும்.'
              )}
            </p>
          </div>
          <Link
            href="/explore"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('View All', 'அனைத்தும்')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                href={`/explore?category=${encodeURIComponent(cat.id)}`}
                className="group p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div
                  className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${cat.color} text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium">{cat.count}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Schemes Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                {t('Verified Catalog', 'அங்கீகரிக்கப்பட்டது')}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {t('Featured Tamil Nadu Schemes', 'முக்கிய தமிழ்நாடு அரசுத் திட்டங்கள்')}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t(
                'Top scholarships and welfare opportunities with active applications.',
                'தற்போது விண்ணப்பங்கள் வரவேற்கப்படும் முதன்மை கல்வித் திட்டங்கள்.'
              )}
            </p>
          </div>
          <Link
            href="/explore"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
          >
            <span>{t('See 15+ Schemes', '15+ திட்டங்களை காண்க')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 animate-pulse h-64"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredSchemes.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </section>

      {/* Meet ConnectAI Feature Banner */}
      <section className="relative rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white p-6 sm:p-10 overflow-hidden shadow-xl border border-emerald-700/40">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ConnectAI Assistant</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              {t(
                'Confused about which scheme fits you? Ask ConnectAI.',
                'எந்த திட்டம் உங்களுக்கு பொருந்தும் என்று தெரியவில்லையா? ConnectAI-யிடம் கேளுங்கள்.'
              )}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {t(
                'Available in English & Tamil (தமிழ்). Speaks, listens, checks eligibility against the official database, and helps you apply with confidence.',
                'ஆங்கிலம் மற்றும் தமிழில் செயல்படும். குரல் வழியே கேட்டு, உங்கள் தகுதியை உடனடியாக சரிபார்க்கலாம்.'
              )}
            </p>
          </div>

          <Link
            href="/connectai"
            className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold bg-white text-emerald-950 hover:bg-emerald-50 transition-all shadow-lg active:scale-95 flex items-center gap-2 shrink-0"
          >
            <Sparkles className="w-4 h-4 text-emerald-700 animate-spin" />
            <span>{t('Open ConnectAI Assistant', 'ConnectAI-யை திறக்கவும்')}</span>
          </Link>
        </div>
      </section>

      {/* Why SchemeConnect? Value Pillars */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {t('Why Choose SchemeConnect?', 'SchemeConnect ஏன் சிறந்தது?')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t(
              'Designed specifically for Tamil Nadu students with zero guesswork and zero hallucinations.',
              'தமிழ்நாடு மாணவர்களுக்காக பிரத்யேகமாக உருவாக்கப்பட்ட நம்பகமான வழிகாட்டி.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {t('100% Verified Government Data', '100% சரிபார்க்கப்பட்ட அரசு விவரங்கள்')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                'Directly sourced from Tamil Nadu Government gazettes, DoTE, ADW, and National Scholarship Portals.',
                'அரசாணைகள் மற்றும் அதிகாரப்பூர்வ இணையதளங்களிலிருந்து நேரடியாக சரிபார்க்கப்பட்ட தகவல்கள்.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {t('Deterministic Eligibility Engine', 'துல்லியமான தகுதி மதிப்பீடு')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                'Transparent rule-based scoring showing exactly which criteria you satisfy and what certificates are needed.',
                'நீங்கள் தகுதியானவரா என்பதை சதவீத மதிப்பீடு மற்றும் சான்றிதழ் விவரங்களுடன் துல்லியமாக அறியலாம்.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {t('Real-Time Application Tracker', 'விண்ணப்ப கண்காணிப்பு')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                'Never miss a deadline. Track schemes from Interested through Document Preparation to Approved status.',
                'கடைசி தேதியை தவறவிடாதீர்கள். விண்ணப்ப நிலையை எளிதாக கண்காணித்து குறிப்புகளைச் சேமிக்கலாம்.'
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
