
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center font-black text-white">ABC</div>
              <span className="font-extrabold text-xl tracking-tighter text-gray-900 uppercase">Academy Basket Club</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6 font-medium">
              Forger l'avenir du basketball sénégalais à Golf, au cœur de la Cité Alioune Sow. 
              Rejoignez une famille dédiée à l'excellence.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'WhatsApp'].map(social => (
                <button key={social} className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-orange-500 transition-colors">
                  {social}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-black text-sm uppercase tracking-widest mb-6">Localisation</h5>
            <address className="not-italic text-gray-500 text-sm leading-relaxed space-y-2">
              <p>Cité Alioune Sow de Golf</p>
              <p>Dakar, Sénégal</p>
              <p className="pt-4 font-bold text-orange-500">Saison: Mer-Sam-Dim</p>
            </address>
          </div>

          <div>
            <h5 className="font-black text-sm uppercase tracking-widest mb-6">Contact Officiel</h5>
            <div className="text-gray-500 text-sm space-y-2">
              <p className="font-black text-gray-900 text-lg tracking-tighter">77 644 51 72</p>
              <p>contact@abcacademy.sn</p>
              <p className="pt-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Dakar • Sénégal</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} ABC Academy Basket Club. Tous droits réservés.
          </p>
          <div className="flex gap-8">
            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-orange-500">Mentions Légales</button>
            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-orange-500">Politique de Confidentialité</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
