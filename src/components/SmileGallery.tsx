"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

const SmileGallery = () => {
  const [position, setPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPosition(Number(e.target.value));
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-surface relative">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[2.5rem] md:text-5xl font-playfair text-foreground mb-4">Real Smile Transformations</h2>
            <div className="flex items-center justify-center gap-4 text-accent my-6 opacity-90 text-xl before:content-[''] before:h-px before:bg-accent before:flex-1 before:max-w-[60px] before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">✦</div>
            <p className="text-lg text-muted-foreground max-w-[600px] mx-auto mb-12">
              Slide to see the difference our advanced cosmetic dentistry can make.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="max-w-[900px] mx-auto rounded-xl overflow-hidden shadow-2xl relative border border-black/5"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-full aspect-[16/10] bg-text overflow-hidden">
            {/* Before Image (Background) */}
            <div className="absolute top-0 left-0 w-full h-full">
              <img 
                src="/images/smile_before.png" 
                alt="Before Dental Treatment" 
                className="w-full h-full object-cover block"
              />
              <span className="absolute top-4 right-4 py-2 px-4 bg-white/90 backdrop-blur-sm rounded-full font-semibold text-sm text-text z-10 shadow-sm uppercase tracking-wider pointer-events-none">Before</span>
            </div>

            {/* After Image (Foreground/Clipped) */}
            <div 
              className="absolute top-0 left-0 w-full h-full will-change-transform" 
              style={{ clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)` }}
            >
              <img 
                src="/images/smile_after.png" 
                alt="After Dental Treatment" 
                className="w-full h-full object-cover block"
              />
              <span className="absolute top-4 left-4 py-2 px-4 bg-white/90 backdrop-blur-sm rounded-full font-semibold text-sm text-text z-10 shadow-sm uppercase tracking-wider pointer-events-none">After</span>
            </div>

            {/* Slider Line & Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white -translate-x-1/2 pointer-events-none z-20 drop-shadow-[0_0_10px_rgba(0,0,0,0.3)]" 
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.2)] text-primary border-2 border-accent/50">
                <MoveHorizontal size={20} className="text-text" />
              </div>
            </div>

            {/* Invisible Range Input */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={position}
              onChange={handleSliderChange}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
              aria-label="Image comparison slider"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SmileGallery;
