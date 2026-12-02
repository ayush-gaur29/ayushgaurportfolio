import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, ArrowUpRight } from 'lucide-react';
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

/**
 * Skiper 49 Coverflow Carousel (adapted for portfolio dark theme)
 * Displays project front-page previews with 3D coverflow perspective,
 * navigation controls, pagination, and active-slide sync.
 */
export default function Skiper49Carousel({
  projects,
  activeIndex,
  onSlideChange,
  showPagination = true,
  showNavigation = true,
  autoplay = false,
  className = '',
}) {
  const canLoop = projects.length >= 4;

  const css = `
    .skiper49-carousel {
      width: 100%;
      padding-top: 12px;
      padding-bottom: 52px !important;
    }

    .skiper49-carousel .swiper-slide {
      background-position: center;
      background-size: cover;
      width: 290px;
      transition: transform 0.35s ease, opacity 0.35s ease;
    }

    @media (min-width: 640px) {
      .skiper49-carousel .swiper-slide {
        width: 440px;
      }
    }

    @media (min-width: 1024px) {
      .skiper49-carousel .swiper-slide {
        width: 540px;
      }
    }

    .skiper49-carousel .swiper-slide:not(.swiper-slide-active) {
      opacity: 0.55;
    }

    .skiper49-carousel .swiper-pagination-bullet {
      background-color: rgba(255, 255, 255, 0.3) !important;
      opacity: 1 !important;
      width: 8px;
      height: 8px;
      transition: all 0.25s ease;
    }

    .skiper49-carousel .swiper-pagination-bullet-active {
      background-color: #ff2a2a !important;
      width: 24px;
      border-radius: 9999px;
    }
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`relative w-full ${className}`}
    >
      <style>{css}</style>

      <Swiper
        key={projects.map((p) => p.id).join('-')}
        spaceBetween={0}
        autoplay={
          autoplay
            ? {
                delay: 3500,
                disableOnInteraction: true,
                pauseOnMouseEnter: true,
              }
            : false
        }
        effect="coverflow"
        grabCursor
        slidesPerView="auto"
        centeredSlides
        loop={canLoop}
        slideToClickedSlide
        coverflowEffect={{
          rotate: 35,
          stretch: 0,
          depth: 120,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={showPagination ? { clickable: true } : false}
        navigation={
          showNavigation
            ? {
                nextEl: '.skiper49-next',
                prevEl: '.skiper49-prev',
              }
            : false
        }
        onSlideChange={(swiper) => {
          if (onSlideChange) {
            onSlideChange(swiper.realIndex);
          }
        }}
        className="skiper49-carousel"
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
      >
        {projects.map((project, index) => {
          const isActive = index === activeIndex;

          return (
            <SwiperSlide key={project.id}>
              <div
                className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 bg-[#141414] shadow-2xl ${
                  isActive
                    ? 'border-[#ff2a2a]/70 shadow-[0_20px_50px_rgba(255,42,42,0.18)]'
                    : 'border-white/10'
                }`}
              >
                {/* Browser Chrome Top Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-black/70 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a2a]/80" />
                  </div>
                  <span className="text-[10px] font-mono text-white/45 truncate max-w-[180px] sm:max-w-[260px]">
                    {project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} live`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-white/50 hover:text-[#ff2a2a] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project Front-Page Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={project.image}
                    alt={`${project.title} front page preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 pointer-events-none">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff2a2a]">
                        {project.category}
                      </span>
                      <h4 className="text-base sm:text-lg font-black text-white uppercase tracking-tight leading-tight">
                        {project.title}
                      </h4>
                    </div>
                    {project.isFeatured && (
                      <span className="px-2 py-0.5 rounded-full bg-[#ff2a2a]/20 text-[#ff2a2a] border border-[#ff2a2a]/40 text-[10px] font-bold">
                        FEATURED
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}

        {showNavigation && (
          <>
            <button
              type="button"
              aria-label="Previous project"
              className="skiper49-prev hidden sm:flex absolute left-2 top-1/2 -translate-y-8 z-20 w-11 h-11 rounded-full bg-black/70 backdrop-blur-md border border-white/15 hover:border-[#ff2a2a] hover:bg-[#ff2a2a] items-center justify-center text-white transition-all duration-200 cursor-pointer shadow-lg"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              className="skiper49-next hidden sm:flex absolute right-2 top-1/2 -translate-y-8 z-20 w-11 h-11 rounded-full bg-black/70 backdrop-blur-md border border-white/15 hover:border-[#ff2a2a] hover:bg-[#ff2a2a] items-center justify-center text-white transition-all duration-200 cursor-pointer shadow-lg"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </Swiper>
    </motion.div>
  );
}
