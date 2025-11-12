// src/components/AIScoreCard.tsx
import React from 'react';
import { Brain, AlertTriangle } from 'lucide-react';
import { AnalyseIA } from 'C:\Rendévouya\src\utils\aiTriage';

interface Props {
  analyse: AnalyseIA;
}

export default function AIScoreCard({ analyse }: Props) {
  const getCouleurNiveau = (niveau: string) => {
    const couleurs = {
      'CRITIQUE': 'bg-red-100 text-red-800 border-red-300',
      'URGENT': 'bg-orange-100 text-orange-800 border-orange-300',
      'SEMI-URGENT': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'ROUTINE': 'bg-green-100 text-green-800 border-green-300',
      'ÉLECTIF': 'bg-blue-100 text-blue-800 border-blue-300'
    };
    return couleurs[niveau as keyof typeof couleurs];
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-blue-200 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Brain className="text-blue-600" size={24} />
          <span className="font-bold text-gray-800">Analyse IA</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-bold border-2 ${getCouleurNiveau(analyse.niveauUrgence)}`}>
          {analyse.niveauUrgence}
        </span>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span>Score d'Urgence</span>
          <span className="font-bold">{analyse.scoreUrgence}/100</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              analyse.scoreUrgence >= 85 ? 'bg-red-600' :
              analyse.scoreUrgence >= 70 ? 'bg-orange-500' :
              analyse.scoreUrgence >= 50 ? 'bg-yellow-500' :
              'bg-green-500'
            }`}
            style={{ width: `${analyse.scoreUrgence}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {analyse.recommandations.map((rec, idx) => (
          <div key={idx} className="flex items-start gap-2 text-sm">
            <AlertTriangle size={16} className="text-orange-600 mt-0.5" />
            <div>
              <div className="font-medium">{rec.message}</div>
              <div className="text-gray-600 text-xs">{rec.action}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}