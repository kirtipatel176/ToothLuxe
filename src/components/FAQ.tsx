"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'Is a dental implant procedure painful?',
    answer: 'No, the procedure is performed under local anesthesia, making it completely pain-free. Most patients report less discomfort than a tooth extraction, and we provide medication for proper healing.'
  },
  {
    id: 2,
    question: 'How long does a root canal take?',
    answer: 'With our modern rotary endodontic equipment, a root canal usually takes 1–2 visits, each lasting about 45 to 60 minutes. It is a highly efficient and comfortable process.'
  },
  {
    id: 3,
    question: 'How long do dental implants last?',
    answer: 'With proper oral hygiene and regular dental checkups, high-quality dental implants can last 20+ years, and often a lifetime. They are the most durable tooth replacement option available.'
  },
  {
    id: 4,
    question: 'Do you offer flexible payment options for implants?',
    answer: 'Yes, we understand that premium dental care is an investment. We offer flexible payment plans, and accept UPI, Credit/Debit cards, and assist with dental insurance claims.'
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16 items-start">
        <div className="max-w-[500px]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-[2.5rem] font-playfair text-foreground mb-4">Frequently Asked Questions</h2>
            <div className="flex items-center justify-start gap-4 text-accent my-4 opacity-90 text-xl before:content-[''] before:hidden after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">✦</div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find answers to common questions about our dental treatments and procedures.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            
            return (
              <div 
                key={faq.id} 
                className={`bg-background rounded-xl overflow-hidden shadow-sm cursor-pointer border transition-all duration-300 ${isOpen ? 'shadow-md border-accent' : 'border-black/5 hover:border-accent/30'}`}
                onClick={() => toggleFaq(faq.id)}
              >
                <div className="p-6 flex justify-between items-center gap-4">
                  <h3 className={`font-poppins font-semibold text-lg m-0 transition-colors duration-200 ${isOpen ? 'text-primary' : 'text-foreground'}`}>{faq.question}</h3>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-surface text-primary'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </div>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
