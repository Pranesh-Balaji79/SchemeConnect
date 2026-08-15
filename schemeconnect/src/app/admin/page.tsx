'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Plus,
  Edit3,
  Trash2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Award,
  Sparkles,
  Users,
  Eye,
  Bookmark,
  ExternalLink
} from 'lucide-react';
import { Scheme } from '@/types/database';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';

export default function AdminDashboardPage() {
  const { user, isAdmin } = useAuth();
  const { language, t } = useLanguage();

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Scheme Form State
  const [newSchemeName, setNewSchemeName] = useState('');
  const [newSchemeNameTa, setNewSchemeNameTa] = useState('');
  const [newCategory, setNewCategory] = useState('Scholarships');
  const [newDepartment, setNewDepartment] = useState('Higher Education Department, Government of Tamil Nadu');
  const [newBenefit, setNewBenefit] = useState('₹10,000 / Year Educational Grant');
  const [newDesc, setNewDesc] = useState('');
  const [newOfficialUrl, setNewOfficialUrl] = useState('https://tn.gov.in');
  const [newDeadline, setNewDeadline] = useState('2026-10-31');

  const fetchAdminSchemes = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/schemes');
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
    fetchAdminSchemes();
  }, []);

  const handleCreateScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchemeName.trim()) return;

    try {
      const res = await fetch('/api/schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSchemeName,
          name_ta: newSchemeNameTa,
          slug: newSchemeName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          category: newCategory,
          department: newDepartment,
          benefits: newBenefit,
          description: newDesc,
          short_description: newDesc.slice(0, 120),
          application_url: newOfficialUrl,
          official_website: newOfficialUrl,
          application_end: newDeadline,
          status: 'Active',
          verification_status: 'verified'
        })
      });

      if (res.ok) {
        setShowCreateModal(false);
        setNewSchemeName('');
        setNewSchemeNameTa('');
        setNewDesc('');
        fetchAdminSchemes();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAdmin) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto mb-3">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {t('Admin Access Required', 'நிர்வாக அணுகல் தேவை')}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {t(
            'You must be signed in with an authorized admin account to manage schemes.',
            'திட்டங்களை நிர்வகிக்க நிர்வாகி கணக்குடன் உள்நுழையவும்.'
          )}
        </p>
        <Link
          href="/login"
          className="inline-block mt-4 px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-800 text-white"
        >
          {t('Sign In', 'உள்நுழைய')}
        </Link>
      </div>
    );
  }

  const activeCount = schemes.filter(s => s.status === 'Active').length;
  const expiringSoonCount = schemes.filter(s => s.status === 'Expiring Soon').length;
  const totalViews = schemes.reduce((acc, s) => acc + (s.view_count || 0), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
              Admin Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {t('SchemeConnect Government Administration', 'அரசு திட்ட நிர்வாக பலகை')}
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {t(
              'Publish new schemes, verify gazette notifications, manage deadlines, and inspect AI assistant grounding.',
              'புதிய திட்டங்களை வெளியிடவும், காலக்கெடுவை நிர்ணயிக்கவும்.'
            )}
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          type="button"
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition-all self-start sm:self-auto active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{t('+ Publish New Scheme', '+ புதிய திட்டம் சேர்')}</span>
        </button>
      </div>

      {/* Analytics KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Schemes</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{schemes.length}</div>
          <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
            100% Verified Gazette
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Active Portals</span>
          <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">{activeCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Accepting Applications</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Expiring Soon</span>
          <div className="text-2xl font-black text-amber-600">{expiringSoonCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Deadline &lt; 30 days</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Student Discoveries</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{totalViews.toLocaleString()}</div>
          <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
            Via ConnectAI & Search
          </span>
        </div>
      </div>

      {/* Scheme Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
          {t('Master Scheme Catalog & Verification Status', 'அரசு திட்டங்கள் பட்டியல்')}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-3">Scheme Name</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Deadline</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Verification</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {schemes.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white max-w-xs truncate">
                    {s.name}
                  </td>
                  <td className="py-3 px-3">{s.category}</td>
                  <td className="py-3 px-3 font-medium">{s.application_end || 'Year-round'}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {s.verification_status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      href={`/schemes/${s.slug}`}
                      className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Publish Scheme Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              {t('Publish New Verified Scheme', 'புதிய அரசு திட்டத்தை வெளியிடவும்')}
            </h3>

            <form onSubmit={handleCreateScheme} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Scheme Name (English) *</label>
                <input
                  type="text"
                  required
                  value={newSchemeName}
                  onChange={e => setNewSchemeName(e.target.value)}
                  placeholder="e.g. Dr. Radhakrishnan Memorial Higher Education Assistance"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Scheme Name (Tamil)</label>
                <input
                  type="text"
                  value={newSchemeNameTa}
                  onChange={e => setNewSchemeNameTa(e.target.value)}
                  placeholder="திட்டத்தின் பெயர் (தமிழில்)"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                  >
                    <option value="Scholarships">Scholarships</option>
                    <option value="Higher Education">Higher Education</option>
                    <option value="Government School Students">Government School Students</option>
                    <option value="First-Generation">First-Generation</option>
                    <option value="Disability Support">Disability Support</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">Application Deadline</label>
                  <input
                    type="date"
                    value={newDeadline}
                    onChange={e => setNewDeadline(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Key Financial Benefit</label>
                <input
                  type="text"
                  value={newBenefit}
                  onChange={e => setNewBenefit(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Official Portal URL</label>
                <input
                  type="url"
                  value={newOfficialUrl}
                  onChange={e => setNewOfficialUrl(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Scheme Overview & Description</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="Details on eligibility and objective..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-800 text-white font-bold"
                >
                  Publish Scheme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
