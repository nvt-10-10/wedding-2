
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

interface WeddingInfoProps {
  date: Date;
  venue: {
    name: string;
    address: string;
    mapUrl: string;
  };
}

const WeddingInfo: React.FC<WeddingInfoProps> = ({ date, venue }) => {
  const formattedDate = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-pink-50/50 rounded-3xl overflow-hidden shadow-inner">
          <div className="p-12 flex flex-col justify-center">
            <h2 className="font-script text-4xl text-pink-400 mb-4">Save the Date</h2>
            <h3 className="font-serif text-3xl mb-8 text-[#4A4A48]">Wedding Celebration</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-pink-300">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#4A4A48] mb-1 uppercase tracking-widest text-sm">Date</p>
                  <p className="text-gray-600 font-serif text-xl">{formattedDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-pink-300">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#4A4A48] mb-1 uppercase tracking-widest text-sm">Time</p>
                  <p className="text-gray-600 font-serif text-xl">Reception starts at {time}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-pink-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#4A4A48] mb-1 uppercase tracking-widest text-sm">Venue</p>
                  <p className="text-gray-600 font-serif text-xl mb-4">{venue.name}</p>
                  <p className="text-sm text-gray-500 mb-6 italic">{venue.address}</p>
                  <a 
                    href={venue.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-[#D4AF37] text-white rounded-full text-sm tracking-widest hover:bg-[#B8962F] transition-colors shadow-md"
                  >
                    VIEW ON GOOGLE MAPS
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative min-h-[400px]">
            <img 
              src="https://picsum.photos/seed/venue/1200/1000" 
              alt="Venue" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingInfo;
