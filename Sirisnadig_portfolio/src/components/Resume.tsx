import React from 'react';
import { motion } from 'framer-motion';
import { Download, Award, FileText, ExternalLink, Star, Trophy } from 'lucide-react';

interface ResumeProps {
  darkMode: boolean;
}

const Resume: React.FC<ResumeProps> = ({ darkMode }) => {
  const certifications = [
    {
      title: 'Quantum Machine Learning Fundamentals',
      issuer: 'IBM Quantum Network',
      date: '2024',
      description: 'Advanced coursework in quantum computing applications for machine learning',
      icon: Trophy,
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'AI & Deep Learning Specialization',
      issuer: 'DeepLearning.AI',
      date: '2024',
      description: 'Comprehensive training in neural networks and deep learning architectures',
      icon: Award,
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Data Science Professional Certificate',
      issuer: 'Google Cloud',
      date: '2023',
      description: 'End-to-end data science workflow and cloud-based analytics',
      icon: Star,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const achievements = [
    {
      title: 'Academic Excellence',
      description: 'Maintained 8.8 GPA in Mathematics & Computing program',
      metric: '8.8/10'
    },
    {
      title: 'Research Impact',
      description: 'Achieved quantum advantage in hybrid neural network research',
      metric: '87.4%'
    },
    {
      title: 'Project Success',
      description: 'Successfully completed 10+ technical projects',
      metric: '10+'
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
            <FileText className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              Professional Profile
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Resume & Credentials
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            A comprehensive overview of my academic achievements, certifications, and professional qualifications.
          </p>
        </motion.div>

        {/* Resume Download Section */}
        <motion.div
          className={`${
            darkMode 
              ? 'bg-white/5 backdrop-blur-md border border-white/10' 
              : 'bg-white/80 backdrop-blur-md border border-black/10'
          } rounded-3xl p-8 mb-16 text-center`}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className={`w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-r ${
              darkMode ? 'from-cyan-500 to-blue-500' : 'from-purple-600 to-blue-600'
            } flex items-center justify-center`}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <FileText className="w-12 h-12 text-white" />
          </motion.div>
          
          <h3 className={`text-3xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Download My Resume
          </h3>
          
          <p className={`text-lg mb-8 max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Get a detailed overview of my experience, skills, education, and projects in a professionally formatted document.
          </p>
          
          <motion.button
            className={`group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              darkMode
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-400 hover:to-blue-400'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500'
            } shadow-lg hover:shadow-xl`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              // In a real application, this would trigger a PDF download
              alert('Resume download would be triggered here');
            }}
          >
            <span className="flex items-center space-x-3">
              <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              <span>Download PDF Resume</span>
            </span>
          </motion.button>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className={`text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Key Achievements
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-2xl text-center ${
                  darkMode 
                    ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                    : 'bg-white/80 backdrop-blur-md border border-black/10'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className={`text-4xl font-bold mb-3 bg-gradient-to-r ${
                    darkMode ? 'from-cyan-400 to-blue-400' : 'from-purple-600 to-blue-600'
                  } bg-clip-text text-transparent`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  {achievement.metric}
                </motion.div>
                <h4 className={`text-xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {achievement.title}
                </h4>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className={`text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Certifications & Training
          </h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className={`group p-8 rounded-3xl ${
                  darkMode 
                    ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                    : 'bg-white/80 backdrop-blur-md border border-black/10'
                } hover:shadow-2xl transition-all duration-500 relative overflow-hidden`}
                initial={{ opacity: 0, y: 50, rotateY: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  initial={{ scale: 0, borderRadius: '100%' }}
                  whileHover={{ scale: 1, borderRadius: '1.5rem' }}
                  transition={{ duration: 0.5 }}
                />
                
                <div className="relative z-10">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${cert.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <cert.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h4 className={`text-xl font-bold mb-2 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {cert.title}
                  </h4>
                  
                  <p className={`text-lg font-semibold mb-2 bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                    {cert.issuer}
                  </p>
                  
                  <p className={`text-sm mb-4 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {cert.date}
                  </p>
                  
                  <p className={`text-base leading-relaxed mb-6 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {cert.description}
                  </p>
                  
                  <motion.button
                    className={`flex items-center space-x-2 text-sm font-medium ${
                      darkMode 
                        ? 'text-cyan-400 hover:text-cyan-300' 
                        : 'text-purple-600 hover:text-purple-500'
                    } transition-colors group`}
                    whileHover={{ x: 5 }}
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Decorative Elements */}
                  <motion.div
                    className={`absolute top-6 right-6 w-3 h-3 rounded-full ${cert.color.split(' ')[1].replace('to-', 'bg-')} opacity-60`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resume;