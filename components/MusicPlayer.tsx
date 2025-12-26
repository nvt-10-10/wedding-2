
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-6 right-6 z-[90]"
    >
      <button
        onClick={onToggle}
        className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-pink-100 flex items-center justify-center text-[#D4AF37] hover:scale-110 transition-transform active:scale-95"
      >
        {isPlaying ? (
          <div className="relative">
            <Pause size={20} />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute -inset-2 border border-dashed border-pink-300 rounded-full"
            />
          </div>
        ) : (
          <Play size={20} className="ml-1" />
        )}
      </button>
    </motion.div>
  );
};

export default MusicPlayer;
