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

        {/* Unified Reference-Inspired Skills Panel */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[32px] sm:rounded-[44px] p-7 sm:p-12 lg:p-14 border border-white/15 bg-gradient-to-br from-[#1d1216] via-[#140e12] to-[#0e0c10] shadow-[0_30px_90px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden"
        >
          {/* Subtle Inner Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-[radial-gradient(circle,rgba(255,42,42,0.18)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[radial-gradient(circle,rgba(255,42,42,0.1)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column: Languages (01), Backend & APIs (02), Databases (04) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-10 lg:pr-8 lg:border-r lg:border-white/10">
              {[skillCategories[0], skillCategories[1], skillCategories[3]].map((cat, idx) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl sm:text-2xl font-black italic tracking-tight text-white">
                      {cat.category}
                    </h3>
                    <span className="px-3 py-0.5 rounded-full border border-white/25 text-[10px] font-mono font-bold tracking-widest text-[#ff2a2a] uppercase">
                      {cat.tag}
                    </span>
                  </div>

                  <p className="text-xs text-white/55 leading-relaxed mb-4 max-w-md">
                    {cat.description}
                  </p>

                  {cat.category === 'Backend & APIs' ? (
                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.04, y: -2 }}
                          className="px-3.5 py-2 rounded-xl bg-black/45 border border-white/12 hover:border-[#ff2a2a]/60 text-xs font-semibold text-white/90 transition-all duration-200 cursor-default shadow-sm"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-y-2 text-xs sm:text-sm font-medium text-white/85">
                      {cat.skills.map((skill, sIdx) => (
                        <React.Fragment key={skill}>
                          <span className="hover:text-[#ff2a2a] transition-colors cursor-default">
                            {skill}
                          </span>
                          {sIdx < cat.skills.length - 1 && (
                            <span className="mx-3 text-white/25 select-none">|</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Right Column: Frontend (03), Tools & Platforms (05) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-10">
              {[skillCategories[2], skillCategories[4]].map((cat, idx) => {
                const mid = Math.ceil(cat.skills.length / 2);
                const leftList = cat.skills.slice(0, mid);
                const rightList = cat.skills.slice(mid);

                return (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.12 + idx * 0.08 }}
                    className="group"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-xl sm:text-2xl font-black italic tracking-tight text-white">
                        {cat.category}
                      </h3>
                      <span className="px-3 py-0.5 rounded-full border border-white/25 text-[10px] font-mono font-bold tracking-widest text-[#ff2a2a] uppercase">
                        {cat.tag}
                      </span>
                    </div>

                    <p className="text-xs text-white/55 leading-relaxed mb-5 max-w-md">
                      {cat.description}
                    </p>

                    {/* 2-Column Split List with Vertical Divider */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-0">
                      <ul className="space-y-2.5 sm:pr-6">
                        {leftList.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/85 hover:text-white transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a]/80 shrink-0" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="space-y-2.5 sm:pl-6 sm:border-l sm:border-white/15">
                        {rightList.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/85 hover:text-white transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a]/80 shrink-0" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

