import React from 'react';
import { motion } from 'framer-motion';

interface NavigationProps {
  activeSection: string;
  darkMode: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, darkMode }) => {
  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'internship', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className={`fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-4 ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
    >
      {sections.map((section) => (
        <motion.button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 ${
            activeSection === section.id
              ? darkMode
                ? 'text-cyan-400'
                : 'text-purple-600'
              : darkMode
              ? 'text-gray-400 hover:text-cyan-300'
              : 'text-gray-600 hover:text-purple-500'
          }`}
          whileHover={{ x: 10 }}
          whileTap={{ scale: 0.95 }}
        >
          {activeSection === section.id && (
            <motion.div
              className={`absolute left-0 top-0 w-1 h-full rounded-full ${
                darkMode ? 'bg-cyan-400' : 'bg-purple-600'
              }`}
              layoutId="activeIndicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{section.label}</span>
        </motion.button>
      ))}
    </motion.nav>
  );
};

export default Navigation;