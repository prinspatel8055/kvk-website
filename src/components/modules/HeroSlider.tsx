'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Award, Sprout, Users, Building, ShieldCheck, ArrowRight, Play, Pause } from 'lucide-react';

export interface SlideItem {
  imageUrl: string;
  badge?: string;
  title: string;
  desc?: string;
  cta?: {
    label: string;
    href: string;
  };
}

const DEFAULT_SLIDES: SlideItem[] = [
  {
    imageUrl: '/uploads/2023/06/Gau-adharit-kheti-1.jpg',
    badge: 'Our New Initiative',
    title: 'Prakrutik Kheti — Natural Cow-Based Farming',
    desc: 'Promoting natural, sustainable and chemical-free agriculture across Mehsana district.',
    cta: { label: 'Explore Initiative', href: '/about-us' }
  },
  {
    imageUrl: '/uploads/2021/09/Chilli-IPM-Dhanpura_APR-scaled.jpg',
    badge: 'Field Demonstrations',
    title: 'Integrated Pest Management & Frontline Field Days',
    desc: 'Empowering small, marginal and progressive farmers with high-yield certified practices.',
    cta: { label: 'View Activities', href: '/activities' }
  },
  {
    imageUrl: '/uploads/2022/04/Krushi-Mela-2022_Prakrutik-Kheti-193-scaled.jpg',
    badge: 'Kisan Mela 2022',
    title: 'District Level Prakrutik Krishi Mela at KVK',
    desc: 'Gathering thousands of progressive farmers for natural farming demonstrations and technology displays.',
    cta: { label: 'View Gallery', href: '/photo-gallery' }
  },
  {
    imageUrl: '/uploads/2022/04/Krushi-Mela-2022_Prakrutik-Kheti-150-scaled.jpg',
    badge: 'Scientist-Farmer Interaction',
    title: 'Technical Guidance by Senior Scientists & Agricultural Experts',
    desc: 'Location-specific problem diagnosis, advisory services, and direct expert interaction.',
    cta: { label: 'Our Scientists', href: '/staff' }
  },
  {
    imageUrl: '/uploads/2022/04/Krushi-Mela-2022_Prakrutik-Kheti-107-scaled.jpg',
    badge: 'Exhibition & Demonstrations',
    title: 'Live Technology Assessment & Demonstration Units',
    desc: 'State-of-the-art demonstration units: Vermicomposting, Bio-pesticides, Soil Testing & Farm Machinery.',
    cta: { label: 'Demonstration Units', href: '/demonstration-units' }
  },
  {
    imageUrl: '/uploads/2023/06/New-Initiative-of-KVK.jpg',
    badge: 'Technology Transfer',
    title: 'Cutting-Edge Agricultural Innovations for Farmers',
    desc: 'Empowering farmers with modern micro-irrigation, seed production, and soil health management.',
    cta: { label: 'Soil Testing Lab', href: '/soil-and-water-testing-lab' }
  },
  {
    imageUrl: '/uploads/2022/04/DSC_0007-scaled.jpg',
    badge: 'Capacity Development',
    title: 'Farmer Training & Rural Women Empowerment',
    desc: 'Vocational training programs for farmers, rural youth, and extension personnel.',
    cta: { label: 'Farmer Corner', href: '/farmer-corner' }
  },
  {
    imageUrl: '/uploads/2021/08/Field-Day-Lucerna-Dagavadia-2-scaled.jpg',
    badge: 'On-Farm Trials',
    title: 'Frontline Fodder & Crop Demonstrations at Village Dagavadia',
    desc: 'Direct field testing and validation of agricultural technologies on farmers’ fields.',
    cta: { label: 'Contact KVK', href: '/contact-us' }
  }
];

interface HeroSliderProps {
  slides?: SlideItem[];
  stats?: Array<{ label: string; value: string }>;
}

export default function HeroSlider({ slides = DEFAULT_SLIDES, stats }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  }, [activeSlides.length]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, isPaused]);

  const defaultStats = [
    { value: '100+', label: 'Adopted Villages', icon: Building },
    { value: '500+', label: 'Trainings Conducted', icon: Award },
    { value: '25,000+', label: 'Farmers Empowered', icon: Users },
    { value: '15+', label: 'Demonstration Units', icon: Sprout }
  ];

  return (
    <div className="w-full bg-[#0E2419]">
      {/* Main Full-Width Hero Slider */}
      <div 
        className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[600px] overflow-hidden select-none group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides */}
        {activeSlides.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={`${slide.imageUrl}-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Background Image - High clarity, prominent */}
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                loading={index === 0 ? 'eager' : 'lazy'}
              />

              {/* Gentle gradient overlay only at the very bottom so images are 100% visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              {/* Floating Bottom Caption (Leaves 75% of the image totally open) */}
              <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 md:left-12 right-4 sm:right-auto md:max-w-2xl z-20">
                <div className="bg-[#0e2419]/80 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-4 sm:p-6 shadow-2xl">
                  {slide.badge && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      {slide.badge}
                    </div>
                  )}
                  <h2 className="text-white font-bold text-base sm:text-xl md:text-2xl leading-snug drop-shadow-md">
                    {slide.title}
                  </h2>
                  {slide.desc && (
                    <p className="text-emerald-100/90 text-xs sm:text-sm mt-1.5 line-clamp-2">
                      {slide.desc}
                    </p>
                  )}
                  {slide.cta && (
                    <div className="mt-3.5 flex items-center gap-3">
                      <Link
                        href={slide.cta.href}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#1E663B] to-[#2e7d32] hover:from-[#2e7d32] hover:to-[#1E663B] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all border border-emerald-400/30 cursor-pointer"
                      >
                        <span>{slide.cta.label}</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        href="/farmer-corner"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold rounded-lg backdrop-blur-sm transition-all border border-white/20 cursor-pointer"
                      >
                        <span>ખેડૂત ઉપયોગી માહિતી</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-[#1E663B] text-white backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer hover:scale-105"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-[#1E663B] text-white backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer hover:scale-105"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators & Auto-play Pause Toggle */}
        <div className="absolute bottom-3 sm:bottom-4 right-4 sm:right-8 z-30 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
          <button
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Play slider" : "Pause slider"}
            className="text-emerald-300 hover:text-white transition-colors cursor-pointer mr-1"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
          {activeSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === current
                  ? 'w-6 h-2 bg-amber-400'
                  : 'w-2 h-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
