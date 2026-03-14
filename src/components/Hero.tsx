"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  {
    id: 1,
    image: "/images/hero.png",
    badge: "Premium Dental Care",
    title: "Luxury Dentistry for a Confident Smile",
    subtitle: "Advanced dental treatments and personalized care at Toothluxe Dental & Implant Centre, led by Dr. Rajal Raol.",
    trustBadges: ["5000+ Happy Patients", "Certified Implantologist", "Modern Dental Technology"],
  },
  {
    id: 2,
    image: "/images/doctor.png",
    badge: "Expert Solutions",
    title: "Permanent Dental Implant Solutions",
    subtitle: "Restore missing teeth with advanced implant procedures designed for durability, comfort, and natural aesthetics.",
    trustBadges: ["Long-lasting tooth replacement", "CBCT Guided Accuracy"],
  },
  {
    id: 3,
    image: "/images/smile_after.png",
    badge: "Cosmetic Excellence",
    title: "Transform Your Smile with Cosmetic Dentistry",
    subtitle: "From teeth whitening to complete smile design, achieve a confident smile with modern cosmetic dental care.",
    trustBadges: ["Natural looking veneers", "Painless procedures"],
  },
];

const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative w-full h-screen min-h-150 overflow-hidden bg-background">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full h-full"
      >
        <CarouselContent className="h-full ml-0!">
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id} className="relative w-full h-screen overflow-hidden pl-0!">
              {/* Background Image with Slow Zoom */}
              <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                <motion.img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover origin-center"
                  initial={{ scale: 1 }}
                  animate={{ scale: current === index ? 1.05 : 1 }}
                  transition={{ duration: 6, ease: "easeOut" }}
                />
                {/* Soft dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent"></div>

              </div>

              {/* Content */}
              <div className="relative z-10 w-full h-full flex items-center justify-start px-4 sm:px-8 lg:px-12 pt-20">
                <div className="max-w-2xl w-full text-white">
                  <AnimatePresence mode="wait">
                    {current === index && (
                      <motion.div
                        key={`content-${slide.id}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8, staggerChildren: 0.2 }}
                      >
                        <motion.span
                          className="inline-block px-4 py-1.5 border border-accent/50 rounded-full text-accent text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 sm:mb-6 font-poppins bg-black/20 backdrop-blur-sm"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          {slide.badge}
                        </motion.span>

                        <motion.h1
                          className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 drop-shadow-md"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          className="text-base sm:text-lg text-white/90 mb-6 sm:mb-8 font-poppins font-light leading-relaxed max-w-xl drop-shadow-sm"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          {slide.subtitle}
                        </motion.p>

                        <motion.div
                          className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <a href="#appointment" className="w-full sm:w-auto block">
                            <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-base font-medium shadow-[0_10px_20px_rgba(47,111,237,0.3)] transform transition-transform hover:-translate-y-1">
                              <Calendar className="mr-2 h-5 w-5" /> Book Appointment
                            </Button>
                          </a>
                          <a href="tel:+910000000000" className="w-full sm:w-auto block">
                            <Button size="lg" variant="outline" className="w-full border-white/80 text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-primary rounded-full px-8 py-6 text-base font-medium transform transition-transform hover:-translate-y-1">
                              <Phone className="mr-2 h-5 w-5" /> Call Clinic
                            </Button>
                          </a>
                        </motion.div>

                        <motion.div
                          className="flex flex-wrap gap-x-6 gap-y-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.7 }}
                        >
                          {slide.trustBadges.map((badge, bIdx) => (
                            <div key={`badge-${slide.id}-${bIdx}`} className="flex items-center gap-2 text-sm text-white/90 font-medium bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                              <CheckCircle2 className="h-4 w-4 text-accent" />
                              {badge}
                            </div>
                          ))}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom Navigation */}
        <div className="absolute bottom-8 left-0 right-0 md:left-auto md:right-10 flex justify-center md:justify-end items-center gap-4 z-20 px-4">
          <CarouselPrevious className="hidden md:flex static translate-x-0 translate-y-0 h-12 w-12 bg-white/10 border-white/20 text-white hover:bg-accent hover:text-white hover:border-accent transition-colors backdrop-blur-sm" />
          
          <div className="flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={`dot-${slide.id}`}
                className={`transition-all duration-300 rounded-full shadow-sm ${
                  current === index ? "w-8 h-2.5 bg-accent" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/60"
                }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <CarouselNext className="hidden md:flex static translate-x-0 translate-y-0 h-12 w-12 bg-white/10 border-white/20 text-white hover:bg-accent hover:text-white hover:border-accent transition-colors backdrop-blur-sm" />
        </div>
      </Carousel>
    </section>
  );
};

export default Hero;
