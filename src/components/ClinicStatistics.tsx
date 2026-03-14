"use client";
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring } from 'framer-motion';
import { Star } from 'lucide-react';

const stats = [
  { id: 1, value: 5000, suffix: '+', label: 'Happy Patients' },
  { id: 2, value: 1200, suffix: '+', label: 'Implants Placed' },
  { id: 3, value: 10, suffix: '+', label: 'Years Experience' },
  { id: 4, value: 4.8, suffix: '⭐', label: 'Google Rating' },
];

const Counter = ({ value, suffix }: { value: number, suffix: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);
  const springValue = useSpring(0, { duration: 2500, bounce: 0 });

  useEffect(() => {
    if (inView) {
      springValue.set(value);
    }
  }, [inView, value, springValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      // If it has a decimal point (like 4.8), format to 1 decimal place
      if (Number.isInteger(value)) {
        setDisplayValue(Math.floor(latest));
      } else {
        setDisplayValue(Number(latest.toFixed(1)));
      }
    });
  }, [springValue, value]);

  return (
    <span ref={ref} className="font-playfair text-5xl font-bold text-white flex items-center gap-2">
      {displayValue}{(suffix === '⭐') ? <span className="inline-flex -mt-1.5"><Star size={24} fill="#C8A96A" color="#C8A96A" /></span> : suffix}
    </span>
  );
};

const ClinicStatistics = () => {
  return (
    <section className="py-16 md:py-24 bg-primary text-white relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)] before:pointer-events-none">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-around lg:flex-nowrap lg:justify-between gap-8 items-center relative z-10">
          {stats.map((stat, index) => (
            <React.Fragment key={stat.id}>
              <motion.div 
                className="flex flex-col items-center text-center sm:w-[40%] lg:w-auto lg:flex-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-center mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-lg font-medium text-white/90 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
              {index < stats.length - 1 && (
                <div className="hidden lg:block w-px h-20 bg-white/20"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicStatistics;
