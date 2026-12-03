import Link from 'next/link';
import { Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';
import OptimizedImage from '@/components/shared/OptimizedImage';
import FooterSearch from './FooterSearch';

export default function Footer({ footerData }: { footerData?: any }) {
  const currentYear = new Date().getFullYear();
  const tagline = footerData?.tagline || '';
  const rawCopyright = footerData?.copyright || `© Copyright ${currentYear}. Krishi Vigyan Kendra, Mehsana (ICAR). All rights reserved.`;
  const copyright = rawCopyright.includes('{year}')
    ? rawCopyright.replace(/\{year\}/g, currentYear.toString())
    : rawCopyright.replace(/©\s*Copyright\s*\d{4}/i, `© Copyright ${currentYear}`);
  const columns = footerData?.columns || [];
  const socials = footerData?.socials || [];
  const logoUrl = footerData?.logoUrl || '';
  const logoSize = footerData?.logoSize || 'md';



  return (
    <footer className="bg-[var(--dark-surface)] text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="KVK Mehsana Logo"
                className="mb-4 h-14 w-auto object-contain bg-white/95 p-1.5 rounded-lg shadow-sm"
              />
            ) : (
              <h3 className="text-[var(--secondary)] mb-4 text-xl font-bold font-heading">
                KVK Mehsana
              </h3>
            )}
            <p className="text-white/70 leading-relaxed text-sm">
              {tagline || 'Krishi Vigyan Kendra, Mehsana — Sponsored by ICAR, New Delhi, hosted by Mehsana District Education Foundation, Ganpat University. Dedicated to empowering farmers through agricultural technology assessment, demonstration, and capacity development.'}
            </p>
          </div>

          {/* Dynamic Columns */}
          {columns.map((col: any, idx: number) => (
            <div key={idx}>
              <h4 className="text-white mb-4 font-semibold text-sm uppercase tracking-wider">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map((link: any, lidx: number) => (
                  <li key={lidx}>
                    <Link href={link.href} className="text-white/70 hover:text-[var(--secondary)] transition-colors text-sm font-medium">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 4th Column: Search + Address */}
          <div>
            <h4 className="text-white mb-4 font-semibold text-sm uppercase tracking-wider">Office</h4>

            {/* Site Search */}
            <FooterSearch />

            {/* Address */}
            <address className="not-italic space-y-2">
              <div className="flex items-start gap-2 text-white/70 text-sm leading-snug">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--secondary)]" />
                <span>
                  Krishi Vigyan Kendra, Ganpat University Campus,<br />
                  Mehsana-Gozaria Highway, Kherva - 384012, Gujarat.
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Mail size={14} className="shrink-0 text-[var(--secondary)]" />
                <a href="mailto:kvkmehsana@gmail.com" className="hover:text-[var(--secondary)] transition-colors">
                  kvkmehsana@gmail.com
                </a>
              </div>
            </address>

            {/* Socials */}
            {socials.length > 0 && (
              <div className="flex space-x-4 mt-5">
                {socials.map((social: any, idx: number) => {
                  let Icon = Mail;
                  if (social.platform === 'linkedin') Icon = Linkedin;
                  if (social.platform === 'twitter') Icon = Twitter;
                  if (social.platform === 'youtube') Icon = Youtube;
                  return (
                    <a key={idx} href={social.url} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[var(--secondary)] transition-colors">
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-white/50 text-center">
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
