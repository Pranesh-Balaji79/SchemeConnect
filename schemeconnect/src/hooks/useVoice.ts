'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

export function useVoice(language: 'en' | 'ta' = 'en') {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState<boolean>(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setIsSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';

        recognition.onstart = () => {
          setVoiceState('listening');
        };

        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition error:', event.error);
          setVoiceState('idle');
        };

        recognition.onend = () => {
          setVoiceState('idle');
        };

        recognitionRef.current = recognition;
      }
    }
  }, [language]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && voiceState === 'idle') {
      try {
        setTranscript('');
        recognitionRef.current.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
        recognitionRef.current.start();
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
      }
    }
  }, [voiceState, language]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && voiceState === 'listening') {
      recognitionRef.current.stop();
      setVoiceState('idle');
    }
  }, [voiceState]);

  const speak = useCallback(
    (text: string) => {
      if (!voiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }

      window.speechSynthesis.cancel(); // stop any prior speech

      // Strip markdown asterisks and bullets for smooth spoken audio
      const cleanText = text
        .replace(/[*_#`~]/g, '')
        .replace(/•/g, '')
        .replace(/\[.*?\]\(.*?\)/g, '')
        .trim();

      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      utterance.rate = 1.0;

      utterance.onstart = () => setVoiceState('speaking');
      utterance.onend = () => setVoiceState('idle');
      utterance.onerror = () => setVoiceState('idle');

      window.speechSynthesis.speak(utterance);
    },
    [voiceOutputEnabled, language]
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setVoiceState('idle');
    }
  }, []);

  return {
    voiceState,
    transcript,
    setTranscript,
    isSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    voiceOutputEnabled,
    setVoiceOutputEnabled
  };
}
