import React from 'react';

export default function Services() {
  const services = [
    {
      step: '01',
      title: 'Full Stack Development',
      desc: 'End-to-end web applications with React.js, Next.js, Node.js, Express, and modern REST / GraphQL APIs.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Express'],
    },
    {
      step: '02',
      title: 'Frontend & Creative UI',
      desc: 'Award-winning interactive layouts, fluid Framer Motion animations, high responsiveness, and Tailwind styling.',
      tags: ['Tailwind CSS', 'Framer Motion', 'TypeScript', 'AOS'],
    },
    {
      step: '03',
      title: 'Performance & Scalability',
      desc: 'Optimized lighthouse scores, cloud deployments, state caching, responsive design, and SEO enhancements.',
      tags: ['Vite', 'Docker', 'AWS', 'Redis'],
    },
  ];

  return (
    <section id="skills" className="relative py-32 px-6 sm:px-10 lg:px-16 bg-[#0c0c0c] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#ff2a2a] text-sm font-bold tracking-widest uppercase">02 // Expertise</span>
          <div className="h-[1px] w-16 bg-[#ff2a2a]/40" />
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-tight text-white mb-16">
          Core <span className="text-stroke-white-responsive">Capabilities</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.step}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#ff2a2a]/60 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="text-xs font-mono font-bold text-[#ff2a2a] mb-6 block">
                  SERVICE // {service.step}
                </span>
                <h3 className="text-2xl font-black text-white group-hover:text-[#ff2a2a] transition-colors mb-4 uppercase">
                  {service.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-8">
                  {service.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 text-[11px] font-semibold tracking-wider text-white/70 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

