import React from 'react';
import { motion } from 'framer-motion';

/**
 * Featured Projects Section Component
 * 
 * Sourced from verified resume projects:
 * 1. PGHub — Full-stack PG Accommodation Finder (Spring Boot, React, MongoDB, Cloudinary)
 * 2. RedRoute — MERN Stack Blood Donor Matching Platform (React, Node.js, MongoDB, EmailJS)
 * 3. CivicPulse — Civic Tech Issue Reporting Platform (React, React Router, Tailwind CSS)
 */
export default function Projects() {
  const projects = [
    {
      id: '01',
      title: 'PGHUB',
      tagline: 'PG Accommodation Finder',
      category: 'FULL STACK / ACCOMMODATION / 2026',
      desc: 'Full-stack PG accommodation platform with Tenant, Landlord, and Admin roles, JWT-based authentication, and Cloudinary-powered property image storage.',
      tags: ['Spring Boot', 'React', 'MongoDB', 'Cloudinary'],
      liveUrl: 'https://pg-hub-sigma.vercel.app/',
      isFeatured: true,
    },
    {
      id: '02',
      title: 'REDROUTE',
      tagline: 'Blood Donor Finder Platform',
      category: 'MERN STACK / HEALTHCARE / 2026',
      desc: 'Full-stack blood donor–recipient matching platform with real-time search, EmailJS-powered notifications, and smooth Framer Motion animations.',
      tags: ['React', 'Node.js', 'MongoDB', 'EmailJS'],
      liveUrl: 'https://react-router-azure-omega.vercel.app',
      isFeatured: false,
    },
    {
      id: '03',
      title: 'CIVICPULSE',
      tagline: 'Civic Issue Reporting Platform',
      category: 'REACT / CIVIC TECH / 2026',
      desc: 'Civic issue-reporting platform enabling citizens to submit, track, and monitor local problems with real-time status transparency and dynamic routing.',
      tags: ['React', 'React Router', 'Tailwind CSS'],
      liveUrl: 'https://civic-pulse-theta.vercel.app/',
      isFeatured: false,
    },
  ];

  return (
    <section id="projects" className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#0e0e0e] select-none overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[radial-gradient(circle,rgba(255,42,42,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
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

        {/* 3-Card Vertical Stack Layout */}
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`p-8 sm:p-12 rounded-3xl transition-all duration-500 group flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden shadow-2xl ${
                project.isFeatured
                  ? 'bg-white/[0.035] border-2 border-[#ff2a2a]/50 hover:border-[#ff2a2a] hover:bg-white/[0.05] hover:shadow-[0_20px_50px_rgba(255,42,42,0.15)]'
                  : 'bg-white/[0.02] border border-white/10 hover:border-[#ff2a2a]/60 hover:bg-white/[0.04]'
              }`}
            >
              {/* Left Details */}
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#ff2a2a] uppercase tracking-widest mb-3">
                  <span>{project.category}</span>
                  {project.isFeatured && (
                    <span className="px-2 py-0.5 rounded-full bg-[#ff2a2a]/15 text-[#ff2a2a] border border-[#ff2a2a]/30 text-[10px] font-bold">
                      FEATURED
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white group-hover:text-[#ff2a2a] transition-colors mb-4 uppercase tracking-tight flex items-baseline gap-3">
                  <span>{project.title}</span>
                  <span className="text-xs sm:text-sm font-mono font-normal text-white/50 lowercase tracking-normal">
                    — {project.tagline}
                  </span>
                </h3>

                <p className="text-sm sm:text-base text-white/65 leading-relaxed font-normal">
                  {project.desc}
                </p>
              </div>

              {/* Right Controls & Tech Pills */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:self-center">
                {/* Tech Pill Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80 group-hover:border-white/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Circular Interactive Arrow Button */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open live demo of ${project.title}`}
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


