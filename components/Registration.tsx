
import React from 'react';

const Registration: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-orange-500 font-black text-sm uppercase tracking-widest mb-2">Inscription</h2>
          <h3 className="text-5xl font-black mb-10 tracking-tighter">PRÊT À REJOINDRE <br/>L'AVENTURE ?</h3>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-xl">💰</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Tarifs Transparents</h4>
                <p className="text-gray-400">Inscription: <span className="text-orange-500 font-bold">25 000 FCFA</span> (Unique)</p>
                <p className="text-gray-400">Mensualité: <span className="text-orange-500 font-bold">10 000 FCFA</span> / mois</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-xl">📅</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Horaires d'Entraînement</h4>
                <div className="text-sm space-y-2 text-gray-400">
                  <p><span className="text-white font-bold">Année scolaire:</span> Mercredi, Samedi, Dimanche</p>
                  <p><span className="text-white font-bold">Vacances:</span> 7j/7 (Lundi au Dimanche)</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-xl">📱</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Paiement Mobile</h4>
                <div className="flex items-center gap-3 mb-2">
                  {/* Orange Money Logo Placeholder Style */}
                  <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg border border-white/10">
                    <div className="w-5 h-5 bg-[#FF7900] rounded flex items-center justify-center text-[10px] font-black text-white">O</div>
                    <span className="text-[10px] font-bold text-gray-300">Orange</span>
                  </div>
                  {/* Wave Logo Placeholder Style */}
                  <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg border border-white/10">
                    <div className="w-5 h-5 bg-[#1dc2ff] rounded-full flex items-center justify-center text-[10px] font-black text-white">W</div>
                    <span className="text-[10px] font-bold text-gray-300">Wave</span>
                  </div>
                </div>
                <p className="text-orange-500 text-3xl font-black mt-1">77 644 51 72</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white text-gray-900 p-10 rounded-[3rem] shadow-2xl relative">
          <div className="absolute -top-6 -right-6 bg-orange-500 text-white w-20 h-20 rounded-full flex items-center justify-center font-black rotate-12 shadow-xl border-4 border-white">
            VITE !
          </div>
          <h4 className="text-3xl font-black mb-8 text-center">Formulaire de contact</h4>
          <form className="space-y-6">
            <input 
              type="text" 
              placeholder="Nom de l'enfant" 
              className="w-full p-5 bg-gray-50 border border-gray-100 rounded-2xl focus:border-orange-500 outline-none font-bold"
            />
            <input 
              type="tel" 
              placeholder="Téléphone du parent" 
              className="w-full p-5 bg-gray-50 border border-gray-100 rounded-2xl focus:border-orange-500 outline-none font-bold"
            />
            <textarea 
              placeholder="Comment avez-vous connu l'ABC ?" 
              rows={4}
              className="w-full p-5 bg-gray-50 border border-gray-100 rounded-2xl focus:border-orange-500 outline-none font-bold"
            ></textarea>
            <button className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg text-lg">
              Envoyer ma demande
            </button>
          </form>
          <div className="mt-6 flex flex-col items-center gap-2">
            <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest">
              Ou contactez-nous directement
            </p>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#FF7900] rounded flex items-center justify-center text-[10px] font-black text-white shadow-sm">O</div>
                <div className="w-6 h-6 bg-[#1dc2ff] rounded-full flex items-center justify-center text-[10px] font-black text-white shadow-sm">W</div>
               </div>
               <span className="text-gray-900 font-black text-xl">77 644 51 72</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
