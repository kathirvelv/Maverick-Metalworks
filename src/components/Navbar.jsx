import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS } from '../data/siteContent';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Subtle elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#0B0D10]/95 backdrop-blur-md border-zinc-800 shadow-lg shadow-black/40'
          : 'bg-[#0B0D10]/85 backdrop-blur-sm border-zinc-800/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] items-center h-20 gap-4">
          {/* Left: Brand Logo */}
          <div className="flex items-center justify-start">
            <Link
              to="/"
              className="inline-flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Maverick Metalworks Home"
            >
              <Logo />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center justify-center gap-1 lg:gap-2"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 lg:px-4 py-2 text-sm font-medium tracking-wide whitespace-nowrap rounded-md transition-colors duration-150 ${
                    isActive
                      ? 'text-white bg-zinc-800/70'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-[1px] h-0.5 bg-orange-500 rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: CTA Button + Mobile Hamburger */}
          <div className="flex items-center justify-end gap-3">
            <Link
              to="/quote"
              className="hidden md:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-zinc-950 font-semibold text-sm tracking-wide whitespace-nowrap transition-all duration-150 shadow-md shadow-orange-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center p-2.5 rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-zinc-800 bg-[#0F1217] px-4 pt-3 pb-5 space-y-2 shadow-2xl"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/60 border border-transparent'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-zinc-800/80">
            <Link
              to="/quote"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-md bg-orange-500 hover:bg-orange-400 text-zinc-950 font-semibold text-base tracking-wide transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
