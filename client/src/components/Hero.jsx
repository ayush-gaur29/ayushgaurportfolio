import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Premium Fullscreen Hero Section Component
 * 
 * Features:
 * - 100vh full viewport layout with full-screen background video (/REFERENCE.mp4)
 * - Paused initially, controlled via the custom luxury Play Reel button with audio playback
 * - Mute/unmute fallback control icon
 * - Perfectly proportioned circular Play Reel button (w-14 h-14 md:w-20 md:h-20)
 * - Luminous, vibrant red accent background overlays (#ff2a2a) without muddy dark desaturation
 * - Bold typography with custom transparent-fill text-stroke effect on "Full Stack Developer"
 * - Primary white pill CTA & Secondary glassmorphism CTA
 * - Staggered Framer Motion entrance animations
 * - Desktop animated bouncing scroll indicator
 */
export default function Hero({
  videoSrc = '/REFERENCE.mp4',
  onViewWork,
  onContact,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        // Set audio status upon user-initiated play gesture
        videoRef.current.muted = isMuted;
        videoRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error('Error playing video:', error);
          });
      }
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.2,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const playButtonVariants = {
    hidden: { opacity: 0, scale: 0.75 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.3,
      },
    },
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#0c0c0c] select-none">
      {/* Background Video Layer */}
      <video
        ref={videoRef}
        src={videoSrc}
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Subtle Base Darkening (Maintains rich video red while providing base contrast) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
          isPlaying ? 'bg-black/15' : 'bg-black/25'
        }`}
      />

      {/* Targeted Left Content Shade: Ensures text readability without muting red elsewhere */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-linear-to-r from-[#0c0c0c]/60 via-[#0c0c0c]/25 to-transparent pointer-events-none" />

      {/* Radiant Cinematic Red Glow (Enhances saturation across canvas) */}
      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-[#ff2a2a]/10 to-[#ff2a2a]/20 pointer-events-none" />

      {/* Minimal Bottom Blend to #0c0c0c for smooth section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-linear-to-t from-[#0c0c0c] via-[#0c0c0c]/40 to-transparent pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 flex flex-col justify-center my-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-8 flex flex-col justify-center text-left">
            {/* Status / Availability Badge */}
            <motion.div variants={fadeUpVariants} className="mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-white/80">
                <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
                Available for worldwide projects
              </div>
            </motion.div>

            {/* Large Bold Heading with Progressive Red Fill Animation */}
            <motion.div variants={fadeUpVariants} className="space-y-1 sm:space-y-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I&apos;m a
              </h1>
              <div className="relative inline-block leading-none">
                {/* Base Layer: Outlined Stroke Skeleton */}
                <h2
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-stroke-white-responsive uppercase leading-none select-none"
                  aria-hidden="true"
                >
                  Full Stack Developer
                </h2>

                {/* Animated Foreground Layer: Continuous Looping Slow Red Water-Fill Effect */}
                <motion.h2
                  className="absolute inset-0 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#ff2a2a] uppercase leading-none select-none drop-shadow-[0_0_25px_rgba(255,42,42,0.35)]"
                  animate={{
                    clipPath: [
                      'inset(0% 100% 0% 0%)', // Empty (left)
                      'inset(0% 0% 0% 0%)',   // Filled completely (left-to-right)
                      'inset(0% 0% 0% 0%)',   // Hold full state
                      'inset(0% 0% 0% 100%)', // Wipe out (to right)
                      'inset(0% 100% 0% 0%)', // Reset to left
                    ],
                  }}
                  transition={{
                    duration: 5.2,
                    times: [0, 0.58, 0.76, 0.96, 1],
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.4,
                  }}
                  style={{ willChange: 'clip-path' }}
                >
                  Full Stack Developer
                </motion.h2>
              </div>
            </motion.div>

            {/* Professional Subheading */}
            <motion.p
              variants={fadeUpVariants}
              className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg lg:text-xl text-white/80 font-normal leading-relaxed max-w-2xl drop-shadow-md"
            >
              Crafting high-performance, scalable web applications with{' '}
              <span className="text-white font-medium">React.js</span>,{' '}
              <span className="text-white font-medium">Node.js</span>, and{' '}
              <span className="text-white font-medium">Tailwind CSS</span>. Focused on intuitive
              architecture, seamless animations, and cinematic digital experiences.
            </motion.p>

            {/* Call To Action Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              {/* Primary CTA */}
              <a
                href="#projects"
                onClick={onViewWork}
                className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-9 py-4 rounded-full bg-white text-black font-bold text-sm sm:text-base tracking-wide shadow-xl hover:bg-neutral-100 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>View My Work</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>

              {/* Secondary CTA */}
              <a
                href="#contact"
                onClick={onContact}
                className="inline-flex items-center justify-center px-8 sm:px-9 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base tracking-wide border border-white/30 hover:border-white/70 backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Circular Play Reel Button (Resized & Balanced) */}
          <motion.div
            variants={playButtonVariants}
            className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center"
          >
            <div className="flex flex-col items-center gap-3 md:gap-4">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause Showreel' : 'Play Showreel'}
                className="group relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center bg-black/50 hover:bg-black/70 border-2 border-white/30 backdrop-blur-xl transition-all duration-500 cursor-pointer hover:scale-110 hover:border-[#ff2a2a] hover:shadow-[0_0_40px_rgba(255,42,42,0.65)] active:scale-95"
              >
                {/* Outer Ambient Pulse Ring */}
                <div
                  className={`absolute -inset-1.5 md:-inset-2 rounded-full border transition-all duration-700 pointer-events-none ${
                    isPlaying
                      ? 'border-[#ff2a2a]/70 animate-ping'
                      : 'border-white/15 group-hover:border-[#ff2a2a]/50'
                  }`}
                />

                {/* Rotating Dashed Track */}
                <div className="absolute inset-0.5 md:inset-1 rounded-full border border-dashed border-white/20 group-hover:border-[#ff2a2a]/60 transition-colors duration-500 animate-[spin_18s_linear_infinite] pointer-events-none" />

                {/* Icon Container with AnimatePresence */}
                <div className="relative z-10 text-white group-hover:text-[#ff2a2a] transition-colors duration-300">
                  <AnimatePresence mode="wait" initial={false}>
                    {isPlaying ? (
                      <motion.div
                        key="pause-icon"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center justify-center gap-1"
                      >
                        <div className="w-1.5 md:w-2 h-4 md:h-5 bg-current rounded-xs" />
                        <div className="w-1.5 md:w-2 h-4 md:h-5 bg-current rounded-xs" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="play-icon"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.2 }}
                        className="translate-x-0.5"
                      >
                        <svg
                          className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>

              {/* Dynamic Button Label + Mute Toggle */}
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-black tracking-[0.2em] text-white/90 group-hover:text-[#ff2a2a] uppercase select-none transition-colors">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isPlaying ? 'bg-[#ff2a2a] animate-pulse' : 'bg-white/40'
                  }`}
                />
                <span>{isPlaying ? 'PAUSE' : 'PLAY REEL'}</span>

                {/* Fallback Mute / Unmute Toggle */}
                <button
                  type="button"
                  onClick={toggleMute}
                  className="ml-1 p-1 rounded-full border border-white/20 bg-white/5 hover:border-[#ff2a2a] hover:bg-[#ff2a2a]/20 text-white/70 hover:text-white transition-all cursor-pointer active:scale-90"
                  title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                >
                  {isMuted ? (
                    <svg className="w-3 h-3 text-[#ff2a2a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Desktop Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer select-none z-20 group"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border border-white/20 group-hover:border-white/60 flex items-start justify-center p-1.5 transition-colors"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-[#ff2a2a]" />
        </motion.div>
      </motion.a>
    </section>
  );
}


