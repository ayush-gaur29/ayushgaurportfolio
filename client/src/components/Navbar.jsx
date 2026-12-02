import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, User, Layers, FolderKanban, Mail } from 'lucide-react';

/**
 * Modern Floating Portfolio Website Navbar
 * 
 * Features:
 * - Fixed floating navbar with dynamic height & backdrop blur on scroll
 * - Left personal logo "Ayush." with bright red (#FF2A2A) accent dot
 * - Center desktop navigation: Home, About, Skills, Projects, Contact with animated left-to-right underline
 * - Right glassmorphism "Hire Me" CTA button with hover glow and active feedback
 * - Mobile floating bottom pill dock with active red arch indicator
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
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
    { label: 'Home', href: '#home', id: 'home', icon: Home },
    { label: 'About', href: '#about', id: 'about', icon: User },
    { label: 'Skills', href: '#skills', id: 'skills', icon: Layers },
    { label: 'Projects', href: '#projects', id: 'projects', icon: FolderKanban },
    { label: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  const activeIndex = Math.max(
    0,
    navLinks.findIndex((link) => link.id === activeSection)
  );
  const cx = activeIndex * 100 + 50;
  const leftStart = Math.max(4, cx - 56);
  const leftCtrl1 = Math.max(4, cx - 32);
  const leftCtrl2 = Math.max(10, cx - 34);
  const rightCtrl1 = Math.min(490, cx + 34);
  const rightCtrl2 = Math.min(496, cx + 32);
  const rightEnd = Math.min(496, cx + 56);
  const archPath = `M 4 61 L ${leftStart} 61 C ${leftCtrl1} 61, ${leftCtrl2} 3, ${cx} 3 C ${rightCtrl1} 3, ${rightCtrl2} 61, ${rightEnd} 61 L 496 61`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out select-none ${
          isScrolled
            ? 'py-3.5 sm:py-4 bg-[#0c0c0c]/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.6)]'
            : 'py-5 sm:py-7 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Left: Personal Logo "Ayush." */}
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
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2.5 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full border border-white/20 hover:border-[#FF2A2A] bg-white/10 hover:bg-[#FF2A2A] text-white font-bold text-xs tracking-widest uppercase backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(255,42,42,0.45)] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A2A] group-hover:bg-white animate-pulse" />
              <span>Hire Me</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Floating Pill Bottom Navigation Dock */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[420px] select-none"
      >
        <div className="relative flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#1b1b1d]/95 backdrop-blur-2xl shadow-[0_22px_50px_rgba(0,0,0,0.85)]">
          {/* Left Circular Brand Badge */}
          <a
            href="#home"
            onClick={() => setActiveSection('home')}
            aria-label="Go to Home"
            className="w-11 h-11 rounded-full bg-[#242427] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_4px_12px_rgba(0,0,0,0.5)] flex items-center justify-center shrink-0 active:scale-95 transition-transform"
          >
            <span className="text-base font-black tracking-tighter text-[#FF2A2A]">
              A.
            </span>
          </a>

          {/* Navigation Items with Continuous Red Arch Curve */}
          <div className="relative flex-1 grid grid-cols-5 items-center h-[58px]">
            <svg
              viewBox="0 0 500 64"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                initial={{ d: archPath }}
                animate={{ d: archPath }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                fill="none"
                stroke="#FF2A2A"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px rgba(255, 42, 42, 0.55))' }}
              />
            </svg>

            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className="relative z-10 flex flex-col items-center justify-center h-full pt-1 pb-1.5 transition-colors"
                >
                  <Icon
                    className={`w-[19px] h-[19px] transition-colors duration-200 ${
                      isActive ? 'text-[#FF2A2A]' : 'text-white/75'
                    }`}
                    strokeWidth={isActive ? 2.3 : 1.65}
                  />
                  <span
                    className={`mt-1 w-1 h-1 rounded-full transition-all duration-200 ${
                      isActive ? 'bg-[#FF2A2A] scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                  />
                  <span
                    className={`mt-0.5 text-[10px] leading-none tracking-tight transition-colors duration-200 ${
                      isActive ? 'text-white font-semibold' : 'text-white/70 font-normal'
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}


