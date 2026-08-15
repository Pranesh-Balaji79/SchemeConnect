'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Languages,
  ArrowUpRight,
  Bookmark,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
  FileText,
  Clock,
  Search
} from 'lucide-react';
import { ChatMessage, Scheme } from '@/types/database';
import { useVoice } from '@/hooks/useVoice';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/useAuth';

interface ConnectAIChatProps {
  currentSchemeContext?: Scheme | null;
  onClose?: () => void;
  isFullPage?: boolean;
}

export function ConnectAIChat({
  currentSchemeContext,
  onClose,
  isFullPage = false
}: ConnectAIChatProps) {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const { studentProfile } = useAuth();

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    voiceState,
    transcript,
    setTranscript,
    isSupported: isVoiceSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    voiceOutputEnabled,
    setVoiceOutputEnabled
  } = useVoice(language);

  // Sync speech transcript into input box
  useEffect(() => {
    if (transcript) {
      setInputMessage(transcript);
    }
  }, [transcript]);

  // Initial welcome message with context
  useEffect(() => {
    if (messages.length === 0) {
      if (currentSchemeContext) {
        const welcomeTextEn = `You're currently viewing **${currentSchemeContext.name}**.\n\nI have the full verified details on eligibility, required certificates, application deadlines, and benefits. What would you like to know?`;
        const welcomeTextTa = `நீங்கள் தற்போது **${currentSchemeContext.name_ta || currentSchemeContext.name}** திட்டத்தைப் பார்க்கிறீர்கள்.\n\nஇதன் தகுதிகள், தேவையான ஆவணங்கள், விண்ணப்பிக்கும் வழிமுறைகள் பற்றி நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?`;

        setMessages([
          {
            id: 'init-1',
            role: 'assistant',
            content: language === 'ta' ? welcomeTextTa : welcomeTextEn,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            actions: [
              {
                type: 'SHOW_REQUIRED_DOCUMENTS',
                label: language === 'ta' ? 'தேவையான ஆவணங்கள்' : 'Required Documents',
                slug: currentSchemeContext.slug
              },
              {
                type: 'SHOW_APPLICATION_PROCESS',
                label: language === 'ta' ? 'எப்படி விண்ணப்பிப்பது?' : 'How to Apply',
                slug: currentSchemeContext.slug
              },
              {
                type: 'CHECK_ELIGIBILITY',
                label: language === 'ta' ? 'என் தகுதியை சோதி' : 'Check My Eligibility'
              }
            ]
          }
        ]);
      } else {
        const welcomeTextEn = `வணக்கம்! Hello! I am **ConnectAI**, your intelligent Tamil Nadu student scheme navigator.\n\nI can help you find scholarships, verify eligibility deterministically, inspect documents, and track your applications.`;
        const welcomeTextTa = `வணக்கம்! நான் **ConnectAI** — தமிழ்நாடு மாணவ நலத் திட்டங்களுக்கான உங்கள் தனிப்பட்ட வழிகாட்டி.\n\nகல்வி உதவித்தொகைகள், கட்டணச் சலுகைகள், தேவையான ஆவணங்கள் மற்றும் விண்ணப்ப வழிகாட்டுதல்களை என்னிடம் கேட்கலாம்.`;

        setMessages([
          {
            id: 'init-1',
            role: 'assistant',
            content: language === 'ta' ? welcomeTextTa : welcomeTextEn,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            actions: [
              {
                type: 'CHECK_ELIGIBILITY',
                label: language === 'ta' ? 'எனக்கு என்ன திட்டம் கிடைக்கும்?' : 'Find Schemes for Me'
              },
              {
                type: 'SHOW_DEADLINES',
                label: language === 'ta' ? 'விரைவில் முடிவடையும் திட்டங்கள்' : 'Schemes Closing Soon'
              },
              {
                type: 'FILTER_SCHEMES',
                label: language === 'ta' ? 'அரசுப் பள்ளி மாணவர்கள்' : 'Govt School Students'
              }
            ]
          }
        ]);
      }
    }
  }, [currentSchemeContext, language]);

  // Auto-scroll on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setTranscript('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language,
          userProfile: studentProfile,
          currentSchemeContext,
          history: messages.slice(-4).map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: data.actions,
        schemes: data.results
      };

      setMessages(prev => [...prev, aiMsg]);

      // Voice output
      if (voiceOutputEnabled) {
        speak(data.message);
      }
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          language === 'ta'
            ? 'ConnectAI தற்காலிகமாக கிடைக்கவில்லை. திட்டங்களை நீங்கள் கைமுறையாக தேடலாம்.'
            : 'ConnectAI is temporarily unavailable. You can still explore schemes manually.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { type: 'OPEN_EXPLORE', label: language === 'ta' ? 'திட்டங்களை காண்க' : 'Explore Schemes' }
        ]
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = async (action: any) => {
    if (action.type === 'VIEW_SCHEME' && action.slug) {
      if (onClose) onClose();
      router.push(`/schemes/${action.slug}`);
    } else if (action.type === 'CHECK_ELIGIBILITY') {
      if (onClose) onClose();
      router.push('/eligibility');
    } else if (action.type === 'OPEN_EXPLORE') {
      if (onClose) onClose();
      router.push('/explore');
    } else if (action.type === 'OPEN_SAVED') {
      if (onClose) onClose();
      router.push('/saved');
    } else if (action.type === 'OPEN_APPLICATIONS') {
      if (onClose) onClose();
      router.push('/applications');
    } else if (action.type === 'VIEW_OFFICIAL_SOURCE' && action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    } else if (action.type === 'SAVE_SCHEME' && action.scheme_id) {
      await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schemeId: action.scheme_id })
      });
      handleSendMessage(language === 'ta' ? 'சேமித்த திட்டங்களை காட்டு' : 'Show saved schemes');
    } else {
      handleSendMessage(action.label);
    }
  };

  const suggestedPrompts =
    language === 'ta'
      ? [
          'எனக்கு ஏற்ற திட்டங்களை கண்டுபிடி',
          'இந்த திட்டத்திற்கு நான் தகுதியானவரா?',
          'என்ன ஆவணங்கள் தேவை?',
          'எப்படி விண்ணப்பிப்பது?',
          'கல்லூரி மாணவர்களுக்கான திட்டங்களை காட்டு',
          'விரைவில் முடிவடையும் திட்டங்கள் என்ன?'
        ]
      : [
          'Find schemes for me',
          'Am I eligible for this scheme?',
          'What documents do I need?',
          'How do I apply?',
          'Show schemes for college students',
          'Which schemes are closing soon?'
        ];

  return (
    <div className={`flex flex-col bg-white dark:bg-slate-900 overflow-hidden ${isFullPage ? 'h-[calc(100vh-8rem)] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl' : 'h-[640px] max-h-[85vh] rounded-3xl'}`}>
      {/* Top Header Bar inside ConnectAI */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-inner">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-emerald-950 rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-sm tracking-wide">ConnectAI</h3>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Grounding Active
              </span>
            </div>
            <p className="text-[10px] text-emerald-200/80">
              {language === 'ta' ? 'அதிகாரப்பூர்வ தமிழ்நாடு திட்ட வழிகாட்டி' : 'Tamil Nadu Government Scheme Assistant'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Language Toggle Inside ConnectAI */}
          <div className="flex items-center bg-emerald-950/60 p-0.5 rounded-xl border border-emerald-700/50">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                language === 'en'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                language === 'ta'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              தமிழ்
            </button>
          </div>

          {/* Voice Output Toggle */}
          <button
            onClick={() => {
              if (voiceOutputEnabled) {
                stopSpeaking();
                setVoiceOutputEnabled(false);
              } else {
                setVoiceOutputEnabled(true);
              }
            }}
            title={voiceOutputEnabled ? 'Mute AI voice' : 'Enable AI voice'}
            className="p-2 rounded-xl bg-emerald-950/40 hover:bg-emerald-800 text-emerald-200 transition-colors"
          >
            {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </button>

          {/* Clear Conversation */}
          <button
            onClick={() => {
              stopSpeaking();
              setMessages([]);
            }}
            title="Clear Chat"
            className="p-2 rounded-xl bg-emerald-950/40 hover:bg-emerald-800 text-emerald-200 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Action Pills at top */}
      <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 overflow-x-auto no-scrollbar shrink-0">
        <button
          onClick={() => handleSendMessage(language === 'ta' ? 'எனக்கு ஏற்ற திட்டங்களை கண்டுபிடி' : 'Find schemes for me')}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 hover:text-emerald-700 dark:hover:text-emerald-400 whitespace-nowrap transition-all shadow-xs"
        >
          <Search className="w-3 h-3 text-emerald-600" />
          <span>{language === 'ta' ? 'திட்டங்களை தேடு' : 'Find Schemes'}</span>
        </button>

        <button
          onClick={() => handleSendMessage(language === 'ta' ? 'நான் இந்த திட்டங்களுக்கு தகுதியானவரா?' : 'Am I eligible for any schemes?')}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 hover:text-emerald-700 dark:hover:text-emerald-400 whitespace-nowrap transition-all shadow-xs"
        >
          <CheckCircle className="w-3 h-3 text-emerald-600" />
          <span>{language === 'ta' ? 'தகுதி சோதி' : 'Check Eligibility'}</span>
        </button>

        <button
          onClick={() => handleSendMessage(language === 'ta' ? 'நான் சேமித்த திட்டங்கள்' : 'Show my saved schemes')}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 hover:text-emerald-700 dark:hover:text-emerald-400 whitespace-nowrap transition-all shadow-xs"
        >
          <Bookmark className="w-3 h-3 text-emerald-600" />
          <span>{language === 'ta' ? 'சேமித்தவை' : 'Saved Schemes'}</span>
        </button>

        <button
          onClick={() => handleSendMessage(language === 'ta' ? 'விரைவில் முடிவடையும் திட்டங்கள்' : 'Show schemes closing soon')}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 hover:text-emerald-700 dark:hover:text-emerald-400 whitespace-nowrap transition-all shadow-xs"
        >
          <Clock className="w-3 h-3 text-amber-600" />
          <span>{language === 'ta' ? 'கடைசி தேதி' : 'Closing Soon'}</span>
        </button>
      </div>

      {/* Chat Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
          >
            <div className="flex items-center gap-1.5 px-1">
              <span className="text-[10px] text-slate-400 font-medium">
                {msg.role === 'user' ? (language === 'ta' ? 'நீங்கள்' : 'You') : 'ConnectAI'}
              </span>
              <span className="text-[9px] text-slate-400">• {msg.timestamp}</span>
            </div>

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-emerald-800 text-white rounded-tr-xs font-medium'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-xs border border-slate-200/80 dark:border-slate-700/60'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>

              {/* Action Buttons below AI messages */}
              {msg.actions && msg.actions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-700">
                  {msg.actions.map((act, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleActionClick(act)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950 transition-all shadow-xs"
                    >
                      <span>{act.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-2xl px-4 py-2.5 text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
              <span className="ml-1 text-[11px] font-medium">
                {language === 'ta' ? 'தரவுத்தளத்தில் சரிபார்க்கிறது...' : 'Verifying with SchemeConnect database...'}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Pill Section */}
      <div className="px-4 py-2 bg-slate-50/80 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 shrink-0">
        <p className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">
          {language === 'ta' ? 'பரிந்துரைக்கப்பட்ட கேள்விகள்:' : 'Suggested Questions:'}
        </p>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {suggestedPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              className="px-2.5 py-1 rounded-lg text-[11px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 hover:text-emerald-700 dark:hover:text-emerald-400 whitespace-nowrap transition-colors shadow-2xs"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Text & Voice Input Form */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
        {/* Live speech feedback bar */}
        {voiceState === 'listening' && (
          <div className="flex items-center justify-between mb-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs animate-pulse">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
              <span>
                {language === 'ta' ? 'கேட்கிறது... தமிழில் பேசவும்' : 'Listening... Speak in English or Tamil'}
              </span>
            </div>
            <button
              onClick={stopListening}
              className="text-[11px] font-bold underline cursor-pointer"
            >
              Done
            </button>
          </div>
        )}

        <form
          onSubmit={e => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <div className="flex-1 relative flex items-center">
            <input
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              placeholder={
                language === 'ta'
                  ? 'திட்டம் அல்லது உதவித்தொகை பற்றி கேளுங்கள்...'
                  : 'Ask about any scholarship, eligibility, or application...'
              }
              className="w-full pl-4 pr-10 py-2.5 text-xs bg-slate-100 dark:bg-slate-800 border-none rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-emerald-600 focus:outline-none transition-all"
            />

            {/* Microphone button */}
            {isVoiceSupported && (
              <button
                type="button"
                onClick={() => {
                  if (voiceState === 'listening') {
                    stopListening();
                  } else {
                    startListening();
                  }
                }}
                className={`absolute right-2 p-1.5 rounded-xl transition-colors ${
                  voiceState === 'listening'
                    ? 'bg-rose-600 text-white animate-bounce'
                    : 'text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400'
                }`}
                title="Voice Input"
              >
                {voiceState === 'listening' ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="p-2.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 text-white transition-transform active:scale-95 shadow-md shadow-emerald-950/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
