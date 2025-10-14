import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <motion.section 
      className="text-center px-5 py-24 md:py-32 bg-[radial-gradient(circle_at_center,rgba(80,200,120,0.05)_0%,transparent_70%)] pt-20 md:pt-0"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.p 
        className="text-2xl md:text-4xl lg:text-5xl text-white/90 max-w-4xl mx-auto leading-relaxed font-bold"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        🚀 Impulsamos el crecimiento de tu negocio mediante soluciones de IA y estrategias de marketing personalizadas. 🚀
      </motion.p>
    </motion.section>
  );
};

export default Hero;