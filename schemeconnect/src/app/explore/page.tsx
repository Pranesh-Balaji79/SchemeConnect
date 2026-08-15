'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Award,
  ChevronDown
} from 'lucide-react';
import { Scheme } from '@/types/database';
import { SchemeGrid } from '@/components/schemes/SchemeGrid';
import { useLanguage } from '@/hooks/useLanguage';

function ExploreContent() {
  const searchParams = useSearchParams();
  const { language, t } = useLanguage();

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [educationLevel, setEducationLevel] = useState('All');
  const [gender, setGender] = useState('All');
  const [community, setCommunity] = useState('All');
  const [status, setStatus] = useState('All');
  const [govtSchoolOnly, setGovtSchoolOnly] = useState(false);
  const [firstGenOnly, setFirstGenOnly] = useState(false);
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'deadline' | 'popular' | 'amount'>('relevance');

  const fetchSchemes = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set('q', searchQuery.trim());
      if (category !== 'All') params.set('category', category);
      if (educationLevel !== 'All') params.set('education_level', educationLevel);
      if (gender !== 'All') params.set('gender', gender);
      if (community !== 'All') params.set('community', community);
      if (status !== 'All') params.set('status', status);
      if (govtSchoolOnly) params.set('govt_school', 'true');
      if (firstGenOnly) params.set('first_gen', 'true');
      if (disabilityOnly) params.set('disability', 'true');
      if (sortBy) params.set('sortBy', sortBy);

      const res = await fetch(`/api/schemes?${params.toString()}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setSchemes(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [
    category,
    educationLevel,
    gender,
    community,
    status,
    govtSchoolOnly,
    firstGenOnly,
    disabilityOnly,
    sortBy
  ]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchSchemes();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategory('All');
    setEducationLevel('All');
    setGender('All');
    setCommunity('All');
    setStatus('All');
    setGovtSchoolOnly(false);
    setFirstGenOnly(false);
    setDisabilityOnly(false);
    setSortBy('relevance');
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Page Title & Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('Scheme Discovery & Catalog', 'அரசு திட்டங்கள் கண்டறிதல்')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t(
              'Filter verified Tamil Nadu government and centrally sponsored student welfare schemes.',
              'சரிபார்க்கப்பட்ட தமிழ்நாடு மற்றும் மத்திய அரசு உதவித்தொகை திட்டங்கள்.'
            )}
          </p>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-md w-full">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t('Search by scheme name, benefits...', 'திட்டத்தின் பெயர் கொண்டு தேடவும்...')}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-xs"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-sm transition-all shrink-0"
          >
            {t('Search', 'தேடு')}
          </button>
        </form>
      </div>

      {/* Main Layout: Filters Sidebar + Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Filters Panel */}
        <div className="hidden lg:block bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-5 sticky top-20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900 dark:text-white">
              <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
              <span>{t('Filter Schemes', 'வடிகட்டிகள்')}</span>
            </div>
            <button
              onClick={handleResetFilters}
              type="button"
              className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('Reset', 'மீட்டமை')}</span>
            </button>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {t('Category', 'பிரிவு')}
            </label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Categories (அனைத்தும்)</option>
              <option value="Scholarships">Scholarships (கல்வி உதவித்தொகை)</option>
              <option value="Higher Education">Higher Education (உயர்கல்வி)</option>
              <option value="Government School Students">Government School Students (அரசுப் பள்ளி)</option>
              <option value="First-Generation">First-Generation (முதல் தலைமுறை)</option>
              <option value="School Students">School Students (பள்ளி மாணவர்கள்)</option>
              <option value="Disability Support">Disability Support (மாற்றுத்திறனாளி)</option>
              <option value="Hostel Support">Hostel Support (விடுதி உதவி)</option>
            </select>
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {t('Education Level', 'கல்வி நிலை')}
            </label>
            <select
              value={educationLevel}
              onChange={e => setEducationLevel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Levels (அனைத்தும்)</option>
              <option value="School">School (6-10 / 11-12)</option>
              <option value="Diploma">Diploma / Polytechnic</option>
              <option value="Undergraduate">Undergraduate (UG / College)</option>
              <option value="Postgraduate">Postgraduate (PG)</option>
              <option value="Doctorate">Doctorate (PhD)</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {t('Gender', 'பாலினம்')}
            </label>
            <select
              value={gender}
              onChange={e => setGender(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Genders</option>
              <option value="Female">Female Only (பெண்கள் மட்டும்)</option>
              <option value="Male">Male Only (ஆண்கள் மட்டும்)</option>
            </select>
          </div>

          {/* Community */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {t('Community', 'சமூகம்')}
            </label>
            <select
              value={community}
              onChange={e => setCommunity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Communities</option>
              <option value="BC">BC / BCM</option>
              <option value="MBC">MBC / DNC</option>
              <option value="SC">SC / SCA</option>
              <option value="ST">ST</option>
            </select>
          </div>

          {/* Special Toggle Checkboxes */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={govtSchoolOnly}
                onChange={e => setGovtSchoolOnly(e.target.checked)}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('Govt School Only (6-12)', 'அரசுப் பள்ளி மட்டும்')}</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={firstGenOnly}
                onChange={e => setFirstGenOnly(e.target.checked)}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('First Generation Graduate', 'முதல் தலைமுறை பட்டதாரி')}</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={disabilityOnly}
                onChange={e => setDisabilityOnly(e.target.checked)}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('Disability Support (UDID)', 'மாற்றுத்திறனாளி உதவி')}</span>
            </label>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Top Sort & Count Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xs text-slate-900 dark:text-white">
                {schemes.length} {t('Schemes Found', 'திட்டங்கள் கண்டறியப்பட்டன')}
              </span>
              {(category !== 'All' || govtSchoolOnly || firstGenOnly) && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  Filtered
                </span>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {t('Sort by', 'வரிசைப்படுத்து')}:
              </span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="relevance">{t('Relevance', 'பொருத்தம்')}</option>
                <option value="deadline">{t('Deadline (Closing Soon)', 'கடைசி தேதி')}</option>
                <option value="popular">{t('Most Popular', 'பிரபலமானது')}</option>
                <option value="amount">{t('Highest Benefit Amount', 'அதிக உதவித்தொகை')}</option>
              </select>
            </div>
          </div>

          {/* Scheme Cards Grid */}
          <SchemeGrid schemes={schemes} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-400">Loading scheme catalog...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
