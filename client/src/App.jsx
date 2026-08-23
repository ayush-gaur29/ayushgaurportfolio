import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Process from './components/Process';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0c0c0c] text-white font-sans selection:bg-[#ff2a2a] selection:text-white">
      {/* Fullscreen Luxury Preloader */}
      <Preloader
        text="Ayush."
        fillDuration={1.6}
        pauseDuration={0.35}
        exitDuration={0.85}
      />

      {/* Global Navbar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        <Hero
          videoSrc="/REFERENCE.mp4"
          onViewWork={() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onContact={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <About />
        <Skills />
        <Process />
        <Projects />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}



