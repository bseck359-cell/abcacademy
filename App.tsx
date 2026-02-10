
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Events from './components/Events';
import CoachSpace from './components/CoachSpace';
import HealthSection from './components/HealthSection';
import Registration from './components/Registration';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'programs', 'events', 'coach', 'health', 'registration'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar activeSection={activeSection} />
      
      <main className="flex-grow">
        <section id="hero"><Hero /></section>
        <section id="about" className="py-20"><About /></section>
        <section id="programs" className="py-20 bg-gray-100"><Programs /></section>
        <section id="events" className="py-20"><Events /></section>
        <section id="coach" className="py-20 bg-orange-50"><CoachSpace /></section>
        <section id="health" className="py-20"><HealthSection /></section>
        <section id="registration" className="py-20 bg-gray-900 text-white"><Registration /></section>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;
