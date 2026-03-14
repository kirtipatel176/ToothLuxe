import React from 'react';
import { PhoneCall } from 'lucide-react';

const EmergencyCare = () => {
  return (
    <section className="bg-accent text-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 flex flex-col md:flex-row md:justify-between items-center text-center md:text-left gap-6">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center text-white shrink-0">
            <PhoneCall size={32} />
          </div>
          <div className="max-w-[600px]">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white mb-2">Emergency Dental Care</h2>
            <p className="text-lg text-white/90 leading-relaxed md:leading-normal">
              If you are experiencing severe tooth pain, swelling, or dental trauma, contact us immediately for urgent care.
            </p>
          </div>
        </div>
        <div className="shrink-0 mt-4 md:mt-0">
          <a href="tel:+910000000000" className="inline-block bg-white text-accent font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300 hover:bg-primary hover:text-white hover:-translate-y-1 hover:shadow-lg">
            Call Now for Emergency
          </a>
        </div>
      </div>
    </section>
  );
};

export default EmergencyCare;
