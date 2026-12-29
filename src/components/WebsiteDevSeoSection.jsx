import React from 'react';
import { FiCheck } from 'react-icons/fi';

const SEO_FEATURES = [
  'SEO-friendly page structure',
  'Mobile optimization',
  'Fast-loading pages',
  'Search engine visibility',
  'Conversion-focused content layout',
  'Optimized user experience',
];

function SeoGrowthIllustration() {
  return (
    <div className="mx-auto max-w-[500px] rounded-3xl border border-[#1f62d1]/15 bg-white p-6 shadow-[0_14px_38px_rgba(20,18,58,0.06)] sm:p-8">
      <svg
        viewBox="0 0 420 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SEO search visibility and traffic growth diagram"
        className="h-auto w-full"
      >
        {/* Top Search Bar */}
        <rect x="16" y="14" width="388" height="44" rx="22" fill="#f4f7fc" />
        <circle
          cx="44"
          cy="36"
          r="9"
          stroke="#1f62d1"
          strokeWidth="3"
        />
        <line
          x1="51"
          y1="43"
          x2="58"
          y2="50"
          stroke="#1f62d1"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="74" y="31" width="160" height="10" rx="5" fill="#93c5fd" />

        {/* Rising Bar Chart Columns */}
        <rect x="24" y="210" width="46" height="72" rx="10" fill="#dbeafe" />
        <rect x="86" y="176" width="46" height="106" rx="10" fill="#93c5fd" />
        <rect x="148" y="138" width="46" height="144" rx="10" fill="#3b82f6" />
        <rect x="210" y="92" width="46" height="190" rx="10" fill="#1f62d1" />

        {/* Upward Growth Arrow */}
        <path
          d="M34 186L234 78"
          stroke="#14123A"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M210 74L236 77L228 102"
          stroke="#14123A"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right Top Snippet Card */}
        <rect x="280" y="92" width="124" height="82" rx="16" fill="#eef4ff" />
        <rect x="298" y="112" width="68" height="10" rx="5" fill="#14123A" />
        <rect x="298" y="132" width="88" height="8" rx="4" fill="#1f62d1" />
        <rect x="298" y="148" width="62" height="8" rx="4" fill="#93c5fd" />

        {/* Right Bottom Featured Star Card */}
        <rect x="280" y="192" width="124" height="90" rx="16" fill="#14123A" />
        <path
          d="M342 213L348.5 226.2L363 228.3L352.5 238.5L355 253L342 246.2L329 253L331.5 238.5L321 228.3L335.5 226.2L342 213Z"
          fill="#60a5fa"
        />
      </svg>
    </div>
  );
}

export default function WebsiteDevSeoSection() {
  return (
    <section
      aria-labelledby="website-dev-seo-heading"
      className="bg-[#f4f7fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#1f62d1] shadow-2xs">
              SEO-READY WEBSITES
            </span>

            <h2
              id="website-dev-seo-heading"
              className="font-instrument mt-4 text-4xl font-normal leading-[1.08] tracking-tight text-[#14123A] sm:text-5xl"
            >
              Built to be found
            </h2>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#475569] sm:text-[17px]">
              Our websites are designed with modern SEO structure and
              performance optimization to help businesses improve online
              visibility and attract more customers.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {SEO_FEATURES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#14123A]"
                >
                  <FiCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1f62d1]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <SeoGrowthIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
