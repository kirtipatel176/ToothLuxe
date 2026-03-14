import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-white pt-16 md:pt-20">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] lg:grid-cols-[2fr_1fr_1.5fr] gap-12 mb-12">
        <div>
          <a href="/" className="font-playfair text-3xl font-bold text-white inline-block mb-6">
            Tooth<span className="text-accent">Luxe</span>
          </a>
          <p className="text-white/70 leading-relaxed mb-8 max-w-[400px]">
            Experience luxury dental care in Gandhinagar. Advanced implants, cosmetic dentistry, and pain-free treatments by Dr. Rajal Raol.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-accent hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-accent hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-accent hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-playfair text-xl mb-6 text-white font-semibold tracking-wide">Quick Links</h4>
          <ul className="list-none flex flex-col gap-3">
            <li><a href="#services" className="text-white/70 transition-colors duration-200 hover:text-accent">Our Services</a></li>
            <li><a href="#doctor" className="text-white/70 transition-colors duration-200 hover:text-accent">Meet Dr. Rajal</a></li>
            <li><a href="#gallery" className="text-white/70 transition-colors duration-200 hover:text-accent">Smile Gallery</a></li>
            <li><a href="#reviews" className="text-white/70 transition-colors duration-200 hover:text-accent">Patient Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-playfair text-xl mb-6 text-white font-semibold tracking-wide">Contact Us</h4>
          <ul className="list-none flex flex-col gap-4">
            <li className="flex items-start gap-3 text-white/70 leading-relaxed">
              <MapPin size={18} className="text-accent shrink-0 mt-1" />
              <span>102 Kabir Shilp, Opp Landmark, Kudasan, Gandhinagar</span>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <Phone size={18} className="text-accent shrink-0 mt-0.5" />
              <a href="tel:+910000000000" className="transition-colors duration-200 hover:text-accent">+91 000 000 0000</a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <Mail size={18} className="text-accent shrink-0 mt-0.5" />
              <a href="mailto:hello@toothluxe.com" className="transition-colors duration-200 hover:text-accent">hello@toothluxe.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-white/50 text-sm">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <p>&copy; {new Date().getFullYear()} ToothLuxe Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
