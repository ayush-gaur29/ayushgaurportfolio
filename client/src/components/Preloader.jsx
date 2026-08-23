import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Modern Fullscreen Luxury Preloader Component
 *
 * Design & Animation Specs:
 * - Solid bright red background (#ff2a2a) with high z-index (100000+)
 * - Centered logo typography: "Ayush." in heavy black weight with tight letter spacing
 * - Two-layer water-fill clip-path animation rising smoothly from bottom to top (1.6s)
 * - Shutter opening exit effect sliding upward with logo scale & fade polish
 * - AnimatePresence integration for clean unmounting
 */
export default function Preloader({
  text = 'Ayush.',
  fillDuration = 1.6,
  pauseDuration = 0.35,
  exitDuration = 0.85,
  onLoadingComplete,
  isLoading = true,
}) {
  const [isVisible, setIsVisible] = useState(isLoading);

  useEffect(() => {
    if (!isLoading) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    // Prevent body scrolling while preloader is active
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Total display duration before triggering upward shutter exit
    const totalDisplayTime = (fillDuration + pauseDuration) * 1000;
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, totalDisplayTime);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [fillDuration, pauseDuration, isLoading]);

  // Luxury cinematic easing curves
  // cubic-bezier(0.65, 0, 0.35, 1) for smooth water-fill
  const fillEase = [0.65, 0, 0.35, 1];
  // cubic-bezier(0.76, 0, 0.24, 1) for award-winning agency shutter reveal
  const shutterEase = [0.76, 0, 0.24, 1];

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        document.body.style.overflow = '';
        if (onLoadingComplete) {
          onLoadingComplete();
        }
      }}
    >
      {isVisible && (
        <motion.div
          key="luxury-preloader-shutter"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: exitDuration,
              ease: shutterEase,
            },
          }}
          className="fixed inset-0 z-[100000] flex items-center justify-center overflow-hidden bg-[#ff2a2a] select-none"
          style={{ willChange: 'transform' }}
          role="status"
          aria-live="polite"
          aria-label="Loading site"
        >
          {/* Centered Logo Container */}
          <motion.div
            className="relative flex items-center justify-center px-6"
            exit={{
              scale: 0.94,
              opacity: 0,
              transition: {
                duration: 0.4,
                ease: [0.32, 0, 0.67, 0],
              },
            }}
          >
            {/* Background Layer: Dark Transparent Text */}
            <span
              className="text-black/20 font-black tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] leading-none select-none font-sans"
              aria-hidden="true"
            >
              {text}
            </span>

            {/* Foreground Layer: White Text with Water-Fill Clip-Path Animation */}
            <motion.span
              className="absolute inset-0 flex items-center justify-center text-white font-black tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] leading-none select-none font-sans"
              initial={{
                clipPath: 'inset(100% 0% 0% 0%)',
              }}
              animate={{
                clipPath: 'inset(0% 0% 0% 0%)',
              }}
              transition={{
                duration: fillDuration,
                ease: fillEase,
                delay: 0.1,
              }}
            >
              {text}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}