import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Sparkles, Cpu, Database } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Floating Elements */}
      <motion.div
        className={`absolute top-20 left-20 w-20 h-20 rounded-full ${
          darkMode ? 'bg-cyan-400/20' : 'bg-purple-400/20'
        } blur-xl`}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className={`absolute bottom-40 right-20 w-16 h-16 rounded-full ${
          darkMode ? 'bg-blue-400/20' : 'bg-pink-400/20'
        } blur-xl`}
        animate={{
          y: [0, 20, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          className="flex items-center justify-center space-x-3 mb-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
          <span className={`text-sm font-medium tracking-wider uppercase ${
            darkMode ? 'text-cyan-300' : 'text-purple-700'
          }`}>
            Welcome to My Universe
          </span>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          SIRI S NADIG
        </motion.h1>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex items-center space-x-2">
            <Cpu className={`w-5 h-5 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className="text-lg font-medium">AI Explorer</span>
          </div>
          <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-cyan-400/60' : 'bg-purple-600/60'}`} />
          <div className="flex items-center space-x-2">
            <Database className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            <span className="text-lg font-medium">Data Science Enthusiast</span>
          </div>
          <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-cyan-400/60' : 'bg-purple-600/60'}`} />
          <div className="flex items-center space-x-2">
            <Sparkles className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
            <span className="text-lg font-medium">Quantum ML Researcher</span>
          </div>
        </motion.div>

        <motion.p
          className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Bridging the gap between theoretical mathematics and practical AI applications, 
          crafting intelligent systems that make a meaningful impact on the world.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            onClick={scrollToProjects}
            className={`group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              darkMode
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-400 hover:to-blue-400'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500'
            } shadow-lg hover:shadow-xl transform hover:scale-105`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <span>Explore Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>

          <motion.button
            onClick={scrollToContact}
            className={`group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 border-2 ${
              darkMode
                ? 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black'
                : 'border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white'
            } hover:shadow-lg transform hover:scale-105`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <span>Get in Touch</span>
              <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className={`w-6 h-10 border-2 rounded-full ${
              darkMode ? 'border-cyan-400' : 'border-purple-600'
            } flex justify-center`}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className={`w-1 h-3 rounded-full mt-2 ${
                darkMode ? 'bg-cyan-400' : 'bg-purple-600'
              }`}
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;