import React, { useState } from 'react';
import heroBgPhoto from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

/**
 * Shared hero section for all Insights pages (Knowledge Hub, Business News, Community).
 * Uses a single full-bleed background image with a dark blue shaded overlay,
 * centered typography, and search bar.
 */
export default function KnowledgeHero({
  eyebrow = 'VANTAGE KNOWLEDGE HUB',
  headlineStart = 'Ideas for',
  headlineVerb = 'build',
  headlineMiddle = 'their business',
  headlineLocationStart = 'in Downtown',
  headlineLocationEnd = 'Vancouver',
  description = 'Plain-language guides on offices, business addresses and setting up, written for professionals, non-profits, mining companies and businesses coming to Canada.',
  searchPlaceholder = 'Search guides, e.g. registered office',
  bgImage = heroBgPhoto,
  onSearch,
}) {
  const [query, setQuery] = useState('');

  const handleSearch = (event) => {
    event.preventDefault();
    onSearch?.(query.trim());
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[#071836] leading-normal text-white">
      {/* Single Background Image + Lighter Dark Blue Opacity Overlay */}
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#06132b]/70 via-[#0b234d]/65 to-[#103575]/60"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pb-20 pt-16 text-center sm:px-8 sm:pt-20">
        <p className="mb-4 text-[13px] font-extrabold tracking-[.18em] text-[#93c5fd]">
          {eyebrow}
        </p>

        <h1 className="font-instrument mx-auto max-w-[960px] text-[clamp(38px,6vw,76px)] font-normal leading-[1.12] tracking-[-.02em] text-white">
          {headlineStart} people who{' '}
          <em className="font-medium text-[#60a5fa]">{headlineVerb}</em>{' '}
          {headlineMiddle} {headlineLocationStart} {headlineLocationEnd}
        </h1>

        <p className="mx-auto mb-8 mt-6 max-w-[700px] text-[19px] text-slate-200">
          {description}
        </p>

        <form
          role="search"
          onSubmit={handleSearch}
          className="mx-auto flex max-w-[640px] gap-2 rounded-full border border-solid border-white/20 bg-white p-[7px] shadow-lg focus-within:border-[#60a5fa]"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search articles"
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 rounded-full border-0 bg-transparent px-4 py-3 text-base text-[#0B1F3F] outline-none"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full border-0 bg-[#1E5FD8] px-5 font-extrabold text-white transition-colors hover:bg-[#1449AE] sm:px-7"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
