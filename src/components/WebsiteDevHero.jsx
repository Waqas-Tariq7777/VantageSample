import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode } from 'react-icons/fi';
import vantageHeroGlassBg from '../assets/vantage-hero-glass-bg.png';

export default function WebsiteDevHero() {
  return (
    <section
      aria-labelledby="website-dev-hero-heading"
      className="relative flex min-h-[calc(100vh-98px)] items-center overflow-hidden bg-[#14123A] py-14 sm:py-18 lg:py-20"
    >
      {/* Full-Width Glassmorphic Background Image */}
      <img
        src={vantageHeroGlassBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right md:object-center"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl md:max-w-[54%] lg:max-w-[50%]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14123A]/20 bg-white/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#14123A] shadow-xs backdrop-blur-xs">
            <FiCode className="h-3.5 w-3.5 text-[#1f62d1]" aria-hidden="true" />
            <span>PROFESSIONAL WEBSITE SOLUTIONS</span>
          </div>

          <h1
            id="website-dev-hero-heading"
            className="font-instrument mt-4 text-5xl font-bold leading-[1.08] tracking-[0.02em] text-[#14123A] sm:text-6xl lg:text-[66px]"
          >
            Website Development Services in{' '}
            <span className="italic text-[#1f62d1]">Vancouver</span>
          </h1>

          <p className="mt-5 text-[15.5px] font-medium leading-relaxed text-[#14123A]/90 sm:text-[17px]">
            Modern, high-performing, and professionally designed websites built
            to help businesses grow, attract customers, and establish a stronger
            digital presence.
          </p>

          <p className="mt-4 text-[14.5px] leading-relaxed text-[#334155] sm:text-[15.5px]">
            For startups, entrepreneurs, consultants, agencies, and growing
            businesses looking for professional online visibility and long-term
            business growth.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9]"
            >
              <span>Start Your Project</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#packages"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#1f62d1] bg-white/95 px-6 py-3 text-[14.5px] font-semibold text-[#1f62d1] shadow-sm transition-colors hover:bg-[#1f62d1] hover:text-white"
            >
              See Packages
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
