
import React from 'react';
import { AppState } from '../types';

interface HeaderProps {
  currentState: AppState;
}

export const Header: React.FC<HeaderProps> = ({ currentState }) => {
  return (
    <header className="bg-navy text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-yellow p-2 rounded-lg">
            <svg className="w-8 h-8 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">PESQUERA CANTABRIA</h1>
            <p className="text-[10px] text-yellow uppercase tracking-[0.2em]">Compliance Academy</p>
          </div>
        </div>

        <div className="hidden md:block">
          <span className="text-sm font-medium opacity-80 italic">
            {currentState === AppState.LEARNING && "Módulo de Instrucción"}
            {currentState === AppState.QUIZ && "Evaluación de Conocimientos"}
            {currentState === AppState.RESULTS && "Resultados Finales"}
          </span>
        </div>

        <div className="flex space-x-1">
          <div className={`w-3 h-3 rounded-full ${currentState === AppState.INTRO ? 'bg-yellow' : 'bg-slate-600'}`}></div>
          <div className={`w-3 h-3 rounded-full ${currentState === AppState.LEARNING ? 'bg-yellow' : 'bg-slate-600'}`}></div>
          <div className={`w-3 h-3 rounded-full ${currentState === AppState.QUIZ ? 'bg-yellow' : 'bg-slate-600'}`}></div>
          <div className={`w-3 h-3 rounded-full ${currentState === AppState.RESULTS ? 'bg-yellow' : 'bg-slate-600'}`}></div>
        </div>
      </div>
    </header>
  );
};
