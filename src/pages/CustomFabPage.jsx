import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Instagram,
  Maximize2,
  Ruler,
  X,
} from 'lucide-react';
import {
  CNC_SPECS,
  FEATURED_PROJECTS,
  INSTAGRAM_POSTS,
  SITE_INFO,
} from '../data/siteContent';

const GALLERY_FILTERS = [
  'All',
  'OFF-ROAD ARMOR',
  'CNC PLASMA',
  'ROLL CAGES',
  'CUSTOM TRAILER',
];

export default function CustomFabPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'All') return INSTAGRAM_POSTS;
    return INSTAGRAM_POSTS.filter((post) => post.tag === activeFilter);
  }, [activeFilter]);

  return (
    <div className="flex flex-col">
      {/* Page Header / Off-Road Intro */}
      <section className="relative border-b border-zinc-800 bg-[#0D1014] bg-blueprint-grid py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-500/10 border border-orange-500/30 font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
              <span>Custom Fabrication &amp; Off-Road</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              Built for the Trail: Off-Road Fabrication
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              When you hit the trails, weak metal means broken rigs. We design and build
              custom armor that handles extreme abuse. Tell us your clearance
              requirements, tire size, and winch setup, and we&apos;ll craft an entirely
              bespoke solution.
            </p>
            <div className="pt-2">
              <Link
                to="/quote?type=Off-Road%20Armor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm sm:text-base tracking-wide transition-colors"
              >
                <span>Spec Your Off-Road Build</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Off-Road Projects Showcase */}
      <section className="py-16 sm:py-24 bg-[#0B0D10] border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
                Featured Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                Trail-Tested Armor &amp; Chassis Builds
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {FEATURED_PROJECTS.map((project) => {
              const quoteTarget =
                project.id === 'custom-trailers'
                  ? '/quote?type=Custom%20Trailer'
                  : '/quote?type=Off-Road%20Armor';

              return (
                <article
                  key={project.id}
                  className="group h-full flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#13171E] hover:border-orange-500/40 transition-all shadow-lg shadow-black/30"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#13171E] via-transparent to-black/25"
                    />
                    <span className="absolute top-4 left-4 font-mono text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded bg-[#0B0D10]/85 border border-zinc-700 text-orange-400 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <ul className="space-y-2.5 mb-6 flex-1">
                      {project.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <Check
                            className="w-4 h-4 text-orange-500 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-zinc-800/90 flex items-center justify-between">
                      <Link
                        to={quoteTarget}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors"
                      >
                        <span>Request Quote for This Build</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Precision CNC Plasma Capabilities */}
      <section className="py-16 sm:py-24 bg-[#0D1014] bg-blueprint-grid border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Specs Table */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
                  <Ruler className="w-4 h-4" aria-hidden="true" />
                  <span>CNC Plasma Capabilities</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
                  Precision CNC Plasma Cutting Specifications
                </h2>
                <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                  Need clean, identical production parts or a one-off decorative metal
                  sign? Our CNC plasma cutting handles intricate designs with extreme
                  accuracy. Bring us your raw CAD drawings or let us design it from
                  scratch.
                </p>
              </div>

              {/* Clean Responsive Spec Table */}
              <div className="overflow-hidden rounded-lg border border-zinc-800 bg-[#13171E] shadow-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-900/90">
                      <th
                        scope="col"
                        className="py-3.5 px-5 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400"
                      >
                        Material / Parameter
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 font-mono text-xs font-semibold uppercase tracking-widest text-orange-400"
                      >
                        Capability &amp; Tolerances
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {CNC_SPECS.map((row) => (
                      <tr
                        key={row.parameter}
                        className="hover:bg-zinc-900/50 transition-colors"
                      >
                        <td className="py-4 px-5 align-top">
                          <span className="font-semibold text-white text-sm sm:text-base block">
                            {row.parameter}
                          </span>
                          <span className="text-xs text-zinc-500">{row.note}</span>
                        </td>
                        <td className="py-4 px-5 align-top font-mono text-sm sm:text-base text-zinc-200">
                          {row.capability}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-2">
                <Link
                  to="/quote?type=CNC%20Production"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm sm:text-base tracking-wide transition-colors"
                >
                  <span>Upload DXF / CAD for Cutting</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right CNC Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-[#13171E] p-3 shadow-2xl">
                <div className="relative aspect-[16/11] overflow-hidden rounded">
                  <img
                    src="/images/cnc-plasma.jpg"
                    alt="CNC plasma table cutting steel plate at Maverick Metalworks"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-white bg-black/70 px-3 py-1.5 rounded border border-zinc-700 backdrop-blur-sm">
                      .DXF • .DWG • Custom CAD
                    </span>
                    <span className="font-mono text-xs text-orange-400 bg-black/70 px-3 py-1.5 rounded border border-orange-500/40 backdrop-blur-sm">
                      +/- 0.030&quot;
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Integration Gallery */}
      <section className="py-16 sm:py-24 bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Live Shop Feed • {SITE_INFO.instagramHandle}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                Latest Project Builds from the Floor
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
                Fresh off the welding table and CNC bed. Follow{' '}
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-medium underline underline-offset-4"
                >
                  {SITE_INFO.instagramHandle}
                </a>{' '}
                for daily shop builds, weld close-ups, and trail rig deliveries.
              </p>
            </div>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-sm font-semibold text-white whitespace-nowrap transition-colors self-start md:self-auto"
            >
              <Instagram className="w-4 h-4 text-orange-500" aria-hidden="true" />
              <span>Follow {SITE_INFO.instagramHandle}</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-orange-500 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* 3-Column Feed Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setSelectedPost(post)}
                className="group text-left h-full flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#13171E] hover:border-orange-500/50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/80 text-white text-xs font-mono uppercase tracking-wider border border-zinc-700">
                      <Maximize2 className="w-3.5 h-3.5 text-orange-400" />
                      Inspect
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                      {post.tag}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{post.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Feed Inspection */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-xl border border-zinc-700 bg-[#13171E] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-md bg-black/70 text-zinc-200 hover:text-white border border-zinc-700"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] w-full bg-black">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-orange-400">
                  {SITE_INFO.instagramHandle} • {selectedPost.tag}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                {selectedPost.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300">{selectedPost.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
