import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  MapPin,
  Shield,
  Sparkles,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { CORE_CAPABILITIES, SHOP_HIGHLIGHTS, SITE_INFO } from '../data/siteContent';

const CAPABILITY_ICONS = {
  'off-road': Shield,
  'cnc-plasma': Cpu,
  commercial: Wrench,
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-[#0B0D10]">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/hero-welding.jpg"
            alt="Welder fabricating heavy-duty steel bumper with sparks flying at Maverick Metalworks"
            className="h-full w-full object-cover object-center opacity-60 animate-slow-zoom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-[#0B0D10]/50"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
          <div className="max-w-3xl space-y-6">
            {/* Location Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="font-mono text-xs font-medium tracking-widest uppercase text-zinc-200">
                Fuquay-Varina, NC • Custom Welding &amp; Fab
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.04]">
              Heavy-Duty Welding &amp; Custom Off-Road Fabrication in Fuquay-Varina
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg lg:text-xl text-zinc-300 leading-relaxed max-w-2xl">
              From precision CNC plasma cutting to bulletproof roll cages and commercial
              equipment repairs.{' '}
              <span className="text-white font-semibold">Built tough. Built to last.</span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-zinc-950 font-bold text-sm sm:text-base tracking-wide transition-all shadow-lg shadow-orange-500/25"
              >
                <span>Request a Custom Build</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/custom-fab"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-zinc-900/85 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 text-white font-semibold text-sm sm:text-base tracking-wide backdrop-blur-sm transition-all"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>

          {/* Aligned Key Shop Specs Strip */}
          <div className="mt-14 pt-8 border-t border-zinc-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-orange-400">
                CNC Capacity
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                4ft × 8ft Table
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-orange-400">
                Cut Precision
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                +/- 0.030&quot; Accuracy
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-orange-400">
                Plate Thickness
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                16-Ga to 1/2&quot; Steel
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-orange-400">
                Workshop Access
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                By Appointment Only
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Summary */}
      <section className="py-16 sm:py-24 bg-[#0D1014] bg-blueprint-grid border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              Built Where Regular Shops Tap Out
            </h2>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              We tackle the projects regular shops turn down. Our core services include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((cap) => {
              const Icon = CAPABILITY_ICONS[cap.id] || Wrench;
              return (
                <article
                  key={cap.id}
                  className="group h-full flex flex-col rounded-lg border border-zinc-800 bg-[#13171E] p-7 hover:border-orange-500/50 transition-all duration-200 shadow-lg shadow-black/30"
                >
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-orange-500/10 border border-orange-500/30 text-orange-400 group-hover:bg-orange-500 group-hover:text-zinc-950 transition-colors">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-zinc-400 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed flex-1">
                    {cap.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-zinc-800/90 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-orange-400">{cap.metric}</span>
                    <Link
                      to="/custom-fab"
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shop Tour & Equipment Highlights */}
      <section className="py-16 sm:py-24 bg-[#0B0D10] border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
                Shop Tour &amp; Equipment Highlights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                Inside the Shop
              </h2>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                Take a look behind the curtain at Maverick Metalworks. Our shop features
                industrial-grade CNC plasma cutting tables, high-amp MIG/TIG welding rigs,
                and precision metal-shaping tools. We hold razor-thin tolerances to ensure
                every bracket, tab, and bumper fits perfectly on your rig or machine.
              </p>
            </div>

            <Link
              to="/custom-fab"
              className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-md border border-zinc-700 hover:border-orange-500/60 bg-zinc-900/70 text-sm font-semibold text-white whitespace-nowrap transition-colors"
            >
              <span>View Off-Road &amp; CNC Specs</span>
              <ArrowRight className="w-4 h-4 text-orange-400" aria-hidden="true" />
            </Link>
          </div>

          {/* 4-Photo Equipment Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHOP_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="group h-full flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#13171E] hover:border-zinc-700 transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#13171E] via-transparent to-black/20"
                  />
                  <span className="absolute top-4 left-4 font-mono text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded bg-[#0B0D10]/85 border border-zinc-700/80 text-orange-400 backdrop-blur-sm">
                    {item.spec}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-2">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Callout */}
      <section className="py-16 sm:py-20 bg-[#11151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-zinc-800 bg-gradient-to-br from-[#161B24] to-[#0E1117] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <img
                src="/images/maverick-emblem.jpg"
                alt="Maverick Metalworks Crest"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover border border-zinc-700 shrink-0"
              />
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ready to Fabricate</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                  Have a Rig Build or Blueprint Ready?
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-orange-500" aria-hidden="true" />
                    {SITE_INFO.address}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-500" aria-hidden="true" />
                    24–48 Business Hour Quote Turnaround
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap transition-colors"
              >
                <span>Request a Custom Build</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
