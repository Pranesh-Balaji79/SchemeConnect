'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Building,
  Users,
  IndianRupee,
  Award,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { EligibilityInput, SchemeMatchResult } from '@/types/eligibility';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/useAuth';

const TN_DISTRICTS = [
  'All Districts',
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Erode',
  'Vellore',
  'Thanjavur',
  'Dindigul',
  'Kanchipuram',
  'Tiruvallur',
  'Cuddalore',
  'Viluppuram',
  'Namakkal',
  'Karur',
  'Dharmapuri',
  'Krishnagiri',
  'The Nilgiris',
  'Nagapattinam',
  'Thiruvarur',
  'Pudukkottai',
  'Sivaganga',
  'Ramanathapuram',
  'Virudhunagar',
  'Theni',
  'Thoothukudi',
  'Kanniyakumari',
  'Tirupathur',
  'Ranipet',
  'Chengalpattu',
  'Kallakurichi',
  'Tenkasi',
  'Mayiladuthurai'
];

export function EligibilityWizard({ onAskAI }: { onAskAI?: (scheme: any) => void }) {
  const { language, t } = useLanguage();
  const { studentProfile, updateStudentProfile } = useAuth();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<EligibilityInput>({
    education_level: studentProfile?.education_level || 'Undergraduate (UG)',
    district: studentProfile?.district || 'Chennai',
    income_range: studentProfile?.income_range || '1 - 2.5 Lakhs',
    community: studentProfile?.community || 'BC',
    gender: studentProfile?.gender || 'Male',
    government_school:
      studentProfile?.government_school !== undefined ? studentProfile.government_school : true,
    first_generation:
      studentProfile?.first_gen !== undefined ? studentProfile.first_gen : true,
    disability: studentProfile?.disability || false,
    institution_type: studentProfile?.institution_type || 'Government'
  });

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [results, setResults] = useState<SchemeMatchResult[] | null>(null);

  const isTa = language === 'ta';

  const handleEvaluate = async () => {
    setIsEvaluating(true);
    try {
      // update profile in context as well
      updateStudentProfile({
        education_level: formData.education_level,
        district: formData.district,
        income_range: formData.income_range,
        community: formData.community,
        gender: formData.gender,
        government_school: formData.government_school,
        first_gen: formData.first_generation,
        disability: formData.disability,
        institution_type: formData.institution_type
      });

      const res = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setResults(data.matches);
      setStep(4); // Results step
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setResults(null);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Top Header / Progress Bar */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <Award className="w-4 h-4 text-emerald-300" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">
                {t('Deterministic Eligibility Engine', 'துல்லியமான தகுதி வழிகாட்டி')}
              </h2>
              <p className="text-xs text-emerald-200/80">
                {t(
                  '100% Rule-based evaluation against Tamil Nadu Government criteria',
                  'தமிழ்நாடு அரசு விதிமுறைகளின்படி 100% துல்லியமான மதிப்பீடு'
                )}
              </p>
            </div>
          </div>

          {step <= 3 && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-200 border border-white/10">
              {t(`Step ${step} of 3`, `படிநிலை ${step} / 3`)}
            </span>
          )}
        </div>

        {/* Step Progress Line */}
        {step <= 3 && (
          <div className="w-full bg-emerald-950/60 h-1.5 rounded-full mt-4 overflow-hidden">
            <div
              className="bg-emerald-400 h-full transition-all duration-300 rounded-full"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}
      </div>

      <div className="p-6 sm:p-8">
        {/* STEP 1: Academic & Institution Details */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {t('1. Education & Institution Details', '1. கல்வி மற்றும் கல்வி நிறுவனம்')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t(
                  'Select your current pursuing course level and institution category.',
                  'நீங்கள் பயிலும் படிப்பு மற்றும் கல்வி நிறுவன வகையை தேர்ந்தெடுக்கவும்.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Education Level */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Current Education Level', 'தற்போதைய கல்வி நிலை')} *
                </label>
                <select
                  value={formData.education_level}
                  onChange={e => setFormData({ ...formData, education_level: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="School (6-10)">School (Classes 6 to 10)</option>
                  <option value="Higher Secondary (11-12)">Higher Secondary (Classes 11 & 12)</option>
                  <option value="Diploma">Diploma / Polytechnic</option>
                  <option value="Undergraduate (UG)">Undergraduate (UG / Engineering / Arts & Science / Medical)</option>
                  <option value="Postgraduate (PG)">Postgraduate (PG / M.Tech / MBA / MSc)</option>
                  <option value="Doctorate (PhD)">Doctorate (PhD / Research Scholar)</option>
                </select>
              </div>

              {/* Institution Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Institution Type', 'கல்வி நிறுவன வகை')} *
                </label>
                <select
                  value={formData.institution_type}
                  onChange={e => setFormData({ ...formData, institution_type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="Government">Government Institution (அரசு நிறுவனம்)</option>
                  <option value="Government Aided">Government Aided (அரசு உதவிபெறும் நிறுவனம்)</option>
                  <option value="Self Financing">Self-Financing / Private (சுயநிதி / தனியார்)</option>
                  <option value="Central University">Central Govt / IIT / NIT (மத்திய நிறுவனம்)</option>
                </select>
              </div>

              {/* District Scope */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Native District in Tamil Nadu', 'சொந்த மாவட்டம்')} *
                </label>
                <select
                  value={formData.district}
                  onChange={e => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  {TN_DISTRICTS.map(d => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Gender', 'பாலினம்')} *
                </label>
                <select
                  value={formData.gender}
                  onChange={e => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="Male">Male (ஆண்)</option>
                  <option value="Female">Female (பெண் - Pudhumai Penn / Pragati Eligible)</option>
                  <option value="Transgender">Transgender (மூன்றாம் பாலினம்)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition-all shadow-md"
              >
                <span>{t('Continue to Socio-Economic Details', 'அடுத்த படிநிலைக்கு செல்')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Socio-Economic & Category Information */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {t('2. Socio-Economic & Category Criteria', '2. சமூக மற்றும் வருமான விவரங்கள்')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t(
                  'These details help evaluate income ceilings and community scholarship allowances.',
                  'வருமான வரம்பு மற்றும் உதவித்தொகை தகுதிகளை சரிபார்க்க இவை உதவுகின்றன.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Community */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Community / Caste Category', 'ஜாதிப் பிரிவு')} *
                </label>
                <select
                  value={formData.community}
                  onChange={e => setFormData({ ...formData, community: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="BC">BC (Backward Classes)</option>
                  <option value="BCM">BCM (Backward Classes Muslim)</option>
                  <option value="MBC">MBC / DNC (Most Backward Classes)</option>
                  <option value="SC">SC (Scheduled Caste)</option>
                  <option value="SCA">SCA (SC Arunthathiyar)</option>
                  <option value="ST">ST (Scheduled Tribe)</option>
                  <option value="OC">OC / General (Open Competition)</option>
                </select>
              </div>

              {/* Income Range */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('Annual Family Income Range', 'ஆண்டு குடும்ப வருமானம்')} *
                </label>
                <select
                  value={formData.income_range}
                  onChange={e => setFormData({ ...formData, income_range: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                >
                  <option value="< 1 Lakh">Below ₹1,00,000 / annum</option>
                  <option value="1 - 2.5 Lakhs">₹1,00,000 to ₹2,50,000 / annum (Post-Matric limit)</option>
                  <option value="2.5 - 5 Lakhs">₹2,50,000 to ₹5,00,000 / annum</option>
                  <option value="5 - 8 Lakhs">₹5,00,000 to ₹8,00,000 / annum (AICTE Pragati limit)</option>
                  <option value="> 8 Lakhs">Above ₹8,00,000 / annum</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t('Back', 'பின்னே')}</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition-all shadow-md"
              >
                <span>{t('Continue to Special Criteria', 'அடுத்த படிநிலைக்கு செல்')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Special Eligibility Checkboxes */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {t('3. Special Priority Qualifications', '3. சிறப்பு முன்னுரிமை தகுதிகள்')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t(
                  'Check all applicable special status categories to unlock exclusive reservation and fee waivers.',
                  'கட்டண விலக்கு மற்றும் 7.5% இடஒதுக்கீட்டு திட்டங்களுக்கு பொருந்தும் தகுதிகளை தேர்வு செய்யவும்.'
                )}
              </p>
            </div>

            <div className="space-y-3">
              {/* Government School 6-12 */}
              <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.government_school === true}
                  onChange={e => setFormData({ ...formData, government_school: e.target.checked })}
                  className="w-4 h-4 mt-0.5 rounded text-emerald-800 focus:ring-emerald-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {t(
                      'Studied in TN Government School (Classes 6 to 12)',
                      'தமிழ்நாடு அரசுப் பள்ளியில் 6 முதல் 12 ஆம் வகுப்பு வரை படித்தவர்'
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {t(
                      'Unlocks Pudhumai Penn (₹1,000/mo), Tamil Pudhalvan (₹1,000/mo), and 7.5% Horizontal Quota with 100% Free College & Hostel.',
                      'புதுமைப் பெண், தமிழ் புதல்வன் மற்றும் 7.5% முன்னுரிமை இடஒதுக்கீட்டுக்கு தகுதி பெறுவீர்கள்.'
                    )}
                  </p>
                </div>
              </label>

              {/* First Generation Graduate */}
              <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.first_generation === true}
                  onChange={e => setFormData({ ...formData, first_generation: e.target.checked })}
                  className="w-4 h-4 mt-0.5 rounded text-emerald-800 focus:ring-emerald-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {t(
                      'First Generation Graduate in Family (முதல் தலைமுறை பட்டதாரி)',
                      'குடும்பத்தில் முதல் தலைமுறை பட்டதாரி'
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {t(
                      'Unlocks 100% Tuition Fee Concession for professional degree counseling admissions in TN.',
                      'தொழிற்கல்வி சேர்க்கையில் 100% கல்விக் கட்டண விலக்கு பெற தகுதி.'
                    )}
                  </p>
                </div>
              </label>

              {/* Benchmark Disability */}
              <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.disability === true}
                  onChange={e => setFormData({ ...formData, disability: e.target.checked })}
                  className="w-4 h-4 mt-0.5 rounded text-emerald-800 focus:ring-emerald-600"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {t('Person with Benchmark Disability (UDID >= 40%)', 'மாற்றுத்திறனாளி (40% அல்லது அதற்கு மேல்)')}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {t(
                      'Unlocks Special Disability Higher Education Scholarship + Reader allowance + Travel pass.',
                      'மாற்றுத்திறனாளி சிறப்பு கல்வி உதவித்தொகை மற்றும் வாசிப்பாளர் உதவித்தொகை.'
                    )}
                  </p>
                </div>
              </label>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t('Back', 'பின்னே')}</span>
              </button>

              <button
                type="button"
                onClick={handleEvaluate}
                disabled={isEvaluating}
                className="flex items-center gap-2 px-7 py-3 rounded-full text-xs font-extrabold bg-gradient-to-r from-emerald-700 to-teal-700 text-white hover:from-emerald-800 hover:to-teal-800 transition-all shadow-lg shadow-emerald-950/20 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-emerald-300 animate-spin" />
                <span>
                  {isEvaluating
                    ? t('Evaluating Criteria...', 'மதிப்பிடுகிறது...')
                    : t('Run Deterministic Evaluation', 'தகுதியை சரிபார்க்கவும்')}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Evaluated Recommendations & Transparent Match Explanations */}
        {step === 4 && results && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    {results.filter(r => r.match_score >= 70).length} {t('High Matches', 'சிறந்த தகுதிகள்')}
                  </span>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    {t('Your Personalized Scheme Matches', 'உங்களுக்கான பரிந்துரைக்கப்பட்ட திட்டங்கள்')}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t(
                    'Evaluated across all verified Tamil Nadu Government & Central schemes.',
                    'அனைத்து தமிழ்நாடு அரசு மற்றும் மத்திய திட்டங்களின் அடிப்படையில் சரிபார்க்கப்பட்டது.'
                  )}
                </p>
              </div>

              <button
                onClick={handleReset}
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('Change Answers', 'விவரங்களை மாற்று')}</span>
              </button>
            </div>

            {/* List of Evaluated Scheme Cards */}
            <div className="space-y-4">
              {results.slice(0, 6).map((match, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 transition-all hover:border-emerald-600/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                            match.match_score >= 80
                              ? 'bg-emerald-700 text-white'
                              : match.match_score >= 60
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {match.match_score}% {t('Match', 'பொருத்தம்')}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {match.scheme.category}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white pt-1">
                        {isTa && match.scheme.name_ta ? match.scheme.name_ta : match.scheme.name}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {isTa && match.scheme.short_description_ta
                          ? match.scheme.short_description_ta
                          : match.scheme.short_description}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <Link
                        href={`/schemes/${match.scheme.slug}`}
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-emerald-800 dark:hover:bg-emerald-400 transition-colors"
                      >
                        <span>{t('View Scheme', 'திட்ட விவரம்')}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>

                      {onAskAI && (
                        <button
                          onClick={() => onAskAI(match.scheme)}
                          type="button"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{t('Ask ConnectAI', 'AI-யிடம் கேள்')}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Transparent Breakdown Chips: Why You Match vs Possible Missing */}
                  <div className="mt-4 pt-3.5 border-t border-slate-200/60 dark:border-slate-700/60 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Satisfied Criteria */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
                        {t('Satisfied Criteria', 'பூர்த்தியான தகுதிகள்')}:
                      </p>
                      {match.detailed_breakdown
                        .filter(c => c.status === 'matched')
                        .map((crit, cIdx) => (
                          <div key={cIdx} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{isTa ? crit.reason_ta : crit.reason}</span>
                          </div>
                        ))}
                    </div>

                    {/* Unmatched or Missing Information */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {t('Verification Notes', 'சரிபார்ப்பு குறிப்புகள்')}:
                      </p>
                      {match.detailed_breakdown
                        .filter(c => c.status === 'unmatched' || c.status === 'missing')
                        .map((crit, cIdx) => (
                          <div
                            key={cIdx}
                            className={`flex items-start gap-1.5 text-xs ${
                              crit.status === 'unmatched'
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {crit.status === 'unmatched' ? (
                              <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            ) : (
                              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            )}
                            <span>{isTa ? crit.reason_ta : crit.reason}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
