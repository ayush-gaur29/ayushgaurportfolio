import React from 'react';
import { motion } from 'framer-motion';

/**
 * Luxury Creative Developer & Digital Creator Footer Component
 * 
 * Features:
 * - Minimalist luxury dark aesthetic (#111111) with large editorial breathing space (50vh+)
 * - Top 3-column metadata grid:
 *   1. Left: Creative service descriptions in spaced monospace typography
 *   2. Center: Experience showcase with interactive "View Work" slide link
 *   3. Right: "Available Worldwide" live indicator & edition timestamp
 * - Center Hero Branding:
 *   Massive signature typography centerpiece ("leeshark") spanning viewport width
 *   Smooth scroll reveal and luxury hover glow
 * - Bottom 3-column metadata grid:
 *   1. Left: Copyright & React/Vite development stack note
 *   2. Center: Interactive email address with animated expanding underline
 *   3. Right: Privacy Policy & Back-to-Top smooth interaction
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    'Full Stack Development',
    'Frontend & UI Engineering',
    'Mobile App UI Design',
    'API & Database Architecture',
  ];

  return (
    <footer className="relative w-full min-h-[50vh] bg-[#111111] text-[#F4F4F4] pt-24 sm:pt-32 pb-12 sm:pb-16 px-6 sm:px-10 lg:px-16 border-t border-white/10 overflow-hidden select-none flex flex-col justify-between">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-[radial-gradient(ellipse_at_bottom,rgba(255,42,42,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex flex-col justify-between flex-grow z-10">
        
        {/* 1. Top Section: Three-Column Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 pb-16 sm:pb-24 border-b border-white/10 items-start">
          
          {/* Left Column: Creative Services Monospace List */}
          <div className="flex flex-col space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF2A2A] font-bold mb-2">
              // Capabilities
            </span>
            {services.map((service, idx) => (
              <div
                key={idx}
                className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4D4D4] hover:text-white transition-colors duration-300 flex items-center gap-2 group cursor-default"
              >
                <span className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-[#FF2A2A] transition-colors" />
                <span>{service}</span>
              </div>
            ))}
          </div>

          {/* Center Column: Experience Showcase & Work CTA */}
          <div className="flex flex-col md:items-center text-left md:text-center space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF2A2A] font-bold mb-2">
              // Experience
            </span>
            <p className="text-sm font-sans font-bold tracking-wide text-white">
              17+ Production Projects Built
            </p>
            <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
              5 Full Stack · 6 Frontend · 6 Mobile UI
            </p>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#D4D4D4] hover:text-[#FF2A2A] transition-colors duration-300 relative group py-1 w-fit"
            >
              <span>View Selected Work</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-[#FF2A2A] transition-colors" />
            </a>
          </div>

          {/* Right Column: Worldwide Availability Status */}
          <div className="flex flex-col md:items-end text-left md:text-right space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF2A2A] font-bold mb-2">
              // Status
            </span>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white">
              <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-pulse" />
              <span>Available Worldwide</span>
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-white/50">
              {new Date().getFullYear()} // Global Edition
            </p>
          </div>

        </div>

        {/* 2. Center Hero Branding: Massive Typography Centerpiece */}
        <div className="py-16 sm:py-24 lg:py-28 flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full text-center"
          >
            <h2 className="text-[14vw] sm:text-[15vw] font-black tracking-tighter leading-none lowercase text-[#D4D4D4]/80 hover:text-white transition-all duration-700 cursor-default select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:drop-shadow-[0_0_60px_rgba(255,255,255,0.15)]">
              Ayush<span className="text-[#FF2A2A]">.</span>
            </h2>
          </motion.div>
        </div>

        {/* 3. Bottom Section: Contact & Legal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10 text-xs font-mono uppercase tracking-wider text-white/60 items-center">
          
          {/* Left: Copyright & Tech Stack Info */}
          <div className="text-left space-y-1">
            <p className="text-[#D4D4D4]">
              © {new Date().getFullYear()} AYUSH GAUR
            </p>
            <p className="text-[10px] text-white/40 tracking-widest">
              Built with React, Tailwind CSS & Framer Motion
            </p>
          </div>

          {/* Center: Email Link with Animated Underline */}
          <div className="md:text-center">
            <a
              href="mailto:ayushgaur.dev@gmail.com"
              className="relative inline-block py-1 text-[#F4F4F4] hover:text-white transition-colors duration-300 group"
            >
              <span>gaurayush264@gmail.com</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#FF2A2A] group-hover:w-full transition-all duration-300 ease-out" />
            </a>
          </div>

          {/* Right: Privacy Policy & Back to Top Button */}
          <div className="flex md:justify-end items-center gap-6">
            <a
              href="#about"
              className="hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-[#FF2A2A] transition-colors duration-300 cursor-pointer"
            >
              <span>Back to Top</span>
              <span>↑</span>
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}


