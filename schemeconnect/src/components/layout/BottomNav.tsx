'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  CheckCircle2,
  Sparkles,
  Bookmark,
  User
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface BottomNavProps {
  onOpenConnectAI?: () => void;
  isConnectAiOpen?: boolean;
}

export function BottomNav({ onOpenConnectAI, isConnectAiOpen }: BottomNavProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const isHomeActive = pathname === '/';
  const isExploreActive = pathname.startsWith('/explore') || pathname.startsWith('/schemes');
  const isEligibilityActive = pathname.startsWith('/eligibility');
  const isSavedActive = pathname.startsWith('/saved');
  const isProfileActive = pathname.startsWith('/profile');
  const isAiPageActive = pathname === '/connectai' || isConnectAiOpen;

  return (
    <>
      {/* Desktop Floating Navigation Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:block">
        <nav
          aria-label="Bottom Navigation Dock"
          className="flex items-center gap-1.5 px-3 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-emerald-900/10 dark:border-emerald-500/20 rounded-full shadow-[0_12px_40px_-8px_rgba(4,120,87,0.22)] dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.6)]"
        >
          <Link
            href="/"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              isHomeActive && !isAiPageActive
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>{t('Home', 'முகப்பு')}</span>
          </Link>

          <Link
            href="/explore"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              isExploreActive && !isAiPageActive
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{t('Explore', 'திட்டங்கள்')}</span>
          </Link>

          <Link
            href="/eligibility"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              isEligibilityActive && !isAiPageActive
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('Eligibility', 'தகுதி')}</span>
          </Link>

          {/* Prominent Center ConnectAI Button */}
          <button
            onClick={() => {
              if (onOpenConnectAI) {
                onOpenConnectAI();
              }
            }}
            type="button"
            className={`relative group flex items-center gap-2 px-5 py-2.5 mx-1 rounded-full text-xs font-bold transition-all duration-300 transform hover:scale-105 ${
              isAiPageActive
                ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-[0_0_24px_rgba(16,185,129,0.55)] ring-2 ring-emerald-400'
                : 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-950 text-white shadow-[0_4px_18px_rgba(6,78,59,0.38)] hover:shadow-[0_6px_25px_rgba(16,185,129,0.45)]'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
            <span className="tracking-wide">ConnectAI</span>
          </button>

          <Link
            href="/saved"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              isSavedActive && !isAiPageActive
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{t('Saved', 'சேமித்தவை')}</span>
          </Link>

          <Link
            href="/profile"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              isProfileActive && !isAiPageActive
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{t('Profile', 'சுயவிவரம்')}</span>
          </Link>
        </nav>
      </div>

      {/* Mobile / Tablet Fixed Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <nav aria-label="Mobile Navigation" className="grid grid-cols-5 items-center px-1 py-1.5 max-w-lg mx-auto">
          {/* 1. Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              isHomeActive && !isAiPageActive
                ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
            }`}
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-tight">{t('Home', 'முகப்பு')}</span>
          </Link>

          {/* 2. Explore */}
          <Link
            href="/explore"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              isExploreActive && !isAiPageActive
                ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
            }`}
          >
            <Compass className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-tight">{t('Explore', 'திட்டங்கள்')}</span>
          </Link>

          {/* 3. CENTER ConnectAI Button (Floating/Raised) */}
          <div className="flex flex-col items-center justify-center -mt-5">
            <button
              onClick={() => {
                if (onOpenConnectAI) {
                  onOpenConnectAI();
                }
              }}
              type="button"
              className={`flex flex-col items-center justify-center w-13 h-13 rounded-full shadow-lg transition-all transform active:scale-95 ${
                isAiPageActive
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-white ring-4 ring-emerald-400/40 shadow-emerald-500/40'
                  : 'bg-gradient-to-tr from-emerald-800 to-emerald-600 text-white shadow-emerald-900/30'
              }`}
            >
              <Sparkles className="w-6 h-6 animate-pulse" />
            </button>
            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 mt-1">
              ConnectAI
            </span>
          </div>

          {/* 4. Eligibility */}
          <Link
            href="/eligibility"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              isEligibilityActive && !isAiPageActive
                ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-tight">{t('Eligibility', 'தகுதி')}</span>
          </Link>

          {/* 5. Profile */}
          <Link
            href="/profile"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              isProfileActive && !isAiPageActive
                ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-tight">{t('Profile', 'சுயவிவரம்')}</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
