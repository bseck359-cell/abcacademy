
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 relative">
          {/* Decorative L element */}
          <div className="absolute -top-10 -left-10 w-40 h-40 border-t-8 border-l-8 border-orange-500 z-0"></div>
          
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform">
            <img 
              src="https://images.unsplash.com/photo-1519861531473-92003ff2488d?q=80&w=2071&auto=format&fit=crop" 
              alt="ABC Academy Study and Sport" 
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white font-bold text-xl italic italic">"Le diplôme d'abord, le panier ensuite."</p>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 space-y-8">
          <div>
            <h2 className="text-orange-500 font-black text-sm uppercase tracking-widest mb-2">Notre Priorité : Les Études</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              UNE ACADÉMIE DE <br/> RÉUSSITE SCOLAIRE
            </h3>
          </div>

          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p className="font-bold text-gray-900">
              À l'ABC Academy, nous croyons que le basketball est un moteur de discipline, mais que l'éducation est la clé du futur.
            </p>
            <p>
              Notre Fondateur a bâti ce club sur un principe non négociable : le suivi scolaire rigoureux. Chaque jeune de la Cité Alioune Sow inscrit à l'académie est d'abord un élève. Nous exigeons et encourageons des résultats académiques d'excellence pour pouvoir fouler le parquet.
            </p>
            <p>
              Le sport devient alors une récompense et un outil de structuration mentale, apprenant aux jeunes la gestion du temps, l'effort et la persévérance qu'ils appliquent ensuite dans leurs salles de classe.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <span className="block text-4xl font-black text-orange-500">100%</span>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Suivi Scolaire</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-orange-500">7</span>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Coachs-Mentors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
