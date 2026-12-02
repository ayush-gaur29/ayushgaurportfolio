import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Skiper49Carousel from './ui/Skiper49Carousel';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'frontend', label: 'Frontend Projects' },
  { id: 'fullstack', label: 'Full Stack Projects' },
  { id: 'mobile', label: 'Mobile Apps UI' },
];

const PROJECTS = [
  // Full Stack Projects
  {
    id: '01',
    type: 'fullstack',
    title: 'PGHUB',
    tagline: 'PG Accommodation Finder',
    category: 'FULL STACK / ACCOMMODATION / 2026',
    desc: 'Full-stack PG accommodation platform with Tenant, Landlord, and Admin roles, JWT-based authentication, and Cloudinary-powered property image storage.',
    tags: ['Spring Boot', 'React', 'MongoDB', 'Cloudinary'],
    liveUrl: 'https://pg-hub-sigma.vercel.app/',
    image: '/projects/pghub.png',
    isFeatured: true,
  },
  {
    id: '02',
    type: 'fullstack',
    title: 'REDROUTE',
    tagline: 'Blood Donor Finder Platform',
    category: 'MERN STACK / HEALTHCARE / 2026',
    desc: 'Full-stack blood donor–recipient matching platform with real-time search, EmailJS-powered notifications, and smooth Framer Motion animations.',
    tags: ['React', 'Node.js', 'MongoDB', 'EmailJS'],
    liveUrl: 'https://react-router-azure-omega.vercel.app/',
    image: '/projects/redroute.png',
    isFeatured: false,
  },
  {
    id: '03',
    type: 'fullstack',
    title: 'HIGHLANDER GOLD & SILVER',
    tagline: 'Rare Coins & Bullion Platform',
    category: 'FULL STACK / E-COMMERCE / 2026',
    desc: 'Full-stack precious metals and rare coin showcase featuring dynamic inventory browsing, inquiry workflows, and responsive product presentation.',
    tags: ['React', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://highlander-gold-and-silver.vercel.app/',
    image: '/projects/highlander.png',
    isFeatured: false,
  },
  {
    id: '04',
    type: 'fullstack',
    title: 'ARMORER FIREARMS',
    tagline: 'Obsidian Archive Catalog',
    category: 'FULL STACK / ARCHIVE / 2026',
    desc: 'Full-stack catalog and archive web application built with structured item filtering, detailed product views, and a sleek dark-mode interface.',
    tags: ['React', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://obsidian-archive-cyan.vercel.app/',
    image: '/projects/armorer.jpg',
    isFeatured: false,
  },
  {
    id: '05',
    type: 'fullstack',
    title: 'MONTOYA TENNIS',
    tagline: 'Professional Tennis Coaching',
    category: 'FULL STACK / SPORTS / 2026',
    desc: 'Full-stack coaching and booking platform designed for scheduling lessons, showcasing training programs, and managing client inquiries.',
    tags: ['React', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://montoya-tennis-website.vercel.app/',
    image: '/projects/montoya.jpg',
    isFeatured: false,
  },

  // Frontend Projects
  {
    id: '06',
    type: 'frontend',
    title: 'DERMAÉ',
    tagline: 'Personalized Skincare & Aesthetics',
    category: 'FRONTEND / HEALTH & BEAUTY / 2026',
    desc: 'Modern, responsive skincare and aesthetics web experience featuring clean editorial typography, smooth transitions, and conversion-focused sections.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://dermae-ten.vercel.app/',
    image: '/projects/dermae.png',
    isFeatured: false,
  },
  {
    id: '07',
    type: 'frontend',
    title: 'VENDASTA',
    tagline: 'AI Workforce & Business Growth Platform',
    category: 'FRONTEND / SAAS / 2026',
    desc: 'High-impact SaaS landing and product showcase highlighting AI workforce automation, interactive UI blocks, and responsive layout architecture.',
    tags: ['React', 'Tailwind CSS', 'Responsive UI'],
    liveUrl: 'https://vendasta.pages.dev/',
    image: '/projects/vendasta.png',
    isFeatured: false,
  },
  {
    id: '08',
    type: 'frontend',
    title: 'PRECIOUS METALS',
    tagline: 'Consulting & Resource Advisory',
    category: 'FRONTEND / CONSULTING / 2026',
    desc: 'Corporate consulting interface crafted for clarity and trust, presenting advisory services and strategic resource insights across all viewports.',
    tags: ['React', 'Tailwind CSS', 'UI Design'],
    liveUrl: 'https://preciousmetals.vercel.app/',
    image: '/projects/preciousmetals.png',
    isFeatured: false,
  },
  {
    id: '09',
    type: 'frontend',
    title: 'SOLAR DEPOT',
    tagline: 'Intelligent Solar Innovation',
    category: 'FRONTEND / CLEAN ENERGY / 2026',
    desc: 'Clean-energy web platform showcasing solar solutions, interactive product highlights, and streamlined lead-capture flows.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://solar-eight-nu.vercel.app/',
    image: '/projects/solardepot.png',
    isFeatured: false,
  },
  {
    id: '10',
    type: 'frontend',
    title: 'UPSKILL ACADEMY',
    tagline: 'Interactive Learning Platform',
    category: 'FRONTEND / EDTECH / 2026',
    desc: 'EdTech frontend interface built for course discovery, structured curriculum navigation, and an engaging student onboarding experience.',
    tags: ['React', 'Tailwind CSS', 'UI/UX'],
    liveUrl: 'https://upskill-academy-peach.vercel.app/',
    image: '/projects/upskill.png',
    isFeatured: false,
  },
  {
    id: '11',
    type: 'frontend',
    title: 'CIVICPULSE',
    tagline: 'Civic Issue Reporting Platform',
    category: 'REACT / CIVIC TECH / 2026',
    desc: 'Civic issue-reporting platform enabling citizens to submit, track, and monitor local problems with real-time status transparency and dynamic routing.',
    tags: ['React', 'React Router', 'Tailwind CSS'],
    liveUrl: 'https://civic-pulse-theta.vercel.app/',
    image: '/projects/civicpulse.png',
    isFeatured: false,
  },

  // Mobile Apps UI
  {
    id: '12',
    type: 'mobile',
    title: 'NO-TECH HVAC',
    tagline: 'Industrial Modular Climate Systems',
    category: 'MOBILE UI / INDUSTRIAL / 2026',
    desc: 'Mobile-first UI prototype for modular HVAC control, system diagnostics, and field service workflows tailored for industrial operators.',
    tags: ['Mobile UI', 'React', 'Tailwind CSS'],
    liveUrl: 'https://notechsystems.pages.dev/',
    image: '/projects/notech.jpg',
    isFeatured: false,
  },
  {
    id: '13',
    type: 'mobile',
    title: 'OPTIC NERVE',
    tagline: 'Direct Research & Military History',
    category: 'MOBILE UI / RESEARCH / 2026',
    desc: 'Mobile application UI designed for structured historical archives, polemology research reading, and distraction-free mobile navigation.',
    tags: ['Mobile UI', 'React', 'Responsive Design'],
    liveUrl: 'https://optic-nerve-direct-research.vercel.app/',
    image: '/projects/opticnerve.png',
    isFeatured: false,
  },
  {
    id: '14',
    type: 'mobile',
    title: 'SOLAR DEPOT APP',
    tagline: 'Smart Solar Companion Mobile UI',
    category: 'MOBILE UI / CLEAN ENERGY / 2026',
    desc: 'Mobile companion interface for monitoring solar energy output, managing installation milestones, and accessing customer support on the go.',
    tags: ['Mobile UI', 'React', 'Tailwind CSS'],
    liveUrl: 'https://solar-depot-app.vercel.app/',
    image: '/projects/solardepotapp.png',
    isFeatured: false,
  },
  {
    id: '15',
    type: 'mobile',
    title: 'OCEAN WEST',
    tagline: 'Fine Catering Mobile Experience',
    category: 'MOBILE UI / HOSPITALITY / 2026',
    desc: 'Mobile-optimized catering and menu exploration UI crafted for browsing curated dining packages and requesting event bookings.',
    tags: ['Mobile UI', 'React', 'UI/UX'],
    liveUrl: 'https://ocean-west-app-gilt.vercel.app/',
    image: '/projects/oceanwest.png',
    isFeatured: false,
  },
  {
    id: '16',
    type: 'mobile',
    title: 'AUTOMEDIC',
    tagline: 'Premium Mobile Auto Mechanic',
    category: 'MOBILE UI / AUTOMOTIVE / 2026',
    desc: 'On-demand mobile auto service UI allowing vehicle owners to book diagnostics, select repair packages, and track technician arrival.',
    tags: ['Mobile UI', 'React', 'Tailwind CSS'],
    liveUrl: 'https://automedic.pages.dev/',
    image: '/projects/automedic.png',
    isFeatured: false,
  },
  {
    id: '17',
    type: 'mobile',
    title: 'ARCHER CONSTRUX',
    tagline: 'General Contracting Mobile App UI',
    category: 'MOBILE UI / CONSTRUCTION / 2026',
    desc: 'Mobile application interface for showcasing construction services, project portfolios, and streamlined estimate requests.',
    tags: ['Mobile UI', 'React', 'Tailwind CSS'],
    liveUrl: 'https://archerconstrux.pages.dev/',
    image: '/projects/archerconstrux.png',
    isFeatured: false,
  },
];

/**
 * Featured Projects Section Component
 * Category-filtered showcase with Skiper 49 Coverflow Carousel and synchronized project spotlight.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const categoryCounts = useMemo(() => {
    const counts = { all: PROJECTS.length, frontend: 0, fullstack: 0, mobile: 0 };
    for (const project of PROJECTS) {
      if (counts[project.type] !== undefined) {
        counts[project.type] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.type === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [activeCategory]);

  const activeProject = filteredProjects[activeSlideIndex] || filteredProjects[0];
  const activeLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label;

  return (
    <section id="projects" className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#0e0e0e] select-none overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[radial-gradient(circle,rgba(255,42,42,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#ff2a2a] text-sm font-bold tracking-widest uppercase">03 // Selected Works</span>
              <div className="h-[1px] w-16 bg-[#ff2a2a]/40" />
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-tight text-white">
              Featured <span className="text-[#ff2a2a]">Projects</span>
            </h2>
          </div>

          <div className="text-xs font-mono text-white/40 tracking-widest uppercase hidden lg:block">
            Production Deployments // 2026
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-10 sm:mb-12"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300 border flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#ff2a2a] border-[#ff2a2a] text-white shadow-[0_8px_24px_rgba(255,42,42,0.28)]'
                    : 'bg-white/[0.03] border-white/10 text-white/65 hover:border-white/25 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/25 text-white' : 'bg-white/10 text-white/50'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skiper 49 Coverflow Carousel + Active Project Spotlight */}
        {filteredProjects.length > 0 && activeProject ? (
          <div className="space-y-8">
            <Skiper49Carousel
              projects={filteredProjects}
              activeIndex={activeSlideIndex}
              onSlideChange={setActiveSlideIndex}
              showPagination
              showNavigation
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className={`p-7 sm:p-10 rounded-3xl transition-all duration-500 group flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8 relative overflow-hidden shadow-2xl ${
                  activeProject.isFeatured
                    ? 'bg-white/[0.035] border-2 border-[#ff2a2a]/50 hover:border-[#ff2a2a] hover:bg-white/[0.05] hover:shadow-[0_20px_50px_rgba(255,42,42,0.15)]'
                    : 'bg-white/[0.02] border border-white/10 hover:border-[#ff2a2a]/60 hover:bg-white/[0.04]'
                }`}
              >
                {/* Left Details */}
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#ff2a2a] uppercase tracking-widest mb-3">
                    <span>{activeProject.category}</span>
                    {activeProject.isFeatured && (
                      <span className="px-2 py-0.5 rounded-full bg-[#ff2a2a]/15 text-[#ff2a2a] border border-[#ff2a2a]/30 text-[10px] font-bold">
                        FEATURED
                      </span>
                    )}
                    <span className="text-white/35">
                      // {String(activeSlideIndex + 1).padStart(2, '0')} OF {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-black text-white group-hover:text-[#ff2a2a] transition-colors mb-3 sm:mb-4 uppercase tracking-tight flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span>{activeProject.title}</span>
                    <span className="text-xs sm:text-sm font-mono font-normal text-white/50 lowercase tracking-normal">
                      — {activeProject.tagline}
                    </span>
                  </h3>

                  <p className="text-sm sm:text-base text-white/65 leading-relaxed font-normal">
                    {activeProject.desc}
                  </p>
                </div>

                {/* Right Controls & Tech Pills */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between lg:justify-end gap-4 lg:self-center shrink-0">
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80 group-hover:border-white/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo of ${activeProject.title}`}
                      className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#ff2a2a] group-hover:bg-[#ff2a2a] flex items-center justify-center text-white transition-all duration-300 shadow-md hover:scale-110 active:scale-95 cursor-pointer shrink-0"
                    >
                      <svg
                        className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-10 sm:p-14 rounded-3xl bg-white/[0.02] border border-dashed border-white/15 text-center">
            <p className="text-xs font-mono text-[#ff2a2a] uppercase tracking-widest mb-2">
              {activeLabel}
            </p>
            <p className="text-base sm:text-lg text-white/70 font-medium">
              Projects in this category will be added shortly.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}


