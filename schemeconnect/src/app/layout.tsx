'use client';

import React, { useState } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/hooks/useAuth';
import { LanguageProvider } from '@/hooks/useLanguage';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { ConnectAIModal } from '@/components/connectai/ConnectAIModal';
import { Scheme } from '@/types/database';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [isConnectAiModalOpen, setIsConnectAiModalOpen] = useState(false);
  const [aiSchemeContext, setAiSchemeContext] = useState<Scheme | null>(null);

  const handleOpenConnectAI = (scheme?: Scheme) => {
    if (scheme) {
      setAiSchemeContext(scheme);
    } else {
      setAiSchemeContext(null);
    }
    setIsConnectAiModalOpen(true);
  };

  const handleCloseConnectAI = () => {
    setIsConnectAiModalOpen(false);
    setAiSchemeContext(null);
  };

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <title>SchemeConnect — Discover, Understand, and Connect with Tamil Nadu Student Schemes</title>
        <meta
          name="description"
          content="AI-powered Tamil Nadu student scholarships, educational assistance, financial support, and welfare schemes portal."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className={`${inter.className} min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-emerald-600 selection:text-white`}>
        <LanguageProvider>
          <AuthProvider>
            {/* Top Navigation */}
            <Navbar onOpenConnectAI={() => handleOpenConnectAI()} />

            {/* Main Page Content with proper bottom padding so bottom nav dock never obscures content */}
            <main className="flex-1 pb-28 md:pb-24 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              {children}
            </main>

            {/* Global Fixed Bottom Navigation Bar (Centered Dock on Desktop, Fixed Bar on Mobile) */}
            <BottomNav
              onOpenConnectAI={() => handleOpenConnectAI()}
              isConnectAiOpen={isConnectAiModalOpen}
            />

            {/* ConnectAI Global Interactive Modal */}
            <ConnectAIModal
              isOpen={isConnectAiModalOpen}
              onClose={handleCloseConnectAI}
              currentSchemeContext={aiSchemeContext}
            />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
