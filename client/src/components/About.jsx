import React from 'react';
import { motion } from 'framer-motion';

/**
 * Creative Bold "About Me" Section Component
 * 
 * Features:
 * - Solid vibrant red background (#FF2A2A) with strong contrast and flat styling
 * - Suspended hanging developer ID badge from a realistic black lanyard with metal clip
 * - Tilt angle (-3 deg) and subtle interactive physics
 * - Large black "Hello!" typography and editorial intro with bold name
 * - Three large floating technology logos (React, Node.js, MongoDB) with hover interaction
 * - Floating abstract black 4-point stars with soft pulse animation
 * - Organic white ripped/torn-paper SVG bottom transition divider
 */
export default function About() {
  const techLogos = [
    {
      name: 'Java',
      category: 'Core Language',
      icon: (
        <svg viewBox="0 0 128 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <path d="M48 94c0 0-8 5 6 7 17 2 26 2 45-2 0 0 6 4-6 7-23 5-54 4-65-2-8-5 2-9 20-10z" fill="#E76F00" />
          <path d="M42 82c0 0-9 6 6 8 18 2 34 3 58-3 0 0 4 3-5 6-21 5-69 5-80-1-9-6 4-9 21-10z" fill="#EA2D2E" />
          <path d="M68 62c7 8 4 15-7 24-9 7-17 11-23 15-2 2-4 3-4 3s2-2 5-3c15-8 27-14 31-23 5-11-2-16-5-16z" fill="#5382A1" />
          <path d="M85 36c4 5 1 10-6 16-10 8-18 13-25 18-2 1-4 2-4 2s2-1 5-2c17-7 30-14 33-22 4-9-3-12-3-12z" fill="#5382A1" />
          <path d="M58 20c-3 6 4 12 14 18 12 7 21 13 23 20 1 3 0 6-1 8 5-5 7-11 4-15-4-7-14-12-25-18-9-6-13-10-15-13z" fill="#E76F00" />
        </svg>
      ),
    },
    {
      name: 'Spring Boot',
      category: 'Backend & APIs',
      icon: (
        <svg viewBox="0 0 128 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <path
            d="M64 8L112 35.7V92.3L64 120L16 92.3V35.7L64 8Z"
            fill="#6DB33F"
            fillOpacity="0.25"
            stroke="#6DB33F"
            strokeWidth="5"
          />
          <path
            d="M64 26C47.4 26 34 39.4 34 56C34 76.5 56.5 96.5 64 102C71.5 96.5 94 76.5 94 56C94 39.4 80.6 26 64 26Z"
            fill="#6DB33F"
          />
          <path
            d="M64 38C54 38 46 46 46 56C46 68 58 80 64 86C70 80 82 68 82 56C82 46 74 38 64 38Z"
            fill="#FFFFFF"
            fillOpacity="0.35"
          />
        </svg>
      ),
    },
    {
      name: 'React',
      category: 'Frontend & UI',
      icon: (
        <svg viewBox="0 0 115 102" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <ellipse cx="57.5" cy="51" rx="55" ry="20" stroke="#00D8FF" strokeWidth="6" transform="rotate(30 57.5 51)" />
          <ellipse cx="57.5" cy="51" rx="55" ry="20" stroke="#00D8FF" strokeWidth="6" transform="rotate(90 57.5 51)" />
          <ellipse cx="57.5" cy="51" rx="55" ry="20" stroke="#00D8FF" strokeWidth="6" transform="rotate(150 57.5 51)" />
          <circle cx="57.5" cy="51" r="9" fill="#00D8FF" />
        </svg>
      ),
    },
    {
      name: 'Node.js',
      category: 'Backend (MERN)',
      icon: (
        <svg viewBox="0 0 128 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <path d="M64 8L112.5 36V92L64 120L15.5 92V36L64 8Z" fill="#339933" />
          <path d="M64 24L98 43.6V82.8L64 102.4L30 82.8V43.6L64 24Z" fill="#FFFFFF" fillOpacity="0.2" />
          <path d="M64 42C51.85 42 42 51.85 42 64C42 76.15 51.85 86 64 86C76.15 86 86 76.15 86 64C86 51.85 76.15 42 64 42Z" fill="#FFFFFF" />
          <path d="M64 52C57.37 52 52 57.37 52 64C52 70.63 57.37 76 64 76C70.63 76 76 70.63 76 64C76 57.37 70.63 52 64 52Z" fill="#339933" />
        </svg>
      ),
    },
    {
      name: 'MongoDB',
      category: 'Database Systems',
      icon: (
        <svg viewBox="0 0 64 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <path d="M32 4C32 4 12 36 12 72C12 95 24 116 32 124C40 116 52 95 52 72C52 36 32 4 32 4Z" fill="#13AA52" />
          <path d="M32 4C32 4 30.5 8 30 18C28.8 44 29 82 32 124V4Z" fill="#FFFFFF" fillOpacity="0.3" />
          <path d="M32 124C30 120 28 112 28 102C28 78 30.5 48 32 20V124Z" fill="#001E2B" fillOpacity="0.25" />
        </svg>
      ),
    },
    {
      name: 'MySQL',
      category: 'Relational DB',
      icon: (
        <svg viewBox="0 0 128 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <path d="M116 88C110 74 96 66 84 62C72 58 60 56 48 48C38 40 34 26 34 26S32 40 44 54C54 66 68 70 80 74C92 78 102 84 104 94C106 102 98 106 90 106C74 106 62 94 56 86L48 94C56 106 72 116 90 116C108 116 122 104 116 88Z" fill="#00758F" />
          <path d="M30 42C24 48 18 60 18 74C18 94 32 108 50 112L52 102C38 98 28 88 28 74C28 64 32 54 36 48L30 42Z" fill="#F29111" />
          <circle cx="48" cy="38" r="4" fill="#00758F" />
        </svg>
      ),
    },
    {
      name: 'Selenium',
      category: 'QA & Automation',
      icon: (
        <svg viewBox="0 0 128 128" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none">
          <rect x="14" y="14" width="100" height="100" rx="22" fill="#43B02A" />
          <path d="M40 66L55 81L88 45" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const floatingStars = [
    { top: '8%', left: '8%', size: 'w-6 h-6', delay: 0 },
    { top: '15%', right: '12%', size: 'w-8 h-8', delay: 0.8 },
    { top: '55%', left: '46%', size: 'w-5 h-5', delay: 1.4 },
    { bottom: '22%', right: '8%', size: 'w-7 h-7', delay: 0.5 },
  ];

  return (
    <section id="about" className="relative w-full bg-[#FF2A2A] text-white pt-24 sm:pt-32 pb-44 sm:pb-52 overflow-hidden select-none">
      {/* Decorative Floating Black Stars */}
      {floatingStars.map((star, idx) => (
        <motion.div
          key={idx}
          style={{ top: star.top, left: star.left, right: star.right, bottom: star.bottom }}
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.15, 1],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: star.delay,
          }}
          className={`absolute ${star.size} text-black pointer-events-none z-10`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-md">
            <path d="M12 0L14.3 9.7L24 12L14.3 14.3L12 24L9.7 14.3L0 12L9.7 9.7L12 0Z" />
          </svg>
        </motion.div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Realistic Hanging Developer ID Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Lanyard Top Strap */}
            <div className="w-8 sm:w-10 h-16 sm:h-20 bg-[#111111] shadow-xl relative flex flex-col items-center justify-end rounded-t-md -mt-10">
              {/* Strap Texture Lines */}
              <div className="w-full h-full flex justify-around px-1 opacity-20">
                <div className="w-[1px] h-full bg-white" />
                <div className="w-[1px] h-full bg-white" />
              </div>
              
              {/* Metallic Clip / Swivel Buckle */}
              <div className="w-6 h-4 bg-gradient-to-b from-neutral-300 via-neutral-100 to-neutral-400 rounded-sm shadow-md flex items-center justify-center -mb-2 z-30">
                <div className="w-3 h-1.5 bg-neutral-600 rounded-xs" />
              </div>
            </div>

            {/* Metal Ring connecting Lanyard to Card */}
            <div className="w-4 h-5 border-2 border-neutral-300 rounded-full -mb-2 z-20 shadow-sm" />

            {/* Interactive ID Badge Card */}
            <motion.div
              initial={{ rotate: -3 }}
              animate={{ rotate: [-3, -1.5, -3] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              whileHover={{ rotate: 0, scale: 1.03, y: -6 }}
              className="w-full max-w-[320px] sm:max-w-[350px] bg-[#141416] border-2 border-black/30 rounded-3xl p-5 sm:p-6 shadow-[0_30px_70px_rgba(0,0,0,0.55)] relative cursor-pointer group transition-shadow duration-300"
            >
              {/* Top Oval Hole Punch Slot */}
              <div className="w-10 h-2.5 bg-black rounded-full mx-auto mb-4 border border-neutral-700 shadow-inner flex items-center justify-center">
                <div className="w-4 h-1 bg-neutral-800 rounded-full" />
              </div>

              {/* Badge Header Bar */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-pulse" />
                  <span className="text-white font-bold">DEV // PASS</span>
                </div>
                <span className="text-neutral-500">ID: AG-2026</span>
              </div>

              {/* Profile Photo Frame */}
              <div className="relative w-full aspect-[4/4.5] rounded-2xl overflow-hidden bg-black border border-neutral-700/60 mb-4 shadow-inner group-hover:border-[#FF2A2A]/50 transition-colors">
                <img
                  src="/Reference image.png"
                  alt="Ayush Gaur - Developer ID"
                  className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                />

                {/* Holographic Access Chip Badge */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold text-white tracking-widest uppercase shadow-md flex items-center gap-1">
                  <span className="text-[#FF2A2A]">✦</span> VERIFIED
                </div>
              </div>

              {/* Identity Info */}
              <div className="text-center space-y-1 mb-4">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase leading-none">
                  AYUSH GAUR
                </h3>
                <p className="text-xs font-mono font-semibold tracking-wider text-[#FF2A2A] uppercase">
                  Full Stack Developer
                </p>
              </div>

              {/* Barcode & Security Strip */}
              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                {/* Visual Barcode */}
                <div className="flex items-end gap-[2px] h-6 opacity-75">
                  {[3, 6, 2, 8, 4, 7, 2, 5, 8, 3, 6, 4, 8, 2, 6, 4, 8, 5, 3].map((height, i) => (
                    <div
                      key={i}
                      className="w-[2px] bg-white rounded-xs"
                      style={{ height: `${height * 10}%` }}
                    />
                  ))}
                </div>

                <div className="px-2.5 py-1 rounded-full bg-white/10 text-[9px] font-mono font-bold text-white/80 tracking-widest uppercase">
                  ALL ACCESS
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Intro & Technology Stack */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Section Category Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/20 border border-black/20 text-xs font-bold tracking-widest uppercase text-white/90 mb-6 w-fit">
              <span>●</span> About My Craft
            </div>

            {/* Giant Bold Black "Hello!" Heading */}
            <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-black leading-none mb-6 sm:mb-8 drop-shadow-sm uppercase">
              Hello!
            </h2>

            {/* Professional Editorial Introduction */}
            <div className="space-y-4 text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-white">
              <p className="text-white drop-shadow-sm">
                I am <strong className="font-black text-black text-xl sm:text-2xl uppercase tracking-tight bg-white/20 px-2 py-0.5 rounded-md">AYUSH GAUR</strong>, a Full Stack Developer specializing in Java, Spring Boot, and the MERN stack, and I have completed my MCA from KNIT Sultanpur with an 8.99 CGPA.
              </p>
              <p className="text-white/90 leading-relaxed text-sm sm:text-base lg:text-lg">
                I build secure, scalable backend systems with Spring Boot and Node.js, and pair them with responsive React interfaces — from RESTful APIs and JWT authentication to full production deployments.
              </p>
            </div>

            {/* Technology Skills Header & Single-Row 6 Cards */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-black/20">
              <p className="text-xs sm:text-sm font-black uppercase tracking-[0.25em] text-black mb-5 flex items-center gap-2">
                <span>Core Stack</span>
                <span className="w-8 h-[2px] bg-black" />
              </p>

              {/* Single-Row Flex Layout (6 Cards in 1 Line) */}
              <div className="flex flex-nowrap gap-2 sm:gap-2.5 md:gap-3 overflow-x-auto pb-2 sm:pb-0">
                {techLogos.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.2,
                    }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="flex-1 min-w-[85px] sm:min-w-0 p-2.5 sm:p-3 md:p-3.5 rounded-2xl bg-black/20 backdrop-blur-sm border border-black/15 hover:border-black/40 hover:bg-black/30 transition-all duration-300 flex flex-col items-center justify-center text-center shadow-md group cursor-pointer"
                  >
                    <div className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                      {tech.icon}
                    </div>
                    <span className="mt-2 text-[10px] sm:text-[11px] md:text-xs font-black tracking-tight text-white uppercase truncate w-full">
                      {tech.name}
                    </span>
                    <span className="text-[8px] sm:text-[9px] md:text-[10px] font-medium text-white/60 tracking-normal truncate w-full block mt-0.5">
                      {tech.category}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Smooth Curved Wave Transition Divider into Skills Section */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none translate-y-[2px]">
        <svg
          className="relative block w-full h-16 sm:h-20 md:h-28 text-[#0c0c0c] fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,45 C320,115 880,5 1200,65 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}


