
import React from 'react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { label: 'Le Club', id: 'about' },
    { label: 'Programmes', id: 'programs' },
    { label: 'Événements', id: 'events' },
    { label: 'Espace Coach', id: 'coach' },
    { label: 'Santé', id: 'health' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-black text-white text-xl">
              ABC
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg leading-none text-gray-900 tracking-tighter">
                ACADEMY
              </span>
              <span className="font-extrabold text-lg leading-none text-orange-600 tracking-tighter">
                BASKET CLUB
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  activeSection === item.id ? 'text-orange-600' : 'text-gray-600 hover:text-orange-500'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('registration')}
              className="bg-orange-500 text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Rejoignez-nous
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
