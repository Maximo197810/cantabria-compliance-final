
import React from 'react';

interface ResultsViewProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ score, total, onRestart }) => {
  const percentage = (score / total) * 100;
  const isApproved = percentage >= 80;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center border-t-8 border-navy">
      <div className="mb-6 text-6xl">{isApproved ? '🎊' : '📚'}</div>
      <h2 className="text-3xl font-bold text-navy mb-2">
        {isApproved ? '¡Capacitación Completada!' : 'Necesitas un Repaso'}
      </h2>
      <p className="text-slate-500 mb-8">
        Has obtenido un puntaje de <span className="font-bold text-navy">{score} de {total}</span>.
      </p>

      {isApproved ? (
        <div id="certificate" className="border-4 border-double border-navy p-8 mb-8 bg-slate-50 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10 text-4xl font-bold italic text-navy">CERTIFICADO</div>
           <h3 className="text-xl font-bold text-navy mb-4 uppercase">Pesquera Cantabria S.A.</h3>
           <p className="text-sm text-slate-600 mb-4">Se certifica que el colaborador ha completado satisfactoriamente la</p>
           <h4 className="text-lg font-bold mb-6">Master Class: Modelo de Prevención de Delitos</h4>
           <p className="text-xs text-slate-400">Validado según Ley N.º 30424 y Directivas Internas de Compliance</p>
        </div>
      ) : (
        <p className="mb-8 text-red-500 font-medium">Es necesario alcanzar el 80% para validar la instrucción técnica.</p>
      )}

      <div className="flex flex-col md:flex-row gap-4 justify-center">
        {isApproved && (
          <button onClick={handlePrint} className="bg-yellow text-navy font-bold py-3 px-8 rounded-xl hover:bg-yellow/80">
            Descargar Certificado
          </button>
        )}
        <button onClick={onRestart} className="bg-navy text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-800">
          {isApproved ? 'Reiniciar' : 'Intentar de Nuevo'}
        </button>
      </div>
    </div>
  );
};