
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const HeartOverlay: React.FC = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 30,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
      rotation: Math.random() * 360,
      color: ['#FCE4EC', '#F8BBD0', '#F48FB1', '#FFCDD2'][Math.floor(Math.random() * 4)]
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[200] overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: -50, opacity: 0, rotate: heart.rotation, scale: 0.5 }}
          animate={{ 
            y: '110vh', 
            opacity: [0, 0.8, 0.8, 0],
            rotate: heart.rotation + 360,
            scale: [0.5, 1, 1, 0.5]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            width: heart.size,
            height: heart.size,
          }}
        >
          <svg viewBox="0 0 24 24" fill={heart.color} className="w-full h-full drop-shadow-sm">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default HeartOverlay;
