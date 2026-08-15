'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, Calendar, Sparkles, ChevronRight } from 'lucide-react';
import { Notification } from '@/types/database';
import { useLanguage } from '@/hooks/useLanguage';

export default function NotificationsPage() {
  const { language, t } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setNotifications(data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const isTa = language === 'ta';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          {t('Notifications & Deadline Alerts', 'அறிவிப்புகள் மற்றும் காலக்கெடு எச்சரிக்கைகள்')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t(
            'Important deadline warnings, portal reopening announcements, and verified updates.',
            'கடைசி தேதி நினைவூட்டல்கள் மற்றும் புதிய திட்ட அறிவிப்புகள்.'
          )}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map(i => (
            <div key={i} className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map(n => (
            <div
              key={n.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-start gap-3.5 hover:border-emerald-600/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    {isTa && n.title_ta ? n.title_ta : n.title}
                  </h3>
                  <span className="text-[10px] text-slate-400">
                    {new Date(n.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isTa && n.message_ta ? n.message_ta : n.message}
                </p>
                {n.link && (
                  <Link
                    href={n.link}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline pt-1"
                  >
                    <span>{t('View Scheme & Application Link', 'திட்டத்தை பார்க்க')}</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
