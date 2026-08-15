'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  FileEdit,
  ArrowRight,
  ExternalLink,
  Building2,
  Calendar,
  Save
} from 'lucide-react';
import { SchemeApplication, ApplicationStatus } from '@/types/database';
import { useLanguage } from '@/hooks/useLanguage';

const APPLICATION_STAGES: ApplicationStatus[] = [
  'Interested',
  'Planning to Apply',
  'Documents Preparing',
  'Applied',
  'Under Review',
  'Approved',
  'Rejected',
  'Completed'
];

export default function ApplicationsPage() {
  const { language, t } = useLanguage();
  const [applications, setApplications] = useState<SchemeApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesText, setNotesText] = useState('');

  const fetchApps = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      if (Array.isArray(data)) {
        setApplications(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleStatusChange = async (schemeId: string, newStatus: ApplicationStatus, currentNotes?: string | null) => {
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schemeId, status: newStatus, notes: currentNotes || '' })
      });
      const updated = await res.json();
      setApplications(prev => prev.map(a => (a.scheme_id === schemeId ? { ...a, status: newStatus } : a)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveNotes = async (schemeId: string, currentStatus: ApplicationStatus) => {
    try {
      await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schemeId, status: currentStatus, notes: notesText })
      });
      setApplications(prev => prev.map(a => (a.scheme_id === schemeId ? { ...a, notes: notesText } : a)));
      setEditingNotesId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const isTa = language === 'ta';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          {t('Application Progress Tracker', 'விண்ணப்ப கண்காணிப்பு நிலை')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t(
            'Organize your scholarship submissions, manage certificates, and track government review stages.',
            'உங்களின் விண்ணப்ப முன்னேற்றத்தை கண்காணித்து, சான்றிதழ் தயாரிப்பு நிலைகளை பதிவு செய்யவும்.'
          )}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="h-36 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t('No tracked applications yet', 'கண்காணிக்கப்படும் விண்ணப்பங்கள் எதுவும் இல்லை')}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            {t(
              'Add schemes to your tracker from the scheme details page or ask ConnectAI to track them for you.',
              'திட்ட விவரப் பக்கத்திலிருந்து அல்லது ConnectAI மூலமாக கண்காணிப்பில் சேர்க்கலாம்.'
            )}
          </p>
          <Link
            href="/explore"
            className="inline-block mt-4 px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors shadow-sm"
          >
            {t('Find Schemes to Apply', 'திட்டங்களை காண்க')}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map(app => {
            const scheme = app.scheme;
            const schemeName = scheme ? (isTa && scheme.name_ta ? scheme.name_ta : scheme.name) : 'Scheme';

            return (
              <div
                key={app.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                        {app.status}
                      </span>
                      {scheme?.application_end && (
                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Deadline: {scheme.application_end}
                        </span>
                      )}
                    </div>

                    {scheme && (
                      <Link
                        href={`/schemes/${scheme.slug}`}
                        className="font-extrabold text-base text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 block transition-colors"
                      >
                        {schemeName}
                      </Link>
                    )}

                    {scheme && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {scheme.department}
                      </p>
                    )}
                  </div>

                  {/* Stage Dropdown Selector */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-slate-500">
                      {t('Status', 'நிலை')}:
                    </span>
                    <select
                      value={app.status}
                      onChange={e =>
                        handleStatusChange(app.scheme_id, e.target.value as ApplicationStatus, app.notes)
                      }
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-emerald-800 dark:text-emerald-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    >
                      {APPLICATION_STAGES.map(stage => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes Section */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <FileEdit className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t('Personal Notes & Checklist', 'குறிப்புகள் & ஆவண நிலை')}:</span>
                    </span>
                    {editingNotesId !== app.id && (
                      <button
                        onClick={() => {
                          setEditingNotesId(app.id);
                          setNotesText(app.notes || '');
                        }}
                        className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        {app.notes ? t('Edit Note', 'திருத்து') : t('+ Add Note', '+ குறிப்பு சேர்')}
                      </button>
                    )}
                  </div>

                  {editingNotesId === app.id ? (
                    <div className="space-y-2">
                      <textarea
                        value={notesText}
                        onChange={e => setNotesText(e.target.value)}
                        placeholder="e.g., Bonafide certificate obtained, awaiting income certificate from Tahsildar..."
                        className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        rows={2}
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-3 py-1 rounded-lg text-[11px] text-slate-500 hover:bg-slate-200"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(app.scheme_id, app.status)}
                          className="px-3 py-1 rounded-lg text-[11px] font-bold bg-emerald-800 text-white flex items-center gap-1"
                        >
                          <Save className="w-3 h-3" />
                          Save Note
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-600 dark:text-slate-300 italic">
                      {app.notes || t('No custom notes added yet.', 'குறிப்புகள் எதுவும் சேர்க்கப்படவில்லை.')}
                    </p>
                  )}
                </div>

                {/* Footer action link to official portal */}
                {scheme?.application_url && (
                  <div className="flex justify-end">
                    <a
                      href={scheme.application_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <span>{t('Go to Official Application Portal', 'அதிகாரப்பூர்வ தளத்திற்கு செல்')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
