
import React from 'react';
import { motion } from 'framer-motion';

const BrideGroom: React.FC = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Groom */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="text-center"
        >
          <div className="relative w-64 h-80 mx-auto mb-8 rounded-t-full overflow-hidden border-8 border-pink-50 shadow-xl">
            <img src="https://picsum.photos/seed/groom/800/1000" alt="The Groom" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-serif text-4xl mb-2 text-[#4A4A48]">James Alexander</h3>
          <p className="text-sm tracking-widest text-[#D4AF37] mb-4 font-medium">THE GROOM</p>
          <p className="max-w-xs mx-auto text-gray-500 italic leading-relaxed">
            "An architect by day and an explorer by heart. James found his true north the moment he met Sarah."
          </p>
          <div className="mt-6 flex justify-center gap-4 text-gray-400">
             <span className="text-xs uppercase tracking-tighter">Son of Mr. Robert & Mrs. Elena</span>
          </div>
        </motion.div>

        {/* Bride */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="text-center"
        >
          <div className="relative w-64 h-80 mx-auto mb-8 rounded-t-full overflow-hidden border-8 border-pink-50 shadow-xl">
            <img src="https://picsum.photos/seed/bride/800/1000" alt="The Bride" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-serif text-4xl mb-2 text-[#4A4A48]">Sarah Catherine</h3>
          <p className="text-sm tracking-widest text-[#D4AF37] mb-4 font-medium">THE BRIDE</p>
          <p className="max-w-xs mx-auto text-gray-500 italic leading-relaxed">
            "A pianist with a soul that dances to the rhythm of life. Sarah knew she found her harmony in James."
          </p>
          <div className="mt-6 flex justify-center gap-4 text-gray-400">
             <span className="text-xs uppercase tracking-tighter">Daughter of Mr. David & Mrs. Martha</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrideGroom;
