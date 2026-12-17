import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiMapPin } from 'react-icons/fi';
import heroWorkspaceImg from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import WorkspaceInquiryForm from './WorkspaceInquiryForm';

/**
 * Full-screen two-column Hero section with a real Downtown Vancouver workspace backdrop,
 * left editorial copy & CTAs, and right multi-step Quick Workspace Search box.
 */
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-98px)] items-center overflow-hidden bg-slate-950 pb-28 pt-14 text-white sm:pb-32 sm:pt-16"
    >
      {/* Real Workspace Background Image + Balanced Overlay */}
      <img
        src={heroWorkspaceImg}
        alt="Vantage Business Centre modern workspace in Downtown Vancouver"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-slate-950/60"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hero Copy & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-blue-100 backdrop-blur-xs">
              <FiMapPin
                className="h-3.5 w-3.5 shrink-0 text-[#60a5fa]"
                aria-hidden="true"
              />
              <span>515 West Pender Street • Near Waterfront Station</span>
            </div>

            <div className="mt-5 flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-blue-200">
              <span className="h-[2px] w-4 bg-[#3b82f6]" aria-hidden="true" />
              <span>Flexible Workspace Solutions</span>
            </div>

            <h1
              id="hero-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              Flexible Office Space &amp; Coworking in{' '}
              <span className="italic text-[#60a5fa]">Downtown Vancouver</span>
            </h1>

            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-200 sm:text-[16.5px]">
              Professional private offices, coworking desks, and flexible
              workspace solutions for entrepreneurs, startups, and growing
              teams. Find your workspace in the heart of Downtown Vancouver.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book-a-tour"
                className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-6 py-3 text-[14.5px] font-semibold text-white shadow-md transition-colors hover:bg-[#184fa9]"
              >
                <span>Book a Tour</span>
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#featured-workspaces-heading"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>View Pricing</span>
              </a>
            </div>
          </div>

          {/* Right Column: Quick Workspace Search & Multi-Step Inquiry Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.35)] sm:p-7 lg:ml-auto">
              <WorkspaceInquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
