
import React from 'react';

const Events: React.FC = () => {
  const events = [
    {
      title: "Tournoi Inter-Quartiers",
      date: "Bientôt disponible",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2069&auto=format&fit=crop",
      tag: "Compétition"
    },
    {
      title: "Camp de Vacances ABC",
      date: "Juillet - Août",
      image: "https://images.unsplash.com/photo-1519861531473-92003ff2488d?q=80&w=2071&auto=format&fit=crop",
      tag: "Formation"
    },
    {
      title: "Match de Gala ABC",
      date: "Fin de trimestre",
      image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2069&auto=format&fit=crop",
      tag: "Célébration"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <h2 className="text-orange-500 font-black text-sm uppercase tracking-widest mb-2">Vivre l'Aventure</h2>
          <h3 className="text-4xl font-black text-gray-900 uppercase">ÉVÉNEMENTS & MATCHS</h3>
        </div>
        <p className="max-w-md text-gray-600 md:text-right mt-4 md:mt-0 font-medium">
          La passion du parquet, l'adrénaline de la compétition. Découvrez les temps forts de notre académie.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {events.map((event, idx) => (
          <div key={idx} className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl border-4 border-white">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute top-6 left-6">
              <span className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                {event.tag}
              </span>
            </div>
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-orange-500 font-black text-xs uppercase tracking-[0.2em] block mb-2">{event.date}</span>
              <h4 className="text-white text-2xl font-black mb-4 leading-tight">{event.title}</h4>
              <button className="text-white text-[10px] font-black uppercase tracking-widest border-b-2 border-orange-500 pb-1 hover:text-orange-500 transition-colors">
                Détails du match
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
