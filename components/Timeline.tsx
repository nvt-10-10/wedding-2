
import React from 'react';
import { motion } from 'framer-motion';
import { Milestone } from '../types';

interface TimelineProps {
  milestones: Milestone[];
}

const Timeline: React.FC<TimelineProps> = ({ milestones }) => {
  return (
    <section className="py-24 px-6 bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-script text-4xl text-pink-400 mb-2">Our Story</h2>
          <h3 className="font-serif text-3xl tracking-widest uppercase text-[#4A4A48]">Journey Together</h3>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-pink-100 -translate-x-1/2 hidden md:block" />

          {milestones.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center mb-24 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Dot */}
              <div className="absolute left-1/2 top-0 md:top-1/2 w-4 h-4 bg-[#D4AF37] rounded-full -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block" />

              {/* Content */}
              <div className="w-full md:w-1/2 px-8 text-center md:text-left">
                <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start'}`}>
                  <span className="font-serif text-4xl text-pink-200 mb-2">{m.year}</span>
                  <h4 className="font-serif text-2xl font-semibold mb-4 text-[#4A4A48]">{m.title}</h4>
                  <p className="text-gray-500 leading-relaxed mb-6">{m.description}</p>
                </div>
              </div>

              {/* Image */}
              <div className="w-full md:w-1/2 px-8 mt-6 md:mt-0">
                <div className="rounded-lg overflow-hidden shadow-lg border-4 border-white aspect-[4/3]">
                  <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
