'use client';

import React from 'react';
import { X } from 'lucide-react';
import { ConnectAIChat } from './ConnectAIChat';
import { Scheme } from '@/types/database';

interface ConnectAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSchemeContext?: Scheme | null;
}

export function ConnectAIModal({
  isOpen,
  onClose,
  currentSchemeContext
}: ConnectAIModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Floating close button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close ConnectAI"
          className="absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <ConnectAIChat
          currentSchemeContext={currentSchemeContext}
          onClose={onClose}
          isFullPage={false}
        />
      </div>
    </div>
  );
}
