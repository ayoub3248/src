// src/pages/BookAppointment.tsx
import { MoteurTriageIA } from 'C:\Rendévouya\src\utils\aiTriage';
import { obtenirDistanceGouvernorat } from 'C:\Rendévouya\src\utils\tunisiaData';
import { useAITriageStore } from 'C:\Rendévouya\src\utils\store\aiTriageStore';

// Dans votre fonction de soumission existante
const handleSubmit = async (data) => {
  try {
    // 1. Calculer la distance
    const distance = obtenirDistanceGouvernorat(data.gouvernorat);
    
    // 2. Créer le rendez-vous (votre code existant)
    const { data: appointment, error } = await supabase
      .from('appointments')
      .insert({
        ...data,
        distance
      })
      .select()
      .single();
    
    if (error) throw error;
    
    // 3. NOUVEAU : Analyser avec IA
    const analyse = MoteurTriageIA.analyser({
      ...appointment,
      patient: data.patient,
      distance
    });
    
    // 4. Sauvegarder l'analyse
    await supabase
      .from('appointments')
      .update({
        ai_urgency_score: analyse.scoreUrgence,
        ai_urgency_level: analyse.niveauUrgence,
        ai_priority: analyse.priorite,
        ai_recommendations: analyse.recommandations,
        ai_factors: analyse.facteurs,
        ai_analyzed_at: new Date().toISOString()
      })
      .eq('id', appointment.id);
    
    // 5. Afficher alerte si critique
    if (analyse.scoreUrgence >= 85) {
      alert('⚠️ CAS CRITIQUE DÉTECTÉ!\n' + 
            analyse.recommandations[0].message);
    }
    
    // 6. Continuer avec votre flux normal
    navigate('/confirmation');
    
  } catch (error) {
    console.error('Erreur:', error);
  }
};