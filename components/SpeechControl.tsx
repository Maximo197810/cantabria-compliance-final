
import React, { useState, useEffect, useCallback } from 'react';

interface SpeechControlProps {
  textToRead: string;
  isEnabled: boolean;
}

export const SpeechControl: React.FC<SpeechControlProps> = ({ textToRead, isEnabled }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSupported(true);
    }
  }, []);

  const stopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(() => {
    if (!supported || !textToRead) return;
    
    stopSpeech();
    
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'es-ES';
    utterance.rate = 1.0;
    
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [supported, textToRead, stopSpeech]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Stop speaking if slide changes and it was speaking
  useEffect(() => {
    if (isSpeaking) {
      stopSpeech();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textToRead]);

  if (!supported || !isEnabled) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex items-center gap-3">
      {isSpeaking && (
        <div className="bg-navy text-white text-[10px] py-1 px-3 rounded-full animate-pulse uppercase tracking-widest font-bold">
          Narrando...
        </div>
      )}
      <button
        onClick={isSpeaking ? stopSpeech : speak}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${
          isSpeaking ? 'bg-red-500 text-white' : 'bg-yellow text-navy'
        }`}
        title={isSpeaking ? "Detener lectura" : "Lectura en voz alta"}
      >
        {isSpeaking ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="1" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  );
};
