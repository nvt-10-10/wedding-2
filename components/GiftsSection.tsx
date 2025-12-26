
import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Copy, CreditCard } from 'lucide-react';

const GiftsSection: React.FC = () => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Copied: ${text}`);
  };

  return (
    <section className="py-24 px-6 bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto text-center">
        <Gift className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
        <h2 className="font-script text-4xl text-pink-400 mb-2">Wedding Gift</h2>
        <h3 className="font-serif text-3xl mb-8 text-[#4A4A48]">Love & Support</h3>
        <p className="max-w-xl mx-auto text-gray-500 mb-12 italic">
          Your presence at our wedding is the greatest gift of all. However, if you wish to give a gift, we will gratefully accept any contribution towards our new life together.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Groom's Gift */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 bg-white rounded-3xl shadow-xl border border-pink-50 flex flex-col items-center"
          >
            <h4 className="font-serif text-2xl mb-6 text-[#4A4A48]">Gift for the Groom</h4>
            <div className="w-48 h-48 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center overflow-hidden border-4 border-[#FAF9F6]">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=AccountNameJamesAlexanderBankXYZ" alt="Groom QR" className="w-full h-full p-2" />
            </div>
            <div className="text-left w-full space-y-2">
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Bank Name</span>
                <span className="font-semibold text-gray-700">Celestial Bank</span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Account No</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700 font-mono">1234-567-890</span>
                  <button onClick={() => copyToClipboard('1234567890')} className="text-pink-300 hover:text-pink-500"><Copy size={14}/></button>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Holder</span>
                <span className="font-semibold text-gray-700">James Alexander</span>
              </div>
            </div>
          </motion.div>

          {/* Bride's Gift */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 bg-white rounded-3xl shadow-xl border border-pink-50 flex flex-col items-center"
          >
            <h4 className="font-serif text-2xl mb-6 text-[#4A4A48]">Gift for the Bride</h4>
            <div className="w-48 h-48 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center overflow-hidden border-4 border-[#FAF9F6]">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=AccountNameSarahCatherineBankXYZ" alt="Bride QR" className="w-full h-full p-2" />
            </div>
            <div className="text-left w-full space-y-2">
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Bank Name</span>
                <span className="font-semibold text-gray-700">Rose Petal Bank</span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Account No</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700 font-mono">9876-543-210</span>
                  <button onClick={() => copyToClipboard('9876543210')} className="text-pink-300 hover:text-pink-500"><Copy size={14}/></button>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-400 uppercase tracking-widest text-[10px]">Holder</span>
                <span className="font-semibold text-gray-700">Sarah Catherine</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GiftsSection;
