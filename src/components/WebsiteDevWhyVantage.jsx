import React from 'react';
import { FiHeadphones, FiMonitor, FiSearch, FiTarget } from 'react-icons/fi';

function PerformanceGauge() {
  return (
    <svg
      viewBox="0 0 260 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="High-speed website performance gauge"
      className="mx-auto mt-6 w-full max-w-[240px]"
    >
      {/* Background Track Arc */}
      <path
        d="M30 130 A 100 100 0 0 1 230 130"
        stroke="#232854"
        strokeWidth="22"
        strokeLinecap="round"
      />
      {/* Active Blue-Gradient Arc */}
      <path
        d="M30 130 A 100 100 0 0 1 206 66"
        stroke="url(#gaugeBlue)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      {/* Needle */}
      <line
        x1="130"
        y1="130"
        x2="188"
        y2="78"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="130" cy="130" r="11" fill="#ffffff" />
      <defs>
        <linearGradient id="gaugeBlue" x1="30" y1="130" x2="206" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1f62d1" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function WebsiteDevWhyVantage() {
  return (
    <section
      aria-labelledby="website-dev-why-heading"
      className="bg-[#f4f7fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#1f62d1]">
            Why Vantage
          </p>
          <h2
            id="website-dev-why-heading"
            className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-tight text-[#14123A] sm:text-5xl lg:text-[54px]"
          >
            Good looking is the start. It also has to work.
          </h2>
        </div>

        {/* Top Bento Row */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* SEO-ready structure */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1f62d1] to-[#184fa9] p-7 text-white shadow-sm sm:p-9 lg:col-span-7">
            <h3 className="text-2xl font-bold text-white">
              SEO-ready structure
            </h3>
            <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-blue-100">
              Modern SEO structure and performance optimization to help you
              improve online visibility and attract more customers.
            </p>

            {/* White Search Result Preview */}
            <div className="mt-7 rounded-2xl bg-white p-5 text-[#14123A] shadow-md sm:p-6">
              <div className="flex items-center gap-2.5 rounded-full bg-[#f4f7fc] px-4 py-2.5 text-sm text-[#475569]">
                <FiSearch
                  className="h-4 w-4 shrink-0 text-[#64748b]"
                  aria-hidden="true"
                />
                <span>your service in Vancouver</span>
              </div>
              <p className="mt-4 text-xs font-medium text-[#64748b]">
                yourbusiness.example
              </p>
              <p className="mt-1 text-[17px] font-bold text-[#1f62d1]">
                Your Business Name | Your Service in Vancouver
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                A clear description that tells searchers what you do and why to
                choose you.
              </p>
            </div>
          </div>

          {/* Fast-loading */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#14123A] p-7 text-white shadow-sm sm:p-9 lg:col-span-5">
            <div>
              <h3 className="text-2xl font-bold text-white">Fast-loading</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                Pages built around performance, so visitors are not left
                waiting.
              </p>
            </div>
            <PerformanceGauge />
          </div>
        </div>

        {/* Bottom Bento Row */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Mobile-friendly */}
          <div className="rounded-3xl border border-[#1f62d1]/20 bg-[#e6efff] p-7 shadow-2xs sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1f62d1] text-white shadow-xs">
              <FiMonitor className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-[20px] font-bold text-[#14123A]">
              Mobile-friendly
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#334155]">
              Looks right on phones, tablets and computers.
            </p>
          </div>

          {/* Business-focused strategy */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1f62d1]">
              <FiTarget className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-[20px] font-bold text-[#14123A]">
              Business-focused strategy
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">
              We start from your goals, services and audience.
            </p>
          </div>

          {/* Long-term support */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1f62d1] to-[#16469c] p-7 text-white shadow-sm sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
              <FiHeadphones className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-[20px] font-bold text-white">
              Long-term support
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-blue-100">
              Your website can evolve as your business does.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
