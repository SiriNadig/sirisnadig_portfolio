import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, ExternalLink, MessageCircle, MapPin, Phone, Heart } from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/sirisnadig',
      color: 'hover:text-gray-600 dark:hover:text-gray-300'
    },
    {
      name: 'Medium',
      icon: ExternalLink,
      url: 'https://medium.com/@sirisnadig',
      color: 'hover:text-green-600 dark:hover:text-green-400'
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:siri@example.com',
      color: 'hover:text-blue-600 dark:hover:text-blue-400'
    }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bengaluru, India',
      color: 'text-red-500'
    },
    {
      icon: Phone,
      label: 'Availability',
      value: 'Open to opportunities',
      color: 'text-green-500'
    },
    {
      icon: MessageCircle,
      label: 'Response Time',
      value: 'Within 24 hours',
      color: 'text-blue-500'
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
            <MessageCircle className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-purple-600'}`} />
            <span className={`text-sm font-medium tracking-wider uppercase ${
              darkMode ? 'text-cyan-300' : 'text-purple-700'
            }`}>
              Let's Connect
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          
          <p className={`text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Ready to collaborate on something amazing? I'm always excited to discuss new opportunities, 
            innovative projects, and ways we can build intelligent systems together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className={`${
              darkMode 
                ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                : 'bg-white/80 backdrop-blur-md border border-black/10'
            } rounded-3xl p-8 hover:shadow-2xl transition-all duration-500`}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${
                darkMode ? 'from-cyan-500 to-blue-500' : 'from-purple-600 to-blue-600'
              } flex items-center justify-center mb-6`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Send className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className={`text-2xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Send me a message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-xl border ${
                    darkMode
                      ? 'bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-cyan-400'
                      : 'bg-white/50 border-black/20 text-gray-900 placeholder-gray-500 focus:border-purple-600'
                  } focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                  placeholder="Enter your full name"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-xl border ${
                    darkMode
                      ? 'bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-cyan-400'
                      : 'bg-white/50 border-black/20 text-gray-900 placeholder-gray-500 focus:border-purple-600'
                  } focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300`}
                  placeholder="your@email.com"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    darkMode
                      ? 'bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-cyan-400'
                      : 'bg-white/50 border-black/20 text-gray-900 placeholder-gray-500 focus:border-purple-600'
                  } focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 resize-none`}
                  placeholder="Tell me about your project, collaboration ideas, or just say hello!"
                />
              </motion.div>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  darkMode
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-400 hover:to-blue-400'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500'
                } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl`}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className={`p-6 rounded-2xl ${
                    darkMode 
                      ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                      : 'bg-white/80 backdrop-blur-md border border-black/10'
                  } hover:shadow-lg transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.01, y: -2 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl ${info.color} bg-opacity-20 flex items-center justify-center`}>
                      <info.icon className={`w-6 h-6 ${info.color}`} />
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {info.label}
                      </h4>
                      <p className={`${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className={`p-8 rounded-3xl ${
                darkMode 
                  ? 'bg-white/5 backdrop-blur-md border border-white/10' 
                  : 'bg-white/80 backdrop-blur-md border border-black/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className={`text-2xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Connect with me
              </h3>
              
              <div className="space-y-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-4 p-4 rounded-xl ${
                      darkMode
                        ? 'hover:bg-white/10 text-gray-300'
                        : 'hover:bg-black/10 text-gray-700'
                    } transition-all duration-300 group`}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <link.icon className={`w-6 h-6 ${link.color} transition-colors group-hover:scale-110`} />
                    <span className="text-lg font-medium">{link.name}</span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pt-12 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className={`text-lg ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Let's build something intelligent together{' '}
            <motion.span
              className="inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💡
            </motion.span>
          </p>
          <motion.p
            className={`text-sm mt-4 flex items-center justify-center space-x-2 ${
              darkMode ? 'text-gray-500' : 'text-gray-500'
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>by Siri S Nadig</span>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;