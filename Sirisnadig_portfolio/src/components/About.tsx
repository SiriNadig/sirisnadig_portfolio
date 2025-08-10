import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Brain, Code, Award, Target, Zap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const cards = [
    {
      icon: GraduationCap,
      title: 'Education',
      content: "BTech in Mathematics & Computing at MSRUAS (GPA: 8.8). Combining theoretical foundations with practical applications.",
      color: darkMode ? 'text-blue-400' : 'text-blue-600',
      bgColor: darkMode ? 'bg-blue-400/10' : 'bg-blue-100'
    },
    {
      icon: Brain,
      title: 'AI & Research',
      content: "Passionate about artificial intelligence, quantum computing, and building systems that push the boundaries of what's possible.",
      color: darkMode ? 'text-purple-400' : 'text-purple-600',
      bgColor: darkMode ? 'bg-purple-400/10' : 'bg-purple-100'
    },
    {
      icon: Code,
      title: 'Development',
      content: "Full-stack developer with expertise in modern web technologies, creating responsive and intuitive user experiences.",
      color: darkMode ? 'text-green-400' : 'text-green-600',
      bgColor: darkMode ? 'bg-green-400/10' : 'bg-green-100'
    },
    {
      icon: Target,
      title: 'Vision',
      content: "Building intelligent systems that combine usability, innovation, and real-world impact to solve meaningful problems.",
      color: darkMode ? 'text-pink-400' : 'text-pink-600',
      bgColor: darkMode ? 'bg-pink-400/10' : 'bg-pink-100'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex items-center justify-center space-x-3 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Zap className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              About Me
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Crafting the Future
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            I'm a passionate technologist from Bengaluru, currently pursuing BTech in Mathematics and Computing. 
            I specialize in creating intelligent systems that bridge the gap between cutting-edge research and practical applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className={`group relative p-8 rounded-2xl ${
                darkMode 
                  ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                  : 'bg-white/80 backdrop-blur-md border border-black/10'
              } hover:shadow-2xl transition-all duration-500 overflow-hidden`}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              {/* Background Animation */}
              <motion.div
                className={`absolute inset-0 ${card.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                initial={{ scale: 0, borderRadius: '100%' }}
                whileHover={{ scale: 1, borderRadius: '1rem' }}
                transition={{ duration: 0.5 }}
              />
              
              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 ${card.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <card.icon className={`w-8 h-8 ${card.color}`} />
                </motion.div>
                
                <h3 className={`text-2xl font-bold mb-4 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {card.title}
                </h3>
                
                <p className={`text-lg leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {card.content}
                </p>

                {/* Decorative Elements */}
                <motion.div
                  className={`absolute top-4 right-4 w-2 h-2 rounded-full ${card.color.replace('text-', 'bg-')} opacity-50`}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {[
            { number: '8.8', label: 'GPA', suffix: '/10' },
            { number: '10+', label: 'Projects', suffix: '' },
            { number: '87.4%', label: 'ML Accuracy', suffix: '' },
            { number: '3+', label: 'Tech Stacks', suffix: '' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className={`text-center p-6 rounded-2xl ${
                darkMode 
                  ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                  : 'bg-white/80 backdrop-blur-md border border-black/10'
              }`}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {stat.number}{stat.suffix}
              </motion.div>
              <div className={`text-sm font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default About;