
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center bg-basketball overflow-hidden">
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4 animate-bounce">
          Programme Études & Sport
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
          L'EXCELLENCE <br/>
          <span className="text-orange-500">ÉTUDES & SPORT</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-10 font-medium leading-relaxed max-w-3xl mx-auto">
          Rejoignez l'élite à la Cité Alioune Sow. Nous formons des champions sur le terrain et des leaders dans les salles de classe.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-500 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-orange-600 transition-all shadow-2xl hover:scale-105"
          >
            Rejoignez-nous
          </button>
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-white/20 transition-all"
          >
            Notre Philosophie
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-orange-500 to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
