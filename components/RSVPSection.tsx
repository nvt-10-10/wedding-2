
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Users, MessageSquare, Sparkles } from 'lucide-react';
import { Wish } from '../types';
import { generateBlessing } from '../services/geminiService';

interface RSVPSectionProps {
  wishes: Wish[];
  onWishSubmit: (wish: Wish) => void;
}

const RSVPSection: React.FC<RSVPSectionProps> = ({ wishes, onWishSubmit }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendees, setAttendees] = useState(1);
  const [status, setStatus] = useState<'Coming' | 'Thinking' | 'Regretfully Decline'>('Coming');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newWish: Wish = {
        id: Date.now().toString(),
        name,
        message,
        attendees,
        status,
        timestamp: new Date()
      };
      
      onWishSubmit(newWish);
      setName('');
      setMessage('');
      setAttendees(1);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleAISuggestion = async () => {
    if (!name) {
      alert("Please enter your name first!");
      return;
    }
    setIsGenerating(true);
    const aiWish = await generateBlessing(name);
    setMessage(aiWish);
    setIsGenerating(false);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* RSVP Form */}
        <div>
          <h2 className="font-script text-4xl text-pink-400 mb-2">RSVP</h2>
          <h3 className="font-serif text-3xl mb-8 text-[#4A4A48]">Confirm Attendance</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold">Your Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border-b-2 border-gray-100 focus:border-pink-200 outline-none transition-colors font-serif text-lg bg-transparent"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold">Will you attend?</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Coming', 'Thinking', 'Regretfully Decline'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`px-2 py-3 rounded-lg text-xs tracking-tighter transition-all ${status === s ? 'bg-pink-100 text-pink-600 border border-pink-200 shadow-sm' : 'bg-gray-50 text-gray-400 border border-transparent'}`}
                  >
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {status !== 'Regretfully Decline' && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold flex items-center gap-2">
                  <Users size={14} /> Number of Guests
                </label>
                <select 
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  className="w-full px-4 py-3 border-b-2 border-gray-100 focus:border-pink-200 outline-none bg-transparent"
                >
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>)}
                </select>
              </div>
            )}

            <div>
              <div className="flex justify-between items-end mb-2">
                <label className="block text-xs uppercase tracking-widest text-gray-400 font-semibold flex items-center gap-2">
                  <MessageSquare size={14} /> Wish for the Couple
                </label>
                <button 
                  type="button" 
                  onClick={handleAISuggestion}
                  disabled={isGenerating}
                  className="text-xs text-[#D4AF37] hover:text-pink-400 transition-colors flex items-center gap-1 font-medium"
                >
                  <Sparkles size={14} /> {isGenerating ? 'GENIE IS THINKING...' : 'AI SUGGESTION'}
                </button>
              </div>
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-pink-200 outline-none h-32 transition-colors font-serif italic text-lg resize-none"
                placeholder="Share your blessings here..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#4A4A48] text-white rounded-xl tracking-[0.2em] font-medium hover:bg-black transition-all flex items-center justify-center gap-3 shadow-lg disabled:opacity-50"
            >
              {isSubmitting ? 'SENDING...' : (
                <>
                  SEND RSVP & WISHES
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Wish Wall */}
        <div className="flex flex-col h-full">
          <h2 className="font-script text-4xl text-[#D4AF37] mb-2">Wishes</h2>
          <h3 className="font-serif text-3xl mb-8 text-[#4A4A48]">From Loved Ones</h3>
          
          <div className="flex-1 space-y-4 max-h-[600px] overflow-y-auto no-scrollbar pr-2">
            <AnimatePresence initial={false}>
              {wishes.length === 0 ? (
                <p className="text-gray-400 italic font-serif text-center mt-20">Be the first to share your blessing...</p>
              ) : (
                wishes.map((w) => (
                  <motion.div
                    key={w.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-6 bg-pink-50/30 rounded-2xl border border-pink-100/50 shadow-sm"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 bg-[#D4AF37] text-white flex items-center justify-center rounded-full font-serif font-bold text-lg">
                        {w.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700">{w.name}</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                          {w.timestamp.toLocaleDateString()} &bull; {w.status}
                        </p>
                      </div>
                    </div>
                    <p className="font-serif italic text-gray-600 leading-relaxed text-lg">"{w.message}"</p>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RSVPSection;
