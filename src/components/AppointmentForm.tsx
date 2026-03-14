"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: '',
    time: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hello, I would like to book an appointment.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Treatment:* ${formData.treatment || 'Consultation'}%0A*Preferred Time:* ${formData.time || 'Anytime'}`;
    window.open(`https://wa.me/910000000000?text=${message}`, '_blank');
  };

  return (
    <section id="appointment" className="py-16 md:py-24 bg-surface">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <motion.div 
          className="bg-background rounded-2xl md:rounded-[2rem] shadow-xl overflow-hidden flex flex-col lg:flex-row lg:min-h-[600px] border border-black/5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative bg-[url('/images/reception.png')] bg-cover bg-center min-h-[300px] lg:min-h-auto lg:flex-1 p-8 flex items-end before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-t before:from-gray-900/90 before:to-gray-900/20">
            <div className="relative z-10 text-white">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3 md:mb-4">Your Premium Smile Awaits</h2>
              <p className="text-lg opacity-90 leading-relaxed max-w-[400px]">Book a complimentary consultation today and take the first step towards a perfect smile.</p>
            </div>
          </div>

          <div className="p-8 md:p-12 lg:flex-[1.2] lg:p-16">
            <div className="mb-8 md:mb-10">
              <h3 className="font-playfair text-3xl md:text-4xl text-foreground mb-3">Book an Appointment</h3>
              <p className="text-muted-foreground text-lg">Fill out the form below and we will confirm your visit via WhatsApp.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-foreground tracking-wide uppercase">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  className="px-4 py-3.5 border border-black/10 rounded-lg bg-surface font-poppins text-base text-foreground transition-all duration-200 outline-none focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-semibold text-foreground tracking-wide uppercase">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  className="px-4 py-3.5 border border-black/10 rounded-lg bg-surface font-poppins text-base text-foreground transition-all duration-200 outline-none focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10" 
                  placeholder="+91 "
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="treatment" className="text-sm font-semibold text-foreground tracking-wide uppercase">Treatment</label>
                <select 
                  id="treatment" 
                  name="treatment" 
                  className="px-4 py-3.5 border border-black/10 rounded-lg bg-surface font-poppins text-base text-foreground transition-all duration-200 outline-none focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 appearance-none"
                  value={formData.treatment}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select Treatment</option>
                  <option value="General Consultation">General Consultation</option>
                  <option value="Dental Implants">Dental Implants</option>
                  <option value="Root Canal">Root Canal</option>
                  <option value="Smile Design">Smile Design / Veneers</option>
                  <option value="Teeth Whitening">Teeth Whitening</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="time" className="text-sm font-semibold text-foreground tracking-wide uppercase">Preferred Time</label>
                <select 
                  id="time" 
                  name="time" 
                  className="px-4 py-3.5 border border-black/10 rounded-lg bg-surface font-poppins text-base text-foreground transition-all duration-200 outline-none focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 appearance-none"
                  value={formData.time}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Time</option>
                  <option value="Morning (10AM - 1PM)">Morning (10AM - 1PM)</option>
                  <option value="Afternoon (1PM - 4PM)">Afternoon (1PM - 4PM)</option>
                  <option value="Evening (5PM - 8PM)">Evening (5PM - 8PM)</option>
                </select>
              </div>

              <Button type="submit" size="lg" className="md:col-span-2 w-full mt-2 bg-primary hover:bg-primary/90 text-white rounded-xl py-6 text-lg tracking-wide shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
                <CalendarCheck className="mr-2 h-5 w-5" />
                Book via WhatsApp
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppointmentForm;
