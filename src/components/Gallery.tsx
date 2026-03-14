"use client";
import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  { id: 1, src: '/images/reception.png', alt: 'Luxurious Reception Area', label: 'Reception' },
  { id: 2, src: '/images/hero.png', alt: 'Modern Dental Chair', label: 'Treatment Room' },
  { id: 3, src: '/images/doctor.png', alt: 'Advanced Equipment', label: 'Doctor Profile' },
  { id: 4, src: '/images/smile_after.png', alt: 'Patient Results', label: 'Cosmetic Dentistry' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const }
  },
};

const Gallery = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-[2.5rem] font-playfair text-foreground mb-4">Clinic Gallery</h2>
            <div className="flex items-center justify-center gap-4 text-accent my-6 opacity-90 text-xl before:content-[''] before:h-px before:bg-accent before:flex-1 before:max-w-[60px] before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">✦</div>
            <p className="text-lg text-muted-foreground max-w-[600px] mx-auto mb-12">
              Take a tour of our state-of-the-art facility designed for your comfort.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {galleryImages.map((image) => (
            <motion.div key={image.id} className="rounded-[1.5rem] overflow-hidden shadow-sm relative group" variants={itemVariants}>
              <div className="relative w-full pt-[75%] overflow-hidden">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 flex items-end p-6 md:p-8 group-hover:opacity-100">
                  <span className="text-white font-playfair text-2xl font-semibold translate-y-5 transition-transform duration-500 group-hover:translate-y-0">{image.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
