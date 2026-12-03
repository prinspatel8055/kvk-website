'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Building2, Award, Users, Sprout, TrendingUp } from 'lucide-react';

export interface CounterItem {
  id?: string;
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  icon?: string;
}

export interface CounterBlockData {
  title?: string;
  subtitle?: string;
  isSticky?: boolean;
  theme?: 'dark-green' | 'navy' | 'light';
  items?: CounterItem[];
}

interface CounterModuleProps {
  id?: string;
  data?: CounterBlockData;
  settings?: any;
}

const DEFAULT_ITEMS: CounterItem[] = [
  {
    id: 'villages',
    target: 100,
    suffix: '+',
    label: 'Adopted Villages',
    sublabel: 'દત્તક લીધેલા ગામો',
    icon: 'building'
  },
  {
    id: 'trainings',
    target: 500,
    suffix: '+',
    label: 'Trainings Conducted',
    sublabel: 'આયોજિત તાલીમો',
    icon: 'award'
  },
  {
    id: 'farmers',
    target: 25000,
    suffix: '+',
    label: 'Farmers Empowered',
    sublabel: 'સશક્ત ખેડૂતો',
    icon: 'users'
  },
  {
    id: 'demo-units',
    target: 15,
    suffix: '+',
    label: 'Demonstration Units',
    sublabel: 'નિદર્શન એકમો',
    icon: 'sprout'
  }
];

function getIcon(iconName?: string) {
  switch (iconName?.toLowerCase()) {
    case 'building':
    case 'home':
    case 'village':
      return <Building2 size={24} className="text-amber-300" />;
    case 'award':
    case 'certificate':
    case 'training':
      return <Award size={24} className="text-amber-300" />;
    case 'users':
    case 'farmers':
    case 'people':
      return <Users size={24} className="text-amber-300" />;
    case 'sprout':
    case 'leaf':
    case 'plant':
      return <Sprout size={24} className="text-amber-300" />;
    default:
      return <TrendingUp size={24} className="text-amber-300" />;
  }
}

// Single Animated Counter Card
function AnimatedCounterCard({ item, hasStarted }: { item: CounterItem; hasStarted: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!hasStarted) {
      setCurrent(0);
      return;
    }

    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds
    const endValue = item.target;

    const easeOutCubic = (x: number): number => {
      return 1 - Math.pow(1 - x, 3);
    };

    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const value = Math.floor(easedProgress * endValue);
      setCurrent(value);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCurrent(endValue);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [hasStarted, item.target]);

  return (
    <div className="group relative rounded-xl p-4 bg-white/5 hover:bg-white/10 border border-emerald-500/20 hover:border-emerald-400/40 backdrop-blur-md transition-all duration-300 flex items-center gap-3.5">
      {/* Icon Badge */}
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1E663B] to-[#2e7d32] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
        {getIcon(item.icon)}
      </div>

      {/* Numerical Stats & Text */}
      <div className="min-w-0 flex-1">
        <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-baseline gap-0.5">
          {item.prefix && <span className="text-amber-300 text-lg mr-0.5">{item.prefix}</span>}
          <span>{current.toLocaleString()}</span>
          {item.suffix && <span className="text-white font-extrabold">{item.suffix}</span>}
        </div>
        <div className="text-xs sm:text-sm font-medium text-emerald-200/90 truncate leading-snug mt-0.5">
          {item.label}
        </div>
        {item.sublabel && (
          <div className="text-[11px] text-emerald-300/60 truncate font-medium mt-0.5">
            {item.sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CounterModule({ id, data }: CounterModuleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const items = data?.items && data.items.length > 0 ? data.items : DEFAULT_ITEMS;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      {
        threshold: 0.2, // Triggers when 20% visible
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      id={id || 'home_counter'}
      ref={containerRef}
      className="relative z-20 w-full py-5 sm:py-6 px-4 bg-[#153826]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, index) => (
            <AnimatedCounterCard
              key={item.id || index}
              item={item}
              hasStarted={hasStarted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
