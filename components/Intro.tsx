
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface IntroProps {
  onOpen: () => void;
}

const Intro: React.FC<IntroProps> = ({ onOpen }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#FAF9F6] flex flex-col items-center justify-center text-center px-6"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="mb-8 relative">
           <Heart className="w-16 h-16 text-pink-300 mx-auto fill-pink-300" />
           <motion.div 
             animate={{ scale: [1, 1.2, 1] }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="absolute inset-0 bg-pink-200/30 rounded-full filter blur-xl" 
           />
        </div>
        
        <p className="font-serif text-lg tracking-[0.2em] text-[#7D7D7A] mb-2">YOU ARE INVITED TO THE WEDDING OF</p>
        <h1 className="font-serif text-5xl md:text-6xl text-[#4A4A48] font-light mb-12 italic">James & Sarah</h1>
        
        <button
          onClick={onOpen}
          className="px-8 py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-white transition-all duration-300 tracking-widest text-sm flex items-center gap-2 group mx-auto"
        >
          OPEN INVITATION
          <Heart className="w-4 h-4 group-hover:fill-current transition-colors" />
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Intro;
