"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DoctorProfile = () => {
  return (
    <section id="doctor" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative rounded-[1.5rem] overflow-hidden shadow-[0_20px_40px_-10px_rgba(47,111,237,0.15)] max-w-[500px] mx-auto before:content-[''] before:absolute before:inset-0 before:rounded-[1.5rem] before:shadow-[inset_0_0_0_1px_rgba(200,169,106,0.3)] before:z-10 before:pointer-events-none group">
              <img 
                src="/images/doctor.png" 
                alt="Dr. Rajal Raol" 
                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute right-5 bottom-5 md:-right-5 md:bottom-8 bg-background p-4 md:px-6 md:py-4 rounded-xl flex items-center gap-4 shadow-lg z-20 border-l-4 border-l-accent">
                <span className="font-playfair text-4xl md:text-[2.5rem] font-bold text-primary leading-none">10+</span>
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider leading-tight">Years<br/>Experience</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="max-w-[600px] mx-auto lg:mx-0"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-xl text-accent uppercase tracking-[0.1em] mb-2 font-poppins">Meet Your Doctor</h2>
            <h3 className="text-5xl text-foreground mb-2 font-playfair font-bold">Dr. Rajal Raol</h3>
            <p className="text-xl text-primary font-medium mb-6">Dental Surgeon & Certified Implantologist</p>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With over a decade of experience in advanced dentistry, Dr. Rajal Raol is dedicated to providing pain-free, world-class dental treatments in a relaxing and luxurious environment.
            </p>

            <ul className="list-none flex flex-col gap-4 mb-8">
              <li className="flex items-start gap-3 text-lg text-foreground font-medium">
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={24} />
                <span>Advanced implant procedures</span>
              </li>
              <li className="flex items-start gap-3 text-lg text-foreground font-medium">
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={24} />
                <span>Modern pain-free treatments</span>
              </li>
              <li className="flex items-start gap-3 text-lg text-foreground font-medium">
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={24} />
                <span>Cosmetic smile designing</span>
              </li>
              <li className="flex items-start gap-3 text-lg text-foreground font-medium">
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={24} />
                <span>Comprehensive full-mouth rehabilitation</span>
              </li>
            </ul>

            <a href="#appointment">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-base tracking-wide shadow-md transition-transform hover:-translate-y-1">
                <UserPlus className="mr-2 h-5 w-5" /> Meet Your Doctor
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DoctorProfile;
