import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Facebook, Instagram, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#090B0E] text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="Maverick Metalworks Home">
              <Logo />
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              Heavy-duty welding, precision CNC plasma cutting, and custom off-road
              fabrication serving Fuquay-Varina and surrounding North Carolina trails
              and job sites.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maverick Metalworks on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white hover:border-orange-500/50 transition-colors"
              >
                <Facebook className="w-4 h-4 text-orange-500" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Maverick Metalworks on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white hover:border-orange-500/50 transition-colors"
              >
                <Instagram className="w-4 h-4 text-orange-500" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-zinc-200">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-orange-400 transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium transition-colors"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-zinc-200">
              Shop Location &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-zinc-300">{SITE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-zinc-300 hover:text-orange-400 transition-colors font-medium"
                  >
                    Phone: {SITE_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-zinc-300">
                  <strong className="text-zinc-200 font-medium">Hours:</strong>{' '}
                  {SITE_INFO.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{SITE_INFO.copyright}</p>
          <p className="font-mono tracking-wider uppercase text-zinc-600">
            Fuquay-Varina, North Carolina
          </p>
        </div>
      </div>
    </footer>
  );
}
