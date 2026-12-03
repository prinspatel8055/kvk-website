'use client';

import { Mail, MapPin, Phone, Building2, Clock } from 'lucide-react';
import FadeIn from '@/components/shared/FadeIn';
import { ContactBlockData } from '@/types/cms';

interface ContactModuleProps {
  id?: string;
  data: ContactBlockData;
  settings?: {
    theme?: 'light' | 'dark';
  };
}

export default function ContactModule({ id, data, settings }: ContactModuleProps) {
  const { title, subtitle } = data;
  const isDark = settings?.theme === 'dark';

  return (
    <section
      id={id}
      className={`py-16 md:py-24 relative overflow-hidden transition-colors ${
        isDark
          ? 'bg-gradient-to-b from-[var(--dark-surface)] to-[var(--midnight-navy)] text-white'
          : 'bg-white text-[var(--midnight-navy)]'
      }`}
    >
      <div className="section-container relative z-10">
        
        {/* Header */}
        <FadeIn variant="up" delay={0} className="max-w-2xl mb-12">
          <div className="text-xs font-semibold tracking-widest uppercase mb-3 text-[var(--secondary)]">
            Get in Touch
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {title || 'Office & Campus Address'}
          </h2>
          {subtitle && (
            <p className={`text-base leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
              {subtitle}
            </p>
          )}
        </FadeIn>

        {/* 2-Column Grid: Contact Info & Google Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Contact details cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <FadeIn variant="left" delay={100} className="space-y-6">
              
              {/* Department contact card */}
              <div className="bg-[#F6F8FB] dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                    style={{ background: 'linear-gradient(135deg, var(--royal-blue), var(--secondary))' }}
                  >
                    <Building2 size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-[var(--midnight-navy)] dark:text-white">
                      Krishi Vigyan Kendra, Mehsana
                    </div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                      ICAR Sponsored Centre
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin size={18} className="shrink-0 mt-1 text-[var(--secondary)]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">Location</div>
                      <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        Ganpat University Campus, Mehsana-Gozaria Highway,<br />
                        Kherva, Mehsana - 384012, Gujarat, India.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail size={18} className="shrink-0 mt-1 text-[var(--secondary)]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">Email</div>
                      <a 
                        href="mailto:kvkmehsana@gmail.com" 
                        className="text-sm text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                      >
                        kvkmehsana@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone size={18} className="shrink-0 mt-1 text-[var(--secondary)]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">Phone</div>
                      <a 
                        href="tel:+912762286082" 
                        className="text-sm text-slate-800 dark:text-slate-200 font-semibold hover:underline"
                      >
                        +91 2762 286082
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock size={18} className="shrink-0 mt-1 text-[var(--secondary)]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">Office Hours</div>
                      <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                        Monday – Saturday: 9:00 AM – 5:00 PM
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Specialization Tags */}
              <div className="flex gap-2 flex-wrap pt-2">
                {[
                  'Farmer Guidance & Training',
                  'Soil & Water Testing Lab',
                  'Front Line Demonstrations',
                  'Diagnostic Visits'
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1.5 rounded-full font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>

            </FadeIn>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 flex flex-col">
            <FadeIn
              variant="right"
              delay={200}
              className="w-full h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 shadow-sm relative flex flex-col"
            >
              <div className="bg-[#F6F8FB] dark:bg-slate-900 px-6 py-3 border-b border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <MapPin size={14} className="text-emerald-600" />
                  KVK Mehsana Campus Location Map
                </span>
                <a
                  href="https://maps.google.com/?q=Krishi+Vigyan+Kendra+Ganpat+University+Kherva+Mehsana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <div className="relative w-full flex-1 min-h-[340px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.4066437!2d72.7050!3d23.4400!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c44f983cd35c7%3A0x9d61f31d2f9e8b77!2sGanpat%20University!5e0!3m2!1sen!2sin!4v1688000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  className="w-full h-full min-h-[340px]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KVK Mehsana Campus Map"
                />
              </div>
            </FadeIn>
          </div>

        </div>

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
          {[
            { icon: Phone, title: 'Call Us', info: '+91 2762 286082', sub: 'Mon–Sat, 9AM–5PM', href: 'tel:+912762286082' },
            { icon: Mail, title: 'Email Us', info: 'kvkmehsana@gmail.com', sub: 'Response within 1–2 days', href: 'mailto:kvkmehsana@gmail.com' },
            { icon: MapPin, title: 'Visit Us', info: 'Kherva, Mehsana, Gujarat', sub: 'Campus & Demonstration Units', href: 'https://maps.google.com/?q=Ganpat+University' },
          ].map((item, idx) => (
            <FadeIn
              key={item.title}
              variant="up"
              delay={idx * 100}
              className="bg-[#F6F8FB] dark:bg-slate-900/40 rounded-xl p-6 text-center border border-slate-200/50 dark:border-slate-800/80 hover:border-emerald-600/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <item.icon size={20} />
              </div>
              <h4 className="text-sm font-bold mb-1 text-[var(--midnight-navy)] dark:text-white">{item.title}</h4>
              <a href={item.href} className="text-sm font-semibold mb-1 block text-emerald-700 dark:text-emerald-400 hover:underline">
                {item.info}
              </a>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.sub}</p>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
