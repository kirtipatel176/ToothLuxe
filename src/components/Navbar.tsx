"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Treatments", href: "#services" },
    { name: "About Doctor", href: "#doctor" },
    { name: "Smile Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#appointment" },
  ];

  const isDarkText = scrolled || mobileMenuOpen;

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-colors duration-300",
        isDarkText ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={cn(
        "container mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between transition-all duration-300 relative z-20",
        isDarkText ? "py-4" : "py-6"
      )}>
        {/* Logo */}
        <Link href="/" className="font-playfair text-2xl font-bold flex items-center gap-1 z-50 relative shrink-0">
          <span className={cn("transition-colors duration-300", isDarkText ? "text-primary dark:text-white" : "text-white")}>Tooth</span>
          <span className="text-accent">luxe</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "font-medium text-[0.95rem] transition-colors relative group",
                scrolled ? "text-foreground hover:text-primary" : "text-white/90 hover:text-white"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4 z-50 relative">
          {/* CTA Button */}
          <a href="#appointment" className="block">
            <Button
              className={cn(
                "rounded-full font-medium border-[1.5px] border-accent hover:bg-accent hover:text-white shadow-[0_4px_14px_0_rgba(200,169,106,0.39)] transition-all duration-300 transform hover:-translate-y-px",
                "px-4 py-2 h-9 sm:h-10 text-xs sm:text-[0.95rem]",
                scrolled ? "text-accent bg-transparent" : "text-white bg-transparent"
              )}
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Appointment</span>
            </Button>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className={cn(
              "block lg:hidden p-2.5 transition-colors duration-300 rounded-full",
              isDarkText ? "text-foreground hover:bg-black/5" : "text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm shadow-sm"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] w-full h-dvh bg-white/98 backdrop-blur-xl flex flex-col px-6 py-6 lg:hidden overflow-y-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {/* Header with Logo and Close Button */}
            <div className="flex items-center justify-between w-full mb-8 shrink-0">
               <Link href="/" className="font-playfair text-2xl font-bold flex items-center gap-1" onClick={() => setMobileMenuOpen(false)}>
                 <span className="text-primary">Tooth</span>
                 <span className="text-accent">luxe</span>
               </Link>
               <button
                 onClick={() => setMobileMenuOpen(false)}
                 className="p-2.5 rounded-full bg-black/5 text-foreground hover:bg-black/10 transition-colors"
                 aria-label="Close menu"
               >
                 <X size={24} strokeWidth={2} />
               </button>
            </div>

            <div className="flex flex-col gap-6 flex-1 items-center justify-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-foreground text-3xl font-playfair font-medium hover:text-accent transition-colors text-center"
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.4, ease: "easeOut" }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              className="mt-8 flex flex-col items-center gap-6 shrink-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <a href="#appointment" onClick={() => setMobileMenuOpen(false)} className="w-full max-w-xs">
                <Button className="w-full h-14 rounded-full font-medium text-lg bg-accent text-white hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all border-none transform hover:-translate-y-1">
                  Book Consultation
                </Button>
              </a>

              <div className="flex flex-col items-center gap-3 text-sm font-medium text-muted-foreground">
                <a href="tel:+911234567890" className="hover:text-accent transition-colors">+91 123 456 7890</a>
                <a href="mailto:hello@toothluxe.com" className="hover:text-accent transition-colors">hello@toothluxe.com</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
