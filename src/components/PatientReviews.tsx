"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Aarti Patel',
    text: 'Very gentle treatment and beautiful clinic. Dr. Rajal explained everything clearly. The implant process was completely pain-free.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Suresh Desai',
    text: 'I was always afraid of dentists until I visited ToothLuxe. The laser technology is amazing and the staff is very welcoming.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Mehvish Khan',
    text: 'Best smile design clinic in Gandhinagar! My veneers look so natural. Highly recommend them for cosmetic work.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Rahul Sharma',
    text: 'Extremely professional environment. The sterilization protocols made me feel very safe during my root canal treatment.',
    rating: 5,
  },
];

const PatientReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 100 : -100,
        opacity: 0,
        scale: 0.95,
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 100 : -100,
        opacity: 0,
        scale: 0.95,
      };
    }
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[2.5rem] font-playfair text-foreground mb-4">What Our Patients Say</h2>
            <div className="flex items-center justify-center gap-4 text-accent my-6 opacity-90 text-xl before:content-[''] before:h-px before:bg-accent before:flex-1 before:max-w-[60px] before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">✦</div>
          </motion.div>
        </div>

        <div className="flex items-center justify-center gap-4 max-w-[900px] mx-auto min-h-[400px]">
          <button className="hidden md:flex bg-white border border-surface rounded-full w-12 h-12 items-center justify-center text-muted-foreground shadow-sm transition-all duration-150 z-10 hover:bg-primary hover:text-white hover:border-primary hover:scale-105" onClick={handlePrev} aria-label="Previous Review">
            <ChevronLeft size={24} />
          </button>
          
          <div className="relative w-full max-w-[700px] h-[350px] perspective-[1000px] flex items-center justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 }
                }}
                className="absolute bg-surface rounded-[1.5rem] p-8 md:px-8 md:py-12 w-[90%] max-w-[600px] flex flex-col items-center text-center shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] border border-black/5"
              >
                <div className="mb-4 opacity-20">
                  <Quote size={40} className="text-primary" />
                </div>
                
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: reviews[currentIndex].rating }).map((_, i) => (
                    <Star key={`star-${i}`} size={20} fill="#C8A96A" color="#C8A96A" />
                  ))}
                </div>
                
                <p className="font-playfair text-xl md:text-[1.5rem] leading-relaxed text-foreground italic mb-8">"{reviews[currentIndex].text}"</p>
                
                <div className="flex flex-col items-center gap-3 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-xl">
                    {reviews[currentIndex].name.charAt(0)}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">{reviews[currentIndex].name}</h4>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="hidden md:flex bg-white border border-surface rounded-full w-12 h-12 items-center justify-center text-muted-foreground shadow-sm transition-all duration-150 z-10 hover:bg-primary hover:text-white hover:border-primary hover:scale-105" onClick={handleNext} aria-label="Next Review">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-4">
          {reviews.map((review, idx) => (
            <button
              key={`dot-${review.id}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-150 p-0 ${idx === currentIndex ? 'bg-accent border-accent scale-125' : 'bg-surface border border-black/10'}`}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatientReviews;
