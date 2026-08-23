import React from 'react';
import { motion } from 'framer-motion';

/**
 * Premium Categorized Skills Section Component
 * 
 * Features:
 * - 5 verified skill categories directly from resume
 * - Clean responsive 3-column grid architecture
 * - Pill-style interactive skill tags with hover scaling & red border glow
 * - Framer Motion staggered entrance animations
 * - Consistent dark cinematic styling (#0c0c0c base, #ff2a2a accents)
 */
export default function Skills() {
  const skillCategories = [
    {
      category: 'Languages',
      tag: '01 // Core',
      description: 'Foundational programming & query languages for algorithmic and system design.',
      colSpan: 'lg:col-span-1',
      skills: ['Java', 'JavaScript (ES6+)', 'C++', 'C', 'SQL'],
    },
    {
      category: 'Backend & APIs',
      tag: '02 // Systems',
      description: 'Enterprise frameworks, microservices, secure authentication, and REST APIs.',
      colSpan: 'md:col-span-2 lg:col-span-2',
      skills: [
        'Spring Boot',
        'Spring Security',
        'Spring Data MongoDB',
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'JWT Authentication',
        'BCrypt',
        'CORS',
      ],
    },
    {
      category: 'Frontend',
      tag: '03 // Interface',
      description: 'Modern component architectures, fluid motion choreography, and responsive styling.',
      colSpan: 'lg:col-span-1',
      skills: [
        'React.js',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Framer Motion',
        'React Router',
      ],
    },
    {
      category: 'Databases',
      tag: '04 // Storage',
      description: 'Document and relational database design, indexing, ORMs, and cloud clusters.',
      colSpan: 'lg:col-span-1',
      skills: [
        'MongoDB (Atlas, Mongoose)',
        'MySQL',
        'Oracle',
      ],
    },
    {
      category: 'Tools & Platforms',
      tag: '05 // Ecosystem',
      description: 'Build tools, version control, API testing suites, cloud deployment, and IDEs.',
      colSpan: 'lg:col-span-1',
      skills: [
        'Maven',
        'Git',
        'GitHub',
        'Postman',
        'IntelliJ IDEA',
        'VS Code',
        'Cloudinary',
        'Vercel',
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-[#0c0c0c] select-none overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(255,42,42,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#ff2a2a] text-sm font-bold tracking-widest uppercase">02 // Arsenal</span>
          <div className="h-[1px] w-16 bg-[#ff2a2a]/40" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-tight text-white">
              Skills & <span className="text-stroke-white-responsive">Expertise</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/60 font-normal max-w-xl leading-relaxed">
              A comprehensive technical breakdown across enterprise backend systems, modern frontend engineering, databases, and developer tooling.
            </p>
          </div>

          <div className="text-xs font-mono text-white/40 tracking-widest uppercase hidden lg:block">
            Production-Ready Stack // 2026
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`p-7 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#ff2a2a]/50 hover:bg-white/[0.035] transition-all duration-300 flex flex-col justify-between group shadow-xl ${cat.colSpan}`}
            >
              <div>
                {/* Category Meta Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono font-bold tracking-widest text-[#ff2a2a] uppercase">
                    {cat.tag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#ff2a2a] transition-colors" />
                </div>

                {/* Category Title */}
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-white transition-colors mb-2 uppercase tracking-tight">
                  {cat.category}
                </h3>

                {/* Description */}
                <p className="text-xs text-white/50 leading-relaxed mb-6 font-normal">
                  {cat.description}
                </p>
              </div>

              {/* Skill Badges / Pills */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#ff2a2a]/70 hover:bg-[#ff2a2a]/10 hover:text-white text-xs font-semibold tracking-wide text-white/80 transition-all duration-200 cursor-default shadow-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a]/70 group-hover:bg-[#ff2a2a]" />
                    <span>{skill}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

