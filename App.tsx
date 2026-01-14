
import React, { useState, useEffect, useRef, useCallback } from 'react';
// Fix: Added gsap import to handle component transitions
import { gsap } from 'gsap';
import { AppState } from './types';
import { SLIDES, QUESTIONS } from './constants';
import { Header } from './components/Header';
import { SlideViewer } from './components/SlideViewer';
import { QuizSimulator } from './components/QuizSimulator';
import { ResultsView } from './components/ResultsView';
import { IntroScreen } from './components/IntroScreen';
import { SpeechControl } from './components/SpeechControl';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.INTRO);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const transitionTo = useCallback((newState: AppState) => {
    if (!containerRef.current) return;
    
    gsap.to(containerRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => {
        setCurrentState(newState);
        gsap.to(containerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4
        });
      }
    });
  }, []);

  const handleStartLearning = () => transitionTo(AppState.LEARNING);
  const handleStartQuiz = () => transitionTo(AppState.QUIZ);
  
  const handleFinishQuiz = (finalScore: number) => {
    setScore(finalScore);
    transitionTo(AppState.RESULTS);
  };

  const handleRestart = () => {
    setCurrentSlideIndex(0);
    setScore(0);
    transitionTo(AppState.INTRO);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <Header currentState={currentState} />

      <main className="flex-grow flex items-center justify-center p-4 md:p-8" ref={containerRef}>
        {currentState === AppState.INTRO && (
          <IntroScreen onStart={handleStartLearning} />
        )}

        {currentState === AppState.LEARNING && (
          <SlideViewer 
            slides={SLIDES}
            currentIndex={currentSlideIndex}
            onNext={() => {
              if (currentSlideIndex < SLIDES.length - 1) {
                setCurrentSlideIndex(prev => prev + 1);
              } else {
                handleStartQuiz();
              }
            }}
            onPrev={() => setCurrentSlideIndex(prev => Math.max(0, prev - 1))}
          />
        )}

        {currentState === AppState.QUIZ && (
          <QuizSimulator 
            questions={QUESTIONS} 
            onFinish={handleFinishQuiz} 
          />
        )}

        {currentState === AppState.RESULTS && (
          <ResultsView 
            score={score} 
            total={QUESTIONS.length} 
            onRestart={handleRestart} 
          />
        )}
      </main>

      {/* Floating Speech Control - Global accessibility */}
      <SpeechControl 
        textToRead={
          currentState === AppState.LEARNING 
            ? `${SLIDES[currentSlideIndex].title}. ${SLIDES[currentSlideIndex].summary}. ${SLIDES[currentSlideIndex].technicalContent}` 
            : ""
        }
        isEnabled={currentState === AppState.LEARNING}
      />

      <footer className="py-4 text-center text-xs text-slate-400 bg-white border-t">
        &copy; {new Date().getFullYear()} Pesquera Cantabria S.A. - Todos los derechos reservados.
      </footer>
    </div>
  );
};

export default App;
