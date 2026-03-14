"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { servicesData } from '@/data/services';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const Services = () => {
  const preview = servicesData.slice(0, 6);

  return (
    <section id="services" className="py-16 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-[2.5rem] font-playfair text-foreground mb-4 font-bold">
              Our Dental Services
            </h2>
            <div className="flex items-center justify-center gap-4 text-accent my-6 opacity-90 text-xl before:content-[''] before:h-px before:bg-accent before:flex-1 before:max-w-[60px] before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">
              ✦
            </div>
            <p className="font-poppins text-lg text-muted-foreground max-w-3xl mx-auto mb-16 leading-relaxed">
              At Toothluxe Dental &amp; Implant Centre, we offer advanced dental treatments using modern
              technology and patient-focused care. Our goal is to provide safe, comfortable, and
              long-lasting dental solutions for every smile.
            </p>
          </motion.div>
        </div>

        {/* 6-Card Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {preview.map((service) => (
            <motion.div key={service.slug} className="h-full" variants={cardVariants}>
              <Link href={`/services/${service.slug}`} className="bg-background rounded-2xl overflow-hidden flex flex-col transition-all duration-300 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] border border-black/5 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(47,111,237,0.15)] group h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="font-playfair text-2xl font-bold mb-3 text-foreground transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="font-poppins text-muted-foreground leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <div className="mt-6">
                    <span
                      className="font-poppins font-semibold text-accent inline-flex items-center transition-colors duration-150 group-hover:text-primary"
                    >
                      Learn More{' '}
                      <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold font-poppins text-base transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_10px_30px_-5px_rgba(47,111,237,0.4)] hover:-translate-y-1"
          >
            View All Services <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
