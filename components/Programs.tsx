
import React from 'react';

const Programs: React.FC = () => {
  const levels = [
    {
      title: 'Éveil (U10)',
      desc: 'Découverte ludique du basketball, motricité et premiers fondamentaux.',
      icon: '🏀'
    },
    {
      title: 'Espoirs (U14)',
      desc: 'Perfectionnement technique et initiation tactique intensive.',
      icon: '🔥'
    },
    {
      title: 'Élite (U18)',
      desc: 'Préparation à la haute compétition et esprit de gagne.',
      icon: '🏆'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-orange-500 font-black text-sm uppercase tracking-widest mb-2">Formations</h2>
        <h3 className="text-4xl font-black text-gray-900 mb-6">NOS PROGRAMMES</h3>
        <p className="max-w-2xl mx-auto text-gray-600">
          Des entraînements adaptés à chaque âge et chaque niveau pour une progression constante.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {levels.map((level, idx) => (
          <div key={idx} className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all group border border-gray-100">
            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform inline-block">
              {level.icon}
            </div>
            <h4 className="text-2xl font-black text-gray-900 mb-4">{level.title}</h4>
            <p className="text-gray-600 leading-relaxed">
              {level.desc}
            </p>
            <div className="mt-8 pt-8 border-t border-gray-100">
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Fondamentaux techniques
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Préparation physique
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Valeurs citoyennes
                </li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;
