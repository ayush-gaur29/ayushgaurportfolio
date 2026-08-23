import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Premium "How We Work" / Process Timeline Component
 * 
 * Features:
 * - Clean white background with subtle micro-grid pattern
 * - Editorial header with hand-drawn sketch arrow doodle
 * - Giant organic S-curve dashed timeline SVG with scroll-driven progress reveal
 * - 4 hanging luggage tag / conference badge cards with hole-punch detail and natural rotations:
 *   01. Define (Top Right, +2.5deg)
 *   02. Design (Left Side, -3deg)
 *   03. Build (Right Side, +3deg)
 *   04. Launch (Bottom Left, -2.5deg)
 * - Interactive hover & active states: transitions from clean white card to vibrant red (#FF2A2A) with glowing aura
 * - Handwritten "Ready to be delivered!" sketchbook footer note
 */
export default function Process() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  });

  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001,
  });

  const steps = [
    {
      id: 1,
      number: '01',
      title: 'Define',
      subtitle: 'Discovery & Architecture',
      desc: 'Uncovering core business objectives, mapping database schemas, auditing system performance, and architecting resilient full-stack roadmaps.',
      deliverables: ['Tech Stack Strategy', 'System Architecture', 'API Specifications'],
      position: 'right',
      rotation: 2.5,
    },
    {
      id: 2,
      number: '02',
      title: 'Design',
      subtitle: 'UI/UX & Motion Choreography',
      desc: 'Crafting high-fidelity wireframes, interactive prototypes, and luxury design systems with pixel-perfect responsive layouts and fluid interactions.',
      deliverables: ['Interactive Prototypes', 'Design System', 'Fluid Motion Curves'],
      position: 'left',
      rotation: -3,
    },
    {
      id: 3,
      number: '03',
      title: 'Build',
      subtitle: 'Full Stack Engineering',
      desc: 'Developing robust backend microservices with Spring Boot & Node.js, combined with blazing-fast React frontends, secure JWT auth, and optimized databases.',
      deliverables: ['REST / GraphQL APIs', 'Clean Modular Code', 'Database Optimization'],
      position: 'right',
      rotation: 3,
    },
    {
      id: 4,
      number: '04',
      title: 'Launch',
      subtitle: 'Testing & Cloud Deployment',
      desc: 'Executing comprehensive integration testing, CI/CD pipeline automation, Docker containerization, and zero-downtime production deployment.',
      deliverables: ['CI/CD Automation', 'Cloud Deployment', 'Live Telemetry & Logs'],
      position: 'left',
      rotation: -2.5,
    },
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative w-full bg-white text-black pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 lg:pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden select-none"
    >
      {/* Subtle Light Gray Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 sm:mb-28">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/10 bg-black/5 text-xs font-bold uppercase tracking-widest text-black/80 shadow-xs mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2A2A] animate-pulse" />
            <span>How I work</span>
          </motion.div>

          {/* Headline with hand-drawn arrow doodle */}
          <div className="relative">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[1.08] text-black"
            >
              MY PROCESS FOR BUILDING RELIABLE SOFTWARE{' '}
              <span className="relative inline-block text-[#FF2A2A]">
                new heights
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#FF2A2A]"
                  viewBox="0 0 250 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C60 3 190 2 247 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h2>

            {/* Hand-drawn sketch arrow pointing down */}
            <div className="hidden lg:block absolute -right-28 -bottom-4 text-black/70 pointer-events-none">
              <svg
                width="95"
                height="70"
                viewBox="0 0 100 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10,20 C35,10 75,15 80,45 C82,58 70,65 55,60 C40,55 45,35 65,40 C85,45 88,68 85,75" />
                <path d="M72,70 L85,75 L90,62" />
              </svg>
              <span className="text-[11px] font-mono font-bold tracking-wider text-black/60 -rotate-6 block mt-1">
                Workflow
              </span>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-base sm:text-lg text-black/70 leading-relaxed max-w-2xl font-normal"
          >
            From deep architectural discovery to high-impact deployment, my full-stack engineering workflow turns ambitious ideas into scalable, production-grade digital platforms.
          </motion.p>
        </div>

        {/* Timeline Container with Giant Organic S-Curve */}
        <div className="relative my-8 sm:my-16">
          
          {/* Desktop SVG S-Curve Dashed Line */}
          <div className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 1800"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Background Inactive Dashed Path */}
              <path
                d="M 500,20 C 850,220 850,420 500,620 C 150,820 150,1020 500,1220 C 850,1420 850,1620 500,1780"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="3.5"
                strokeDasharray="10 10"
              />

              {/* Animated Progress Path (Glowing Red #FF2A2A) */}
              <motion.path
                d="M 500,20 C 850,220 850,420 500,620 C 150,820 150,1020 500,1220 C 850,1420 850,1620 500,1780"
                stroke="#FF2A2A"
                strokeWidth="4"
                strokeDasharray="10 10"
                style={{ pathLength: pathProgress }}
              />
            </svg>
          </div>

          {/* Mobile Center Vertical Line */}
          <div className="lg:hidden absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.75 -translate-x-1/2 bg-neutral-200 border-l border-dashed border-black/30 pointer-events-none z-0" />

          {/* Cards Grid / Stack */}
          <div className="space-y-16 sm:space-y-24 lg:space-y-36 relative z-10">
            {steps.map((step) => {
              const isRight = step.position === 'right';
              const isHovered = activeStep === step.id;

              return (
                <div
                  key={step.id}
                  className={`flex flex-col lg:flex-row items-center w-full ${
                    isRight ? 'lg:justify-end' : 'lg:justify-start'
                  }`}
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isRight ? 40 : -40,
                      rotate: step.rotation,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      rotate: step.rotation,
                    }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      scale: 1.03,
                      rotate: 0,
                      y: -6,
                    }}
                    onMouseEnter={() => setActiveStep(step.id)}
                    onMouseLeave={() => setActiveStep(null)}
                    className={`w-full max-w-xl rounded-4xl p-7 sm:p-10 relative cursor-pointer transition-all duration-500 group shadow-xl ${
                      isHovered
                        ? 'bg-[#FF2A2A] text-white border-2 border-[#FF2A2A] shadow-[0_25px_60px_rgba(255,42,42,0.4)]'
                        : 'bg-white text-black border-2 border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:border-[#FF2A2A]'
                    }`}
                  >
                    {/* Hanging Tag Hole Punch Detail */}
                    <div
                      className={`w-7 h-7 rounded-full mx-auto -mt-3 mb-6 border-2 flex items-center justify-center transition-colors duration-300 ${
                        isHovered
                          ? 'bg-black/30 border-white/40 shadow-inner'
                          : 'bg-neutral-100 border-black/20 shadow-inner'
                      }`}
                    >
                      <div
                        className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                          isHovered ? 'bg-white' : 'bg-neutral-300'
                        }`}
                      />
                    </div>

                    {/* Card Header: Step Number & Title */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span
                          className={`text-xs font-mono font-bold tracking-widest uppercase transition-colors duration-300 block mb-1 ${
                            isHovered ? 'text-white/80' : 'text-[#FF2A2A]'
                          }`}
                        >
                          PHASE // {step.number}
                        </span>
                        <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none">
                          {step.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm font-semibold tracking-wide mt-1 transition-colors duration-300 ${
                            isHovered ? 'text-white/90' : 'text-black/60'
                          }`}
                        >
                          {step.subtitle}
                        </p>
                      </div>

                      {/* Italic Serif Giant Step Number */}
                      <span
                        className={`font-serif italic font-black text-5xl sm:text-6xl leading-none transition-colors duration-300 select-none ${
                          isHovered ? 'text-white/25' : 'text-black/10'
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Description Text */}
                    <p
                      className={`text-sm sm:text-base leading-relaxed my-6 font-normal transition-colors duration-300 ${
                        isHovered ? 'text-white/90' : 'text-black/75'
                      }`}
                    >
                      {step.desc}
                    </p>

                    {/* Deliverables / Tags */}
                    <div className="pt-5 border-t flex flex-wrap gap-2 transition-colors duration-300 border-current/15">
                      {step.deliverables.map((item, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase transition-colors duration-300 ${
                            isHovered
                              ? 'bg-black/25 text-white border border-white/20'
                              : 'bg-black/5 text-black/80 border border-black/10 group-hover:border-[#FF2A2A]/40'
                          }`}
                        >
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Section: Handwritten Sketchbook Note */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 sm:mt-16 text-center flex flex-col items-center justify-center mb-6"
        >
          <div className="inline-block relative -rotate-2 p-4 sm:p-6 rounded-2xl bg-black/5 border border-dashed border-black/20 shadow-sm">
            <span className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-black font-sans uppercase">
              Ready to be delivered! 🚀
            </span>
            <div className="text-xs font-mono text-[#FF2A2A] font-bold tracking-widest uppercase mt-1">
              Engineered for scale & performance
            </div>
          </div>
        </motion.div>

      </div>

      {/* Smooth Curved Wave Transition Divider into Projects Section */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none translate-y-[2px]">
        <svg
          className="relative block w-full h-16 sm:h-20 md:h-28 text-[#0e0e0e] fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,64 C300,0 900,120 1200,64 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}

