
import React, { useState } from 'react';

const HealthSection: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const medicalHistory = [
    { id: 'asthme', label: 'Asthme' },
    { id: 'bronchite', label: 'Bronchite' },
    { id: 'cardio', label: 'Maladies Cardio-vasculaires' },
    { id: 'antecedents', label: 'Autres antécédents médicaux' }
  ];

  const handleToggle = (id: string) => {
    setCheckedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        {/* Sidebar Info */}
        <div className="lg:w-1/3 bg-orange-500 p-12 text-white flex flex-col justify-center">
          <h2 className="text-sm font-black uppercase tracking-widest mb-4 opacity-80">Santé & Prévention</h2>
          <h3 className="text-4xl font-black mb-6">BILAN DE SANTÉ DU JOUEUR</h3>
          <p className="font-medium text-orange-50 mb-8">
            La sécurité de nos athlètes est primordiale. Ce questionnaire rapide aide nos coachs à adapter l'effort physique aux besoins de votre enfant.
          </p>
          <div className="bg-white/20 p-6 rounded-2xl border border-white/30">
            <p className="text-xs font-bold leading-relaxed italic">
              "Un esprit sain dans un corps sain est le socle de notre programme Études & Sport."
            </p>
          </div>
        </div>

        {/* Interactive QCM Section */}
        <div className="lg:w-2/3 p-12 lg:p-20">
          <h4 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
            <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm">📋</span>
            Questionnaire de Sensibilisation
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {medicalHistory.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleToggle(item.id)}
                className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  checkedItems.includes(item.id) 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                  checkedItems.includes(item.id) 
                    ? 'bg-orange-500 border-orange-500 text-white' 
                    : 'bg-white border-gray-300'
                }`}>
                  {checkedItems.includes(item.id) && <span className="text-xs font-black">✓</span>}
                </div>
                <span className={`font-bold ${checkedItems.includes(item.id) ? 'text-orange-900' : 'text-gray-600'}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-r-2xl">
              <h5 className="text-red-700 font-black text-sm uppercase mb-2">Attention : Maladie Cardio-vasculaire</h5>
              <p className="text-red-600 text-xs font-medium leading-relaxed">
                Si votre enfant présente des antécédents cardiaques, un examen cardiologique complet (ECG) est strictement obligatoire avant toute pratique de basketball de haut niveau à l'académie.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-bold max-w-sm uppercase leading-relaxed">
                Toutes les informations restent strictement confidentielles entre les parents et la direction.
              </p>
              <button 
                onClick={() => document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gray-900 text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg"
              >
                Préciser à l'inscription
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthSection;
