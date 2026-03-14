"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, PhoneCall } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-[1000]">
      <div className="relative group">
        <motion.a 
          href="tel:+910000000000" 
          className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-transform duration-300 bg-primary hover:-translate-y-1 hover:scale-105 z-10 relative"
          aria-label="Call Clinic"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
        >
          <PhoneCall size={24} className="md:w-7 md:h-7" />
        </motion.a>
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping -z-10"></span>
      </div>
      
      <div className="relative group">
        <motion.a 
          href="https://wa.me/910000000000" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-transform duration-300 bg-[#25D366] hover:-translate-y-1 hover:scale-105 z-10 relative"
          aria-label="WhatsApp Us"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        >
          <MessageCircle size={24} className="md:w-7 md:h-7" />
        </motion.a>
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping -z-10"></span>
      </div>
    </div>
  );
};

export default FloatingButtons;
