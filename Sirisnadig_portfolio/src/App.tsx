import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Internship from './components/Internship';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import QuantumBackground from './components/QuantumBackground';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'internship', 'skills', 'resume', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900'
    }`}>
      <QuantumBackground darkMode={darkMode} />
      
      {/* Theme Toggle */}
      <motion.button
        onClick={toggleDarkMode}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full ${
          darkMode 
            ? 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20' 
            : 'bg-black/10 backdrop-blur-md border border-black/20 text-gray-900 hover:bg-black/20'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {darkMode ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sun size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Moon size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <Navigation activeSection={activeSection} darkMode={darkMode} />

      <main className="relative z-10">
        <section id="hero">
          <Hero darkMode={darkMode} />
        </section>
        
        <section id="about">
          <About darkMode={darkMode} />
        </section>
        
        <section id="projects">
          <Projects darkMode={darkMode} />
        </section>
        
        <section id="internship">
          <Internship darkMode={darkMode} />
        </section>
        
        <section id="skills">
          <Skills darkMode={darkMode} />
        </section>
        
        <section id="resume">
          <Resume darkMode={darkMode} />
        </section>
        
        <section id="contact">
          <Contact darkMode={darkMode} />
        </section>
      </main>
    </div>
  );
}

export default App;