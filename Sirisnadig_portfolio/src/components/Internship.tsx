import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle, Cpu, Camera, Settings } from 'lucide-react';

interface InternshipProps {
  darkMode: boolean;
}

const Internship: React.FC<InternshipProps> = ({ darkMode }) => {
  const experiences = [
    {
      title: 'Robotics Intern',
      company: 'Comedkares',
      location: 'Bengaluru, India',
      duration: 'Summer 2024',
      type: 'Internship',
      description: 'Developed autonomous robotics solutions using cutting-edge computer vision and embedded systems.',
      achievements: [
        'Built autonomous robots using Raspberry Pi and Arduino',
        'Implemented OpenCV-based object detection for navigation',
        'Used Python and Linux for real-time control systems',
        'Designed edge detection algorithms for obstacle avoidance'
      ],
      technologies: ['Python', 'OpenCV', 'Raspberry Pi', 'Arduino', 'Linux', 'Computer Vision'],
      icon: Cpu,
      color: 'from-blue-500 to-purple-500',
      accentColor: darkMode ? 'text-blue-400' : 'text-blue-600'
    }
  ];

  const skills = [
    { name: 'Computer Vision', icon: Camera, level: 90 },
    { name: 'Embedded Systems', icon: Cpu, level: 85 },
    { name: 'Python Development', icon: Settings, level: 95 },
    { name: 'Autonomous Systems', icon: Briefcase, level: 80 }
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
            <Briefcase className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              Professional Journey
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Experience & Growth
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Building practical skills through hands-on experience in robotics, AI, and autonomous systems development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${
            darkMode ? 'bg-gradient-to-b from-cyan-400 to-purple-400' : 'bg-gradient-to-b from-purple-600 to-blue-600'
          }`} />

          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              className="relative pl-20 pb-16"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline Dot */}
              <motion.div
                className={`absolute left-6 top-0 w-5 h-5 rounded-full bg-gradient-to-r ${experience.color} border-4 ${
                  darkMode ? 'border-gray-900' : 'border-white'
                } shadow-lg`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2 }}
              />

              {/* Content Card */}
              <motion.div
                className={`${
                  darkMode 
                    ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                    : 'bg-white/80 backdrop-blur-md border border-black/10'
                } rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500`}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className={`text-2xl font-bold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {experience.title}
                    </h3>
                    <p className={`text-xl font-semibold mb-2 ${experience.accentColor}`}>
                      {experience.company}
                    </p>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className={`flex items-center space-x-1 ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        <MapPin className="w-4 h-4" />
                        <span>{experience.location}</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        <Calendar className="w-4 h-4" />
                        <span>{experience.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${experience.color} rounded-2xl flex items-center justify-center`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <experience.icon className="w-8 h-8 text-white" />
                  </motion.div>
                </div>

                <p className={`text-lg leading-relaxed mb-6 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {experience.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className={`text-lg font-semibold mb-4 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Key Achievements
                  </h4>
                  <div className="space-y-3">
                    {experience.achievements.map((achievement, achievementIndex) => (
                      <motion.div
                        key={achievementIndex}
                        className={`flex items-start space-x-3 ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: achievementIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className={`w-5 h-5 mt-0.5 ${experience.accentColor} flex-shrink-0`} />
                        <span>{achievement}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className={`text-lg font-semibold mb-4 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {experience.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        className={`px-4 py-2 text-sm font-medium rounded-xl ${
                          darkMode
                            ? 'bg-white/10 text-gray-300'
                            : 'bg-black/10 text-gray-700'
                        }`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Skills Gained */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className={`text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Skills Developed
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-2xl ${
                  darkMode 
                    ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                    : 'bg-white/80 backdrop-blur-md border border-black/10'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <skill.icon className={`w-6 h-6 ${
                      darkMode ? 'text-cyan-400' : 'text-purple-600'
                    }`} />
                    <span className={`text-lg font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {skill.name}
                    </span>
                  </div>
                  <span className={`text-sm font-medium ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {skill.level}%
                  </span>
                </div>
                
                <div className={`w-full h-2 rounded-full ${
                  darkMode ? 'bg-white/10' : 'bg-black/10'
                }`}>
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      darkMode 
                        ? 'from-cyan-400 to-blue-400' 
                        : 'from-purple-600 to-blue-600'
                    }`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    viewport={{ once: true }}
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

export default Internship;