import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, BarChart3, Hand, Atom, Eye, Calendar, Palette } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Employee Well-being Dashboard',
      subtitle: 'Comprehensive Wellness Analytics Platform',
      description: 'A responsive dashboard that tracks employee wellness metrics with real-time data visualization, Google Calendar integration, and personalized wellness recommendations.',
      longDescription: 'Built a comprehensive employee wellness platform featuring responsive design, dark/light mode toggle, and advanced data visualization. The dashboard provides actionable insights through interactive charts and integrates seamlessly with Google Calendar for wellness event tracking.',
      technologies: ['React.js', 'Tailwind CSS', 'Supabase', 'Chart.js', 'Google Calendar API'],
      features: [
        'Responsive UI with light/dark mode',
        'Real-time wellness analytics',
        'Google Calendar integration',
        'Personalized wellness tips',
        'Interactive data visualization'
      ],
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500',
      accentColor: darkMode ? 'text-blue-400' : 'text-blue-600',
      bgColor: darkMode ? 'bg-blue-400/10' : 'bg-blue-100',
      demoLink: '#',
      githubLink: '#'
    },
    {
      id: 2,
      title: 'Hand Gesture Controller',
      subtitle: 'Touchless Web Application Control',
      description: 'Computer vision system enabling hands-free browser navigation through real-time gesture recognition using OpenCV and MediaPipe.',
      longDescription: 'Developed an innovative gesture recognition system that allows users to control web applications without physical contact. The system uses advanced computer vision algorithms to track hand movements and translate them into browser actions.',
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'TensorFlow'],
      features: [
        'Real-time gesture tracking',
        'No-touch browser control',
        'Multiple gesture modes',
        'High accuracy recognition',
        'Cross-platform compatibility'
      ],
      icon: Hand,
      color: 'from-purple-500 to-pink-500',
      accentColor: darkMode ? 'text-purple-400' : 'text-purple-600',
      bgColor: darkMode ? 'bg-purple-400/10' : 'bg-purple-100',
      demoLink: '#',
      githubLink: '#'
    },
    {
      id: 3,
      title: 'Hybrid Quantum-Classical Neural Network',
      subtitle: 'Quantum Machine Learning Research',
      description: 'Novel hybrid architecture combining quantum circuits with classical CNNs, achieving 87.4% accuracy on MNIST dataset with quantum advantage.',
      longDescription: 'Pioneered research in quantum machine learning by developing a hybrid neural network that leverages quantum computing principles. The system demonstrates quantum advantage in specific computational tasks while maintaining practical applicability.',
      technologies: ['PyTorch', 'PennyLane', 'Qiskit', 'NumPy', 'Matplotlib'],
      features: [
        '4-qubit quantum circuit integration',
        '87.4% MNIST classification accuracy',
        'Quantum-classical hybrid architecture',
        'Quantum advantage demonstration',
        'Research-grade implementation'
      ],
      icon: Atom,
      color: 'from-green-500 to-teal-500',
      accentColor: darkMode ? 'text-green-400' : 'text-green-600',
      bgColor: darkMode ? 'bg-green-400/10' : 'bg-green-100',
      demoLink: '#',
      githubLink: '#'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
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
            <Eye className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              Featured Projects
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Innovation in Action
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Explore my journey through cutting-edge technology projects that push boundaries and create meaningful impact.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`group relative p-8 rounded-3xl ${
                darkMode 
                  ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                  : 'bg-white/80 backdrop-blur-md border border-black/10'
              } hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden`}
              initial={{ opacity: 0, y: 50, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
            >
              {/* Background Gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                initial={{ scale: 0, borderRadius: '100%' }}
                whileHover={{ scale: 1, borderRadius: '1.5rem' }}
                transition={{ duration: 0.5 }}
              />
              
              <div className="relative z-10">
                {/* Project Icon */}
                <motion.div
                  className={`w-20 h-20 ${project.bgColor} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <project.icon className={`w-10 h-10 ${project.accentColor}`} />
                </motion.div>
                
                <h3 className={`text-2xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                
                <p className={`text-sm font-medium mb-4 ${project.accentColor} uppercase tracking-wider`}>
                  {project.subtitle}
                </p>
                
                <p className={`text-base leading-relaxed mb-6 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        darkMode
                          ? 'bg-white/10 text-gray-300'
                          : 'bg-black/10 text-gray-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      darkMode ? 'bg-white/10 text-gray-300' : 'bg-black/10 text-gray-700'
                    }`}>
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <motion.a
                    href={project.demoLink}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium text-sm ${
                      darkMode
                        ? 'bg-white/10 text-white hover:bg-white/20'
                        : 'bg-black/10 text-gray-900 hover:bg-black/20'
                    } transition-colors duration-300`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Demo</span>
                  </motion.a>
                  
                  <motion.a
                    href={project.githubLink}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium text-sm border ${
                      darkMode
                        ? 'border-white/20 text-white hover:bg-white/10'
                        : 'border-black/20 text-gray-900 hover:bg-black/10'
                    } transition-colors duration-300`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </motion.a>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  className={`absolute top-6 right-6 w-3 h-3 rounded-full ${project.color.split(' ')[1].replace('to-', 'bg-')} opacity-60`}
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

        {/* Expanded Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-8 ${
                  darkMode 
                    ? 'bg-gray-900/95 border border-white/20' 
                    : 'bg-white/95 border border-black/20'
                } backdrop-blur-md`}
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject);
                  if (!project) return null;

                  return (
                    <div>
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className={`text-3xl font-bold mb-2 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            {project.title}
                          </h3>
                          <p className={`text-lg ${project.accentColor} uppercase tracking-wider font-medium`}>
                            {project.subtitle}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className={`p-2 rounded-full ${
                            darkMode
                              ? 'hover:bg-white/10 text-gray-400 hover:text-white'
                              : 'hover:bg-black/10 text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          ×
                        </button>
                      </div>

                      <p className={`text-lg leading-relaxed mb-8 ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {project.longDescription}
                      </p>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className={`text-xl font-bold mb-4 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            Key Features
                          </h4>
                          <ul className="space-y-3">
                            {project.features.map((feature, index) => (
                              <li key={index} className={`flex items-start space-x-3 ${
                                darkMode ? 'text-gray-300' : 'text-gray-700'
                              }`}>
                                <div className={`w-2 h-2 rounded-full mt-2 ${project.color.split(' ')[1].replace('to-', 'bg-')}`} />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className={`text-xl font-bold mb-4 ${
                            darkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech, index) => (
                              <span
                                key={index}
                                className={`px-4 py-2 text-sm font-medium rounded-xl ${
                                  darkMode
                                    ? 'bg-white/10 text-gray-300'
                                    : 'bg-black/10 text-gray-700'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;