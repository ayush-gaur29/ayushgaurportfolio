import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Modern Floating Portfolio Website Navbar
 * 
 * Features:
 * - Fixed floating navbar with dynamic height & backdrop blur on scroll
 * - Left personal logo "Leeshark." with bright red (#FF2A2A) accent dot
 * - Center desktop navigation: Home, About, Skills, Projects, Contact with animated left-to-right underline
 * - Right glassmorphism "Hire Me" CTA button with hover glow and active feedback
 * - Full-width slide-down bright red (#FF2A2A) mobile panel with large touch-friendly items
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active link spy
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out select-none ${
        isScrolled
          ? 'py-3.5 sm:py-4 bg-[#0c0c0c]/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)]'
          : 'py-5 sm:py-7 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Left: Personal Logo "Leeshark." */}
        <a
          href="#home"
          className="group text-2xl sm:text-3xl font-black tracking-tighter uppercase text-white hover:opacity-95 transition-opacity flex items-center"
        >
          <span>Ayush</span>
          <span className="text-[#FF2A2A] group-hover:scale-125 transition-transform duration-300">.</span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative py-1 text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 group ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                
                {/* Animated underline that expands left-to-right on hover or active */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#FF2A2A] transition-all duration-300 ease-out ${
                    isActive ? 'w-full shadow-[0_0_8px_#FF2A2A]' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Glassmorphism "Hire Me" CTA Button */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-white/20 hover:border-[#FF2A2A] bg-white/10 hover:bg-[#FF2A2A] text-white font-bold text-xs tracking-widest uppercase backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(255,42,42,0.45)] transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A2A] group-hover:bg-white animate-pulse" />
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile: Modern Animated Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-colors focus:outline-none cursor-pointer"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-white transition-all duration-300 transform origin-left ${
                isMobileMenuOpen ? 'rotate-45 translate-x-0.5 -translate-y-0.5 bg-black' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white transition-all duration-300 transform origin-left ${
                isMobileMenuOpen ? '-rotate-45 translate-x-0.5 translate-y-0.5 bg-black' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Version: Full-Width Bright Red Slide-Down Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#FF2A2A] text-white shadow-2xl border-b-2 border-black/20 overflow-hidden"
          >
            <div className="px-6 py-10 flex flex-col gap-6">
              <div className="flex flex-col gap-5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 + 0.1, duration: 0.25 }}
                    className="text-2xl font-black uppercase tracking-tight text-white hover:text-black transition-colors flex items-center justify-between py-1 border-b border-black/10"
                  >
                    <span>{link.label}</span>
                    <span className="text-sm font-mono opacity-60">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="pt-4"
              >
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-4 rounded-full bg-black hover:bg-neutral-900 text-white text-xs font-black tracking-widest uppercase text-center shadow-2xl flex items-center justify-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-pulse" />
                  <span>Hire Me</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


