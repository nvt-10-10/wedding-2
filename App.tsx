
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Pause, Play, MapPin, Calendar, Clock, Image as ImageIcon, Gift, Send, X } from 'lucide-react';
import { Wish } from './types';
import { MILESTONES, GALLERY_IMAGES, WEDDING_DATE, VENUE, MUSIC_URL } from './constants';
import Intro from './components/Intro';
import MusicPlayer from './components/MusicPlayer';
import BrideGroom from './components/BrideGroom';
import Timeline from './components/Timeline';
import WeddingInfo from './components/WeddingInfo';
import PhotoGallery from './components/PhotoGallery';
import RSVPSection from './components/RSVPSection';
import HeartOverlay from './components/HeartOverlay';
import GiftsSection from './components/GiftsSection';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [showHearts, setShowHearts] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleWishSubmitted = (newWish: Wish) => {
    setWishes(prev => [newWish, ...prev]);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 5000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AnimatePresence>
        {!isOpen && (
          <Intro onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={MUSIC_URL} loop />

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="pb-20"
        >
          <MusicPlayer isPlaying={isPlaying} onToggle={toggleMusic} />
          
          <section id="hero" className="h-screen relative flex items-center justify-center bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url('https://picsum.photos/seed/wedding_hero/1920/1080')` }}>
            <div className="absolute inset-0 bg-black/40" />
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="relative text-center text-white px-4"
            >
              <h2 className="font-script text-5xl md:text-7xl mb-4">The Wedding of</h2>
              <h1 className="font-serif text-6xl md:text-8xl font-bold tracking-widest uppercase mb-6">James & Sarah</h1>
              <p className="font-serif text-xl md:text-2xl tracking-widest">24 OCTOBER 2025</p>
              <div className="mt-8">
                 <Heart className="w-8 h-8 mx-auto animate-pulse text-pink-300" />
              </div>
            </motion.div>
          </section>

          <BrideGroom />
          <Timeline milestones={MILESTONES} />
          <WeddingInfo date={WEDDING_DATE} venue={VENUE} />
          <PhotoGallery images={GALLERY_IMAGES} />
          <RSVPSection wishes={wishes} onWishSubmit={handleWishSubmitted} />
          <GiftsSection />

          <footer className="py-12 bg-white text-center border-t border-pink-50">
            <p className="font-serif text-2xl italic text-[#4A4A48]">See you at the wedding!</p>
            <p className="text-sm text-gray-400 mt-4 uppercase tracking-widest">Made with Love &bull; 2025</p>
          </footer>
        </motion.div>
      )}

      {showHearts && <HeartOverlay />}
    </div>
  );
};

export default App;
