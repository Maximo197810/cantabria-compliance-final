
import React from 'react';

interface IntroScreenProps {
  onStart: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  return (
    <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
      <div className="md:w-1/2 bg-navy p-12 text-white flex flex-col justify-center">
        <h2 className="text-4xl font-bold mb-6 text-yellow leading-tight">Master Class: Modelo de Prevención</h2>
        <p className="text-lg opacity-90 mb-8 font-light">
          Bienvenido al programa de capacitación interactiva de Pesquera Cantabria S.A. 
          En esta sesión aprenderás sobre nuestra cultura de cumplimiento normativo y ética empresarial.
        </p>
        <ul className="space-y-4 mb-8">
          <li className="flex items-center space-x-3">
            <span className="text-yellow">✓</span>
            <span>Manuales de Cumplimiento</span>
          </li>
          <li className="flex items-center space-x-3">
            <span className="text-yellow">✓</span>
            <span>Casos de Estudio</span>
          </li>
          <li className="flex items-center space-x-3">
            <span className="text-yellow">✓</span>
            <span>Evaluación Final</span>
          </li>
        </ul>
      </div>
      <div className="md:w-1/2 p-12 flex flex-col items-center justify-center text-center">
        <div className="mb-8 w-24 h-24 bg-yellow/20 rounded-full flex items-center justify-center">
          <span className="text-5xl">🎓</span>
        </div>
        <h3 className="text-2xl font-semibold text-navy mb-4">¿Estás listo para comenzar?</h3>
        <p className="text-slate-500 mb-10">
          La instrucción consta de 12 diapositivas técnicas seguidas de un simulador de examen. Necesitas un 80% para aprobar.
        </p>
        <button 
          onClick={onStart}
          className="bg-navy hover:bg-slate-800 text-white font-bold py-4 px-12 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-navy/20 uppercase tracking-widest"
        >
          Iniciar Master Class
        </button>
      </div>
    </div>
  );
};
