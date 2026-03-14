"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Cpu, Scissors, ShieldCheck } from 'lucide-react';

const technologies = [
  {
    id: 1,
    title: 'Digital X-Ray',
    description: 'Low radiation, instant high-resolution imaging for precise diagnosis.',
    icon: <Monitor size={32} strokeWidth={1.5} />,
  },
  {
    id: 2,
    title: '3D Implant Planning',
    description: 'CBCT guided surgery for perfect implant placement and safety.',
    icon: <Cpu size={32} strokeWidth={1.5} />,
  },
  {
    id: 3,
    title: 'Laser Dentistry',
    description: 'Pain-free, bloodless procedures for faster healing and comfort.',
    icon: <Scissors size={32} strokeWidth={1.5} />,
  },
  {
    id: 4,
    title: 'Sterilized Equipment',
    description: 'Class B Autoclave ensuring 100% sterile and safe treatments.',
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
  },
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
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  },
};

const ClinicTechnology = () => {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-surface">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="max-w-[600px] mb-12 lg:text-center lg:mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[2.5rem] font-playfair text-foreground mb-2">Modern Dental Technology</h2>
            <div className="flex items-center lg:justify-center justify-start gap-4 text-accent my-4 opacity-90 text-xl before:content-[''] lg:before:h-px lg:before:bg-accent lg:before:flex-1 lg:before:max-w-[60px] lg:before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">✦</div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We invest in the latest global dental technologies to ensure your treatments are faster, safer, and entirely pain-free.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {technologies.map((tech) => (
            <motion.div key={tech.id} className="bg-surface rounded-xl p-6 transition-all duration-300 border border-transparent flex flex-col hover:bg-background hover:shadow-md hover:border-accent/30 hover:-translate-y-1 group" variants={itemVariants}>
              <div className="w-14 h-14 rounded-full bg-[rgba(47,111,237,0.1)] text-primary flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                {tech.icon}
              </div>
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">{tech.title}</h3>
              <p className="text-muted-foreground text-[0.95rem] leading-relaxed">{tech.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClinicTechnology;
