"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Location = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12 items-center">
          <motion.div 
            className="p-8 bg-surface rounded-xl shadow-sm"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block text-sm font-semibold text-accent tracking-[0.1em] mb-2">VISIT US</div>
            <h2 className="font-playfair text-4xl md:text-[2.5rem] text-foreground mb-8">Find Our Premium Clinic</h2>
            
            <div className="flex items-start gap-4 mb-8 pb-8 border-b border-black/5">
              <MapPin size={32} className="text-primary mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-xl mb-2 text-foreground font-semibold">ToothLuxe Dental Care</h3>
                <p className="text-muted-foreground leading-relaxed">
                  102 Kabir Shilp<br/>
                  Opp Landmark<br/>
                  Kudasan, Gandhinagar
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-lg mb-4 text-foreground font-semibold">Clinic Hours</h4>
              <ul className="list-none flex flex-col gap-3">
                <li className="flex justify-between text-muted-foreground font-medium"><span>Mon – Sat</span><span>10:00 AM – 8:00 PM</span></li>
                <li className="flex justify-between text-muted-foreground font-medium"><span>Sunday</span><span className="text-red-500 font-semibold">Closed</span></li>
              </ul>
            </div>

            <a 
              href="https://maps.google.com/?q=102+Kabir+Shilp+Kudasan+Gandhinagar" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block w-full"
            >
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-base shadow-md transition-transform hover:-translate-y-1">
                <Navigation className="mr-2 h-5 w-5" /> Get Directions
              </Button>
            </a>
          </motion.div>

          <motion.div 
            className="w-full h-[400px] lg:h-[600px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-full h-full rounded-xl overflow-hidden shadow-sm bg-surface">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.451842866956!2d72.6258!3d23.1895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b0000000000%3A0x0!2zMjPCsDExJzIyLjIiTiA3MsKwMzcnMzIuOSJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="ToothLuxe Clinic Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
