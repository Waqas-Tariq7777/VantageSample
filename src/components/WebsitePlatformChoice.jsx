import React from 'react';

const PLATFORM_ROWS = [
  {
    job: 'Show who we are and bring in calls',
    platform: 'Hand-coded website',
    description:
      'Light pages with very little to maintain. A good fit when the content rarely changes.',
    keepInMind: 'text changes go through a developer.',
    linkLabel: 'See Landing Page and Starter pricing',
    bgTint: 'bg-[#eef4ff]',
    Art: () => (
      <svg viewBox="0 0 130 92" className="h-20 w-28" aria-hidden="true">
        <rect x="8" y="10" width="114" height="72" rx="12" fill="#fff" />
        <rect x="20" y="26" width="52" height="8" rx="4" fill="#14123A" />
        <rect x="20" y="40" width="38" height="6" rx="3" fill="#93c5fd" />
        <rect x="20" y="54" width="44" height="14" rx="7" fill="#1f62d1" />
        <circle cx="96" cy="46" r="14" fill="#1f62d1" />
        <path
          d="M90 46.5l4 4 8-8"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    job: 'Publish and update pages ourselves',
    platform: 'WordPress',
    description:
      'A familiar editor for pages, posts and images, so your team can publish without code.',
    keepInMind: 'it needs regular updates and backups.',
    linkLabel: 'See Business Website pricing',
    bgTint: 'bg-[#e6efff]',
    Art: () => (
      <svg viewBox="0 0 130 92" className="h-20 w-28" aria-hidden="true">
        <rect x="8" y="10" width="114" height="72" rx="12" fill="#fff" />
        <rect x="14" y="16" width="22" height="60" rx="6" fill="#1f62d1" />
        <rect x="44" y="24" width="58" height="8" rx="4" fill="#14123A" />
        <rect x="44" y="38" width="46" height="6" rx="3" fill="#cbd5e1" />
        <rect x="44" y="50" width="52" height="6" rx="3" fill="#cbd5e1" />
        <path
          d="M92 64l18-18 6 6-18 18-8 2z"
          fill="#60a5fa"
          stroke="#14123A"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    job: 'Sell products online',
    platform: 'WooCommerce',
    description:
      'WooCommerce adds a full online store, product catalog, and secure checkout directly to WordPress.',
    keepInMind:
      'hosting, security updates, and store backups need regular maintenance.',
    linkLabel: 'See Online Store pricing',
    bgTint: 'bg-[#f4f7fc]',
    Art: () => (
      <svg viewBox="0 0 130 92" className="h-20 w-28" aria-hidden="true">
        <rect x="10" y="12" width="52" height="68" rx="10" fill="#fff" />
        <path d="M24 30h24l-4 22H28z" fill="#1f62d1" />
        <rect x="24" y="60" width="24" height="6" rx="3" fill="#14123A" />
        <rect x="68" y="12" width="52" height="68" rx="10" fill="#14123A" />
        <rect x="78" y="24" width="32" height="6" rx="3" fill="#93c5fd" />
        <rect x="78" y="36" width="26" height="5" rx="2.5" fill="#475569" />
        <rect x="78" y="46" width="26" height="5" rx="2.5" fill="#475569" />
        <rect x="78" y="58" width="32" height="10" rx="5" fill="#1f62d1" />
      </svg>
    ),
  },
  {
    job: 'Run part of the business online',
    platform: 'Custom web app',
    description:
      'Logins, bookings, client portals and dashboards, shaped around how your team already works.',
    keepInMind:
      'it takes the most time and budget, so check whether ready-made software would do first.',
    linkLabel: 'See Web App pricing',
    bgTint: 'bg-[#eef3fa]',
    Art: () => (
      <svg viewBox="0 0 130 92" className="h-20 w-28" aria-hidden="true">
        <rect x="8" y="12" width="114" height="68" rx="12" fill="#fff" />
        <rect x="20" y="24" width="28" height="6" rx="3" fill="#14123A" />
        <rect x="20" y="52" width="10" height="16" rx="3" fill="#93c5fd" />
        <rect x="34" y="44" width="10" height="24" rx="3" fill="#3b82f6" />
        <rect x="48" y="36" width="10" height="32" rx="3" fill="#1f62d1" />
        <circle cx="92" cy="40" r="9" fill="#14123A" />
        <path
          d="M76 66c0-8 7-13 16-13s16 5 16 13"
          fill="#14123A"
        />
      </svg>
    ),
  },
];

export default function WebsitePlatformChoice() {
  return (
    <section
      aria-labelledby="website-platform-choice-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#1f62d1]">
              CHOOSING A WEBSITE PLATFORM
            </p>
            <h2
              id="website-platform-choice-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.06] tracking-tight text-[#14123A] sm:text-5xl lg:text-[52px]"
            >
              WordPress or custom website?
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15px] leading-relaxed text-[#475569] lg:ml-auto lg:max-w-xs">
              Start with the job your website has to do. The platform follows
              from that.
            </p>
          </div>
        </div>

        {/* 4 Platform Comparison Rows */}
        <div className="divide-y divide-[#14123A]/15 border-y border-[#14123A]/15">
          {PLATFORM_ROWS.map((row) => {
            const Art = row.Art;
            return (
              <div
                key={row.platform}
                className="grid grid-cols-1 items-center gap-6 py-8 lg:grid-cols-12 lg:gap-8"
              >
                {/* Left Job Title */}
                <div className="lg:col-span-4">
                  <h3 className="font-instrument text-2xl font-normal leading-snug text-[#14123A] sm:text-[28px]">
                    {row.job}
                  </h3>
                </div>

                {/* Middle Platform Explanation */}
                <div className="lg:col-span-6">
                  <p className="text-[16px] font-bold text-[#1f62d1]">
                    {row.platform}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
                    {row.description}
                  </p>
                  <p className="mt-2.5 text-[13.5px] text-[#334155]">
                    <span className="font-bold text-[#14123A]">
                      Keep in mind:{' '}
                    </span>
                    {row.keepInMind}
                  </p>
                  <a
                    href="#packages"
                    className="mt-2.5 inline-block text-[13.5px] font-bold text-[#1f62d1] underline underline-offset-4 transition-colors hover:text-[#14123A]"
                  >
                    {row.linkLabel}
                  </a>
                </div>

                {/* Right Visual Thumbnail */}
                <div className="flex lg:col-span-2 lg:justify-end">
                  <div
                    className={`inline-flex items-center justify-center rounded-2xl p-3 ${row.bgTint}`}
                  >
                    <Art />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
