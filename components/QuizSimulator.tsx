
import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuizSimulatorProps {
  questions: Question[];
  onFinish: (score: number) => void;
}

export const QuizSimulator: React.FC<QuizSimulatorProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const question = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswering) return;
    setSelectedOption(index);
  };

  const handleConfirm = () => {
    if (selectedOption === null || isAnswering) return;
    
    setIsAnswering(true);
    const isCorrect = selectedOption === question.correctAnswer;
    
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedOption(null);
      setIsAnswering(false);
      
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        onFinish(isCorrect ? correctAnswers + 1 : correctAnswers);
      }
    }, 1500);
  };

  return (
    <div className="max-w-4xl w-full">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[450px]">
        <div className="md:w-1/3 bg-navy p-10 text-white flex flex-col justify-between">
          <div>
            <span className="text-yellow text-xs font-bold uppercase tracking-widest block mb-4">Evaluación de Riesgos</span>
            <h3 className="text-2xl font-bold mb-2">Simulador de Preguntas</h3>
            <p className="opacity-70 text-sm font-light">Analiza la situación y selecciona la respuesta correcta basándote en lo aprendido.</p>
          </div>
          <div className="mt-8">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm opacity-60">Progreso</span>
              <span className="text-xl font-bold text-yellow">{currentIndex + 1} / {questions.length}</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full">
              <div 
                className="bg-yellow h-full transition-all duration-300" 
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="md:w-2/3 p-10 flex flex-col relative">
          {/* Feedback Overlay */}
          {feedback && (
            <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center backdrop-blur-md transition-all duration-300 ${
              feedback === 'correct' ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 bg-white shadow-xl transform scale-125 animate-bounce`}>
                {feedback === 'correct' ? '✅' : '❌'}
              </div>
              <p className={`text-2xl font-bold ${feedback === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
                {feedback === 'correct' ? '¡Correcto!' : 'Incorrecto'}
              </p>
            </div>
          )}

          <h4 className="text-xl font-bold text-navy mb-8 leading-snug">
            {question.text}
          </h4>

          <div className="space-y-3 flex-grow">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                disabled={isAnswering}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedOption === idx 
                    ? 'border-yellow bg-yellow/5 text-navy font-semibold scale-[1.02] shadow-sm' 
                    : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    selectedOption === idx ? 'bg-navy text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleConfirm}
            disabled={selectedOption === null || isAnswering}
            className={`mt-8 w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg ${
              selectedOption === null || isAnswering
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-navy hover:bg-slate-800 hover:scale-[1.01]'
            }`}
          >
            Confirmar Respuesta
          </button>
        </div>
      </div>
    </div>
  );
};
