'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  User,
  GraduationCap,
  Building,
  Save,
  CheckCircle2,
  ShieldCheck,
  Bookmark,
  Clock,
  Languages,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { StudentProfile } from '@/types/database';

export default function ProfilePage() {
  const { user, studentProfile, updateStudentProfile, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const [formData, setFormData] = useState<Partial<StudentProfile>>({
    name: studentProfile?.name || 'Pranesh Balaji',
    education_level: studentProfile?.education_level || 'Undergraduate (UG)',
    district: studentProfile?.district || 'Chennai',
    income_range: studentProfile?.income_range || '1 - 2.5 Lakhs',
    community: studentProfile?.community || 'BC',
    gender: studentProfile?.gender || 'Male',
    government_school: studentProfile?.government_school ?? true,
    first_gen: studentProfile?.first_gen ?? true,
    disability: studentProfile?.disability ?? false,
    institution_type: studentProfile?.institution_type || 'Government'
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (studentProfile) {
      setFormData(studentProfile);
    }
  }, [studentProfile]);

  const calculateCompletion = () => {
    let filled = 0;
    const fields = [
      formData.name,
      formData.education_level,
      formData.district,
      formData.income_range,
      formData.community,
      formData.gender,
      formData.institution_type
    ];
    fields.forEach(f => {
      if (f) filled += 1;
    });
    if (formData.government_school !== undefined) filled += 1;
    if (formData.first_gen !== undefined) filled += 1;
    return Math.round((filled / 9) * 100);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const completionScore = calculateCompletion();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('Student Profile & Preferences', 'மாணவர் சுயவிவரம்')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t(
              'Your profile data is strictly used to evaluate verified Tamil Nadu scheme eligibility.',
              'உங்கள் தகுதியை துல்லியமாக மதிப்பிட இந்த விவரங்கள் பயன்படுகின்றன.'
            )}
          </p>
        </div>

        {user?.role === 'admin' && (
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shadow-xs self-start sm:self-auto"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{t('Admin Dashboard', 'நிர்வாக பலகை')}</span>
          </Link>
        )}
      </div>

      {/* Profile Completion Meter Card */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 shadow-md border border-emerald-700/40">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              {t('Eligibility Accuracy', 'தகுதி துல்லியம்')}
            </span>
            <h3 className="text-lg font-black">
              {t('Profile Completion', 'சுயவிவர நிறைவு')}: {completionScore}%
            </h3>
            <p className="text-xs text-emerald-100/80">
              {completionScore === 100
                ? t(
                    'All essential criteria filled! ConnectAI can provide 100% accurate recommendations.',
                    'அனைத்து விவரங்களும் நிரப்பப்பட்டுள்ளன! ConnectAI மிகத் துல்லியமாக பரிந்துரைக்கும்.'
                  )
                : t(
                    'Complete missing fields to unlock exact scholarship matches.',
                    'துல்லியமான உதவித்தொகைகளை அறிய விடுபட்ட விவரங்களை நிரப்பவும்.'
                  )}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-950/60 border border-emerald-400/40 flex items-center justify-center text-lg font-black text-emerald-300 shrink-0">
            {completionScore}%
          </div>
        </div>

        <div className="w-full bg-emerald-950/60 h-2 rounded-full mt-4 overflow-hidden">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${completionScore}%` }}
          />
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Academic & Personal */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-700" />
            <span>{t('Personal & Contact Info', 'தனிப்பட்ட விவரங்கள்')}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Full Name', 'முழு பெயர்')}
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Email Address', 'மின்னஞ்சல்')}
              </label>
              <input
                type="email"
                disabled
                value={user?.email || 'student@schemeconnect.tn.gov.in'}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Gender', 'பாலினம்')}
              </label>
              <select
                value={formData.gender}
                onChange={e => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Transgender">Transgender</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('District', 'மாவட்டம்')}
              </label>
              <input
                type="text"
                value={formData.district || ''}
                onChange={e => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* 2. Educational Details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-700" />
            <span>{t('Educational Qualifications', 'கல்வித் தகுதிகள்')}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Education Level', 'கல்வி நிலை')}
              </label>
              <select
                value={formData.education_level}
                onChange={e => setFormData({ ...formData, education_level: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="School (6-10)">School (Classes 6-10)</option>
                <option value="Higher Secondary (11-12)">Higher Secondary (11-12)</option>
                <option value="Diploma">Diploma / Polytechnic</option>
                <option value="Undergraduate (UG)">Undergraduate (UG / College)</option>
                <option value="Postgraduate (PG)">Postgraduate (PG)</option>
                <option value="Doctorate (PhD)">Doctorate (PhD)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Institution Category', 'நிறுவன வகை')}
              </label>
              <select
                value={formData.institution_type}
                onChange={e => setFormData({ ...formData, institution_type: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Government">Government (அரசு)</option>
                <option value="Government Aided">Government Aided (உதவிபெறும்)</option>
                <option value="Self Financing">Self Financing / Private (தனியார்)</option>
                <option value="Central University">Central / IIT / NIT</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3. Socio-Economic Criteria */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-4 h-4 text-emerald-700" />
            <span>{t('Socio-Economic & Special Reservation Criteria', 'சமூக மற்றும் சிறப்பு தகுதிகள்')}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Community', 'ஜாதிப் பிரிவு')}
              </label>
              <select
                value={formData.community}
                onChange={e => setFormData({ ...formData, community: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="BC">BC (Backward Classes)</option>
                <option value="BCM">BCM (Backward Classes Muslim)</option>
                <option value="MBC">MBC / DNC</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="SCA">SCA (SC Arunthathiyar)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="OC">OC / General</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('Family Income Range', 'குடும்ப வருமானம்')}
              </label>
              <select
                value={formData.income_range}
                onChange={e => setFormData({ ...formData, income_range: e.target.value })}
                className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="< 1 Lakh">Below ₹1,00,000</option>
                <option value="1 - 2.5 Lakhs">₹1,00,000 - ₹2,50,000</option>
                <option value="2.5 - 5 Lakhs">₹2,50,000 - ₹5,00,000</option>
                <option value="5 - 8 Lakhs">₹5,00,000 - ₹8,00,000</option>
                <option value="> 8 Lakhs">Above ₹8,00,000</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.government_school === true}
                onChange={e => setFormData({ ...formData, government_school: e.target.checked })}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('Studied in TN Govt School (6th to 12th Std)', 'அரசுப் பள்ளியில் 6-12 படித்தவர்')}</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.first_gen === true}
                onChange={e => setFormData({ ...formData, first_gen: e.target.checked })}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('First Generation Graduate in Family', 'முதல் தலைமுறை பட்டதாரி')}</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.disability === true}
                onChange={e => setFormData({ ...formData, disability: e.target.checked })}
                className="rounded text-emerald-800 focus:ring-emerald-600"
              />
              <span>{t('Person with Benchmark Disability (>= 40%)', 'மாற்றுத்திறனாளி')}</span>
            </label>
          </div>
        </div>

        {/* Save CTA */}
        <div className="flex items-center justify-between pt-2">
          {savedSuccess ? (
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {t('Profile details updated successfully!', 'சுயவிவரம் சேமிக்கப்பட்டது!')}
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-extrabold bg-emerald-800 hover:bg-emerald-900 text-white transition-all shadow-md active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>{t('Save Profile Changes', 'விவரங்களை சேமி')}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
