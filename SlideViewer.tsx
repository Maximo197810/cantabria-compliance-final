
import React, { useState, useEffect, useRef } from 'react';
// Fix: Added gsap import to handle slide transitions
import { gsap } from 'gsap';
import { Slide } from '../types';

interface SlideViewerProps {
  slides: Slide[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({ slides, currentIndex, onNext, onPrev }) => {
  const [showTechnical, setShowTechnical] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);
  const slide = slides[currentIndex];
  const progress = ((currentIndex + 1) / slides.length) * 100;

  useEffect(() => {
    if (slideRef.current) {
      gsap.fromTo(slideRef.current, 
        { opacity: 0, x: 50 }, 
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
      );
    }
    setShowTechnical(false);
  }, [currentIndex]);

  return (
    <div className="max-w-5xl w-full flex flex-col gap-6">
      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-yellow h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative min-h-[500px] flex flex-col" ref={slideRef}>
        <div className="flex items-center justify-between mb-8">
          <span className="bg-navy text-yellow text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Manual {currentIndex + 1} de {slides.length}
          </span>
          <div className="text-4xl">{slide.icon}</div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">{slide.title}</h2>
        
        <div className="flex-grow">
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light italic border-l-4 border-yellow pl-6 mb-10">
            "{slide.summary}"
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mt-auto pt-8 border-t border-slate-100">
          <div className="flex gap-4">
            <button 
              onClick={onPrev}
              disabled={currentIndex === 0}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                currentIndex === 0 ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-slate-100 text-navy hover:bg-slate-200'
              }`}
            >
              Anterior
            </button>
            <button 
              onClick={() => setShowTechnical(true)}
              className="bg-yellow text-navy px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              📖 Ver Detalle Técnico
            </button>
          </div>

          <button 
            onClick={onNext}
            className="bg-navy text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            {currentIndex === slides.length - 1 ? "Comenzar Examen" : "Siguiente Módulo"}
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      {/* Technical Content Modal */}
      {showTechnical && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-navy/80 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl p-8 md:p-10 animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-navy">Contenido Técnico Completo</h3>
              <button 
                onClick={() => setShowTechnical(false)}
                className="text-slate-400 hover:text-navy transition-colors text-3xl"
              >
                &times;
              </button>
            </div>
            <div className="prose prose-slate max-h-[400px] overflow-y-auto pr-4 mb-8">
              <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-wrap">
                {slide.technicalContent}
              </p>
            </div>
            <button 
              onClick={() => setShowTechnical(false)}
              className="w-full bg-navy text-white py-4 rounded-xl font-bold"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
