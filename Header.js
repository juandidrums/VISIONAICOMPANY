import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Header = ({ onContactClick, showHeader }) => {
  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const variants = {
    visible: { 
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    hidden: { 
      y: -100,
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <motion.header 
      className="relative z-10 px-4 md:px-12 py-2 md:py-5 flex justify-between items-center bg-black/80 backdrop-blur-xl border-b border-green-400/20 fixed w-full top-0"
      variants={variants}
      animate={showHeader ? "visible" : "hidden"}
      initial="visible"
    >
      {/* Logo left */}
      <motion.div 
        className="flex items-center cursor-pointer flex-1 justify-start"
        onClick={handleHomeClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Logo />
      </motion.div>

      {/* Título center - Oculto en mobile para espacio, visible y grande en desktop */}
      <motion.div 
        className="hidden md:flex justify-center flex-1 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.h1 
          className="text-[30px] lg:text-[45px] xl:text-[50px] text-white font-bold leading-tight text-center tracking-widest px-2 whitespace-nowrap overflow-hidden"
          whileHover={{ scale: 1.01 }}
        >
          Impulsa tu Negocio con <span className="text-green-400 [text-shadow:_0_0_20px_rgba(80,200,120,0.5)]">Inteligencia Artificial</span>
        </motion.h1>
      </motion.div>

      {/* Mobile título alternativo - Versión achicada para screens pequeños */}
      <motion.div 
        className="md:hidden flex justify-center flex-1 px-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.h1 
          className="text-sm text-white font-bold leading-tight text-center tracking-tight whitespace-nowrap"
          whileHover={{ scale: 1.02 }}
        >
          Impulsa tu Negocio con <span className="text-green-400 [text-shadow:_0_0_20px_rgba(80,200,120,0.5)]">IA</span>
        </motion.h1>
      </motion.div>

      {/* Botón right */}
      <motion.div 
        className="flex items-center justify-end flex-1"
      >
        <motion.button 
          onClick={onContactClick}
          className="px-4 md:px-8 py-2 md:py-3 bg-transparent text-green-400 border-2 border-green-400 rounded-full cursor-pointer font-semibold text-xs md:text-sm uppercase tracking-wide transition-all duration-300 hover:bg-green-400 hover:text-black hover:shadow-[0_0_20px_rgba(80,200,120,0.6)] hover:-translate-y-0.5"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Contáctanos
        </motion.button>
      </motion.div>
    </motion.header>
  );
};

export default Header;