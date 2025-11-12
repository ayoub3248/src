// src/pages/Admin.tsx - Ajouter cet onglet
import { useAITriageStore } from 'C:\Rendévouya\src\utils\store\aiTriageStore';
import { Brain } from 'lucide-react';

// Dans votre composant Admin
const { statistics } = useAITriageStore();

// Ajouter dans le JSX:
<div className="grid grid-cols-4 gap-4 mb-6">
  <div className="bg-white rounded-xl shadow p-6">
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">Cas Critiques IA</div>
        <div className="text-3xl font-bold text-red-600">{statistics.critique}</div>
      </div>
      <Brain className="text-red-500" size={32} />
    </div>
  </div>
  
  <div className="bg-white rounded-xl shadow p-6">
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">Cas Urgents</div>
        <div className="text-3xl font-bold text-orange-600">{statistics.urgent}</div>
      </div>
      <AlertTriangle className="text-orange-500" size={32} />
    </div>
  </div>
  
  <div className="bg-white rounded-xl shadow p-6">
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">Score Moyen IA</div>
        <div className="text-3xl font-bold text-blue-600">{statistics.scoreMoyen}</div>
      </div>
      <Activity className="text-blue-500" size={32} />
    </div>
  </div>
</div>