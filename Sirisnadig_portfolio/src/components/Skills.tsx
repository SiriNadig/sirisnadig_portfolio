import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls } from '@react-three/drei';
import { 
  Code, Database, Brain, Shield, BarChart3, Palette, 
  Server, Globe, Cpu, Camera, Settings, Lock
} from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: [
      { name: 'Python', level: 95, color: '#3776ab' },
      { name: 'SQL', level: 85, color: '#336791' },
      { name: 'MATLAB', level: 80, color: '#e16737' },
      { name: 'JavaScript', level: 75, color: '#f7df1e' },
      { name: 'TypeScript', level: 70, color: '#3178c6' }
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    skills: [
      { name: 'TensorFlow', level: 90, color: '#ff6f00' },
      { name: 'PyTorch', level: 88, color: '#ee4c2c' },
      { name: 'Scikit-learn', level: 85, color: '#f7931e' },
      { name: 'CNN', level: 82, color: '#4285f4' },
      { name: 'NumPy', level: 95, color: '#013243' },
      { name: 'Pandas', level: 90, color: '#150458' }
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Data Visualization',
    icon: BarChart3,
    skills: [
      { name: 'Tableau', level: 85, color: '#e97627' },
      { name: 'Excel', level: 90, color: '#217346' },
      { name: 'Matplotlib', level: 80, color: '#11557c' },
      { name: 'Seaborn', level: 75, color: '#3776ab' },
      { name: 'Chart.js', level: 70, color: '#ff6384' }
    ],
    color: 'from-green-500 to-teal-500'
  },
  {
    title: 'Security & Systems',
    icon: Shield,
    skills: [
      { name: 'IAM', level: 80, color: '#ff9900' },
      { name: 'OAuth 2.0', level: 75, color: '#4285f4' },
      { name: 'RBAC', level: 78, color: '#34a853' },
      { name: 'SSO', level: 72, color: '#ea4335' },
      { name: 'Network Protocols', level: 70, color: '#fbbc04' }
    ],
    color: 'from-orange-500 to-red-500'
  }
];

// 3D Skill Sphere Component
const SkillSphere: React.FC<{ position: [number, number, number]; skill: any; darkMode: boolean }> = ({ 
  position, skill, darkMode 
}) => {
  const meshRef = useRef<any>();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color={skill.color} 
          transparent 
          opacity={0.7}
          emissive={skill.color}
          emissiveIntensity={0.2}
        />
      </mesh>
      <Text
        position={[0, -1, 0]}
        fontSize={0.3}
        color={darkMode ? '#ffffff' : '#000000'}
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  );
};

const Skills3D: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const allSkills = skillCategories.flatMap(category => category.skills);
  
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      
      {allSkills.map((skill, index) => {
        const angle = (index / allSkills.length) * Math.PI * 2;
        const radius = 4;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (Math.random() - 0.5) * 3;
        
        return (
          <SkillSphere
            key={skill.name}
            position={[x, y, z]}
            skill={skill}
            darkMode={darkMode}
          />
        );
      })}
    </Canvas>
  );
};

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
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
            <Settings className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              Technical Expertise
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            A comprehensive toolkit spanning AI, data science, web development, and security systems.
          </p>
        </motion.div>

        {/* 3D Skills Visualization */}
        <motion.div
          className="h-96 mb-20 rounded-3xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Skills3D darkMode={darkMode} />
        </motion.div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className={`p-8 rounded-3xl ${
                darkMode 
                  ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                  : 'bg-white/80 backdrop-blur-md border border-black/10'
              } hover:shadow-2xl transition-all duration-500`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-4 mb-8">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className={`text-2xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="relative"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-lg font-medium ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {skill.name}
                      </span>
                      <span className={`text-sm font-medium ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className={`w-full h-3 rounded-full ${
                      darkMode ? 'bg-white/10' : 'bg-black/10'
                    } overflow-hidden`}>
                      <motion.div
                        className="h-full rounded-full relative overflow-hidden"
                        style={{ backgroundColor: skill.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white/20"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: skillIndex * 0.2
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Grid */}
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
            Additional Expertise
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'React.js', icon: Globe },
              { name: 'Node.js', icon: Server },
              { name: 'OpenCV', icon: Camera },
              { name: 'Docker', icon: Cpu },
              { name: 'Git', icon: Code },
              { name: 'AWS', icon: Database },
              { name: 'MongoDB', icon: Database },
              { name: 'PostgreSQL', icon: Database },
              { name: 'Linux', icon: Settings },
              { name: 'Figma', icon: Palette },
              { name: 'Supabase', icon: Database },
              { name: 'Tailwind', icon: Palette }
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                className={`p-4 rounded-2xl text-center ${
                  darkMode 
                    ? 'bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10' 
                    : 'bg-white/80 backdrop-blur-md border border-black/10 hover:bg-black/10'
                } transition-all duration-300 cursor-pointer group`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <skill.icon className={`w-8 h-8 mx-auto mb-3 ${
                  darkMode ? 'text-cyan-400 group-hover:text-cyan-300' : 'text-purple-600 group-hover:text-purple-500'
                } transition-colors`} />
                <span className={`text-sm font-medium ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;