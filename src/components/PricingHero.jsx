import React from 'react';
import {
  FiArrowRight,
  FiCalendar,
  FiHome,
  FiRepeat,
  FiWifi,
} from 'react-icons/fi';
import imgLeft from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import imgRight from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

const TRUST_HIGHLIGHTS = [
  { label: 'No long-term lease', icon: FiCalendar },
  { label: 'Flexible monthly terms', icon: FiRepeat },
  { label: 'Internet & amenities', icon: FiWifi },
];

/**
 * Pricing Hero matching the exact hourglass/concave-wave reference design:
 * Left and right full-height workspace photographs framed by a sweeping
 * translucent + solid white hourglass center canvas with centered pricing copy.
 */
export default function PricingHero() {
  return (
    <section
      aria-labelledby="pricing-hero-heading"
      className="relative flex min-h-[calc(100vh-98px)] items-center overflow-hidden bg-[#f4f6fb]"
    >
      {/* Left & Right Full-Height Workspace Photographs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-1 md:grid-cols-2"
      >
        <div className="relative hidden h-full overflow-hidden md:block">
          <img
            src={imgLeft}
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="relative h-full overflow-hidden">
          <img
            src={imgRight}
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Sweeping Frosted & White Hourglass Center Mask (Tablet / Desktop) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
      >
        <defs>
          <linearGradient id="pricingWaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="50%" stopColor="#f8f9fd" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#f4f6fb" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Outer Translucent Frosted Rim */}
        <path
          d="M210,0 L1230,0 C1100,210 1050,330 1050,380 C1050,430 1110,560 1310,760 L130,760 C330,560 390,430 390,380 C390,330 340,210 210,0 Z"
          fill="rgba(255,255,255,0.42)"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1.5"
        />

        {/* Inner Crisp White Hourglass Shape */}
        <path
          d="M290,0 L1150,0 C1040,200 1000,320 1000,380 C1000,440 1050,570 1230,760 L210,760 C390,570 440,440 440,380 C440,320 400,200 290,0 Z"
          fill="url(#pricingWaveFill)"
        />
      </svg>

      {/* Mobile Translucent Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/88 backdrop-blur-xs md:hidden"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-24 pt-12 sm:px-6 sm:pb-28 lg:px-8">
        <div className="animate-editorial-up mx-auto max-w-xl text-center">
          {/* Small Top Icon Badge */}
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#1d5ec4] shadow-xs">
            <FiHome className="h-5 w-5" aria-hidden="true" />
          </div>

          {/* Eyebrow */}
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-[11.5px]">
            OFFICE SPACE &amp; COWORKING PRICING · DOWNTOWN VANCOUVER
          </p>

          {/* Main Heading */}
          <h1
            id="pricing-hero-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.06] tracking-tight text-slate-900 sm:text-5xl lg:text-[56px]"
          >
            Clear monthly pricing
            <br />
            for <span className="italic text-[#1f62d1]">every way you work</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
            From a $89 business address to a private team office, all on West
            Pender Street near Waterfront Station. Pick a plan, see what it
            includes, and move in without signing a lease.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#detailed-pricing"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-6 py-3 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md"
            >
              <span>View Pricing</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#compare-plans"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-[13.5px] font-semibold text-slate-800 shadow-xs transition-colors hover:border-[#1f62d1]/40 hover:text-[#1d5ec4]"
            >
              <span>Compare Plans</span>
            </a>
          </div>

          {/* Bottom 3 Trust Items with Circular Icon Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 text-[12.5px] font-medium text-slate-700 sm:text-[13px]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#1f62d1] shadow-2xs">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
