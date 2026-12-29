import React, { useState } from 'react';

const PROBLEMS = [
  {
    title: 'Crowded menu',
    quote: 'Where do I even start?',
    problem:
      'Fifteen links compete for one glance, so the visitor picks none of them.',
    fix: 'A short menu, ordered by what customers look for first.',
    x: 93,
    y: 13,
  },
  {
    title: 'Heavy slideshow',
    quote: 'Still loading. Next.',
    problem:
      'Eight oversized photos download before anything useful appears.',
    fix: 'One strong image, compressed for phones, with the main message showing first.',
    x: 72,
    y: 31,
  },
  {
    title: 'Vague headline',
    quote: 'Welcome to what?',
    problem:
      'The biggest words on the page never say what you sell or where you work.',
    fix: 'A headline that names your service, your area and the next step.',
    x: 56,
    y: 60,
  },
  {
    title: 'Out-of-date content',
    quote: 'Are they still open?',
    problem: 'Old news makes a busy company look closed.',
    fix: 'Pages without expiry dates, plus a content editor on packages that include one.',
    x: 92,
    y: 70,
  },
  {
    title: 'Buried contact details',
    quote: 'How do I reach them?',
    problem:
      'The phone number sits in tiny type at the very bottom, and it cannot be tapped.',
    fix: 'Call and enquiry buttons within reach on every page.',
    x: 64,
    y: 94,
  },
];

const MENU = [
  'Home',
  'About',
  'Our Team',
  'History',
  'Services',
  'Services 2',
  'Gallery',
  'Gallery 2',
  'News',
  'Links',
  'Partners',
  'Careers',
  'Forms',
  'Sitemap',
  'Contact',
];

const TextLines = ({ x, y, widths }) =>
  widths.map((width, i) => (
    <rect
      key={`${x}-${y}-${i}`}
      x={x}
      y={y + i * 11}
      width={width}
      height="4"
      fill="#B4B7C6"
    />
  ));

const DatedWebsite = () => (
  <svg
    role="img"
    aria-label="Sample of a dated business website with a crowded menu, a slow slideshow, a vague headline, old news and a tiny phone number"
    viewBox="0 0 640 560"
    fontFamily="Arial, Helvetica, sans-serif"
    className="block h-auto w-full rounded-[22px] bg-white"
  >
    {/* Browser bar */}
    <rect width="640" height="36" fill="#ECEDF5" />
    <circle cx="22" cy="18" r="5.5" fill="#FF5B37" />
    <circle cx="40" cy="18" r="5.5" fill="#FFC233" />
    <circle cx="58" cy="18" r="5.5" fill="#2BBF7A" />
    <rect x="82" y="9" width="190" height="18" rx="6" fill="#fff" />
    <text x="92" y="22" fontSize="11" fill="#55586E">
      harbour-home-services.example
    </text>

    {/* Header and menu */}
    <rect y="36" width="640" height="76" fill="#DDE0EA" />
    <text x="22" y="72" fontSize="19" fontWeight="700" fill="#33415C">
      Harbour Home
    </text>
    <text x="22" y="92" fontSize="14" fill="#33415C">
      Services Ltd.
    </text>
    <g fontSize="11.5" fill="#1F3FA8">
      {MENU.map((label, i) => (
        <text
          key={label}
          x={218 + (i % 5) * 78}
          y={66 + Math.floor(i / 5) * 17}
          textDecoration="underline"
        >
          {label}
        </text>
      ))}
    </g>

    {/* Slideshow */}
    <rect y="112" width="640" height="186" fill="#8D94A8" />
    <path d="M0 298l130-96 92 62 120-110 298 144z" fill="#777E93" />
    <circle
      cx="320"
      cy="196"
      r="25"
      fill="none"
      stroke="#C9CDDA"
      strokeWidth="7"
    />
    <circle
      cx="320"
      cy="196"
      r="25"
      fill="none"
      stroke="#fff"
      strokeWidth="7"
      strokeDasharray="40 118"
      className="motion-safe:animate-spin"
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    />
    <text x="320" y="246" textAnchor="middle" fontSize="13" fill="#fff">
      Loading slide 1 of 8
    </text>
    <path
      d="M30 190l-12 14 12 14M610 190l12 14-12 14"
      fill="none"
      stroke="#fff"
      strokeWidth="4"
    />

    {/* Page content */}
    <text x="26" y="342" fontSize="26" fontWeight="700" fill="#33415C">
      Welcome to our website!
    </text>
    <TextLines x={26} y={362} widths={[350, 362, 338, 356, 300]} />
    <TextLines x={26} y={428} widths={[356, 344, 362, 210]} />
    <rect
      x="418"
      y="318"
      width="196"
      height="150"
      fill="#EEF0F6"
      stroke="#C5C9D6"
    />
    <text x="432" y="342" fontSize="14" fontWeight="700" fill="#33415C">
      Latest news
    </text>
    <text x="432" y="366" fontSize="12" fill="#1F3FA8">
      Spring newsletter 2019
    </text>
    <TextLines x={432} y={376} widths={[164, 150]} />
    <text x="432" y="418" fontSize="12" fill="#1F3FA8">
      Holiday hours 2018
    </text>
    <TextLines x={432} y={428} widths={[158, 120]} />

    {/* Footer */}
    <rect y="496" width="640" height="64" fill="#33415C" />
    <text x="26" y="526" fontSize="9" fill="#AEB6CC">
      Copyright 2017. All content property of Harbour Home Services Ltd.
    </text>
    <text x="26" y="542" fontSize="9" fill="#AEB6CC">
      Tel. 604 555 0142 | Fax 604 555 0143 | Best viewed on a desktop computer
    </text>
  </svg>
);

export default function WebsiteProblems({
  contactHref = '#website-dev-consultation',
}) {
  const [active, setActive] = useState(0);
  const current = PROBLEMS[active];
  const focus =
    'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#1f62d1]';

  return (
    <section
      id="website-problems"
      aria-labelledby="website-problems-title"
      className="bg-[#f4f7fc] leading-[1.6] text-[#14123A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
        <span className="inline-block rounded-full bg-[#e5efff] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
          WEBSITE PROBLEMS WE FIX
        </span>
        <h2
          id="website-problems-title"
          className="font-instrument mb-10 mt-3.5 max-w-[860px] text-[clamp(36px,4.6vw,56px)] font-normal leading-[1.06] tracking-tight text-[#14123A] lg:mb-[52px]"
        >
          Is your website losing customers before they call?
        </h2>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          {/* Sample website */}
          <div>
            <div className="relative rounded-[22px] border border-[#14123A]/10 shadow-[0_30px_60px_-30px_rgba(20,18,58,0.28)]">
              <DatedWebsite />
            </div>
            <p className="mt-4 text-[13px] text-[#475569]">
              Sample page, not a real business. Select a number to see the
              problem.
            </p>
          </div>

          {/* Selected problem */}
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              {PROBLEMS.map((item, i) => {
                const on = i === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    aria-label={`Problem ${i + 1}: ${item.title}`}
                    className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 text-[17px] font-extrabold transition duration-200 motion-reduce:transition-none ${focus} ${
                      on
                        ? 'scale-[1.08] border-[#1f62d1] bg-[#1f62d1] text-white shadow-md'
                        : 'border-[#14123A]/20 bg-white text-[#14123A] hover:border-[#1f62d1] hover:text-[#1f62d1]'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div aria-live="polite" className="lg:min-h-[290px]">
              <p className="mb-2.5 text-sm font-extrabold uppercase tracking-[0.1em] text-[#1f62d1]">
                {active + 1} of {PROBLEMS.length}: {current.title}
              </p>
              <p className="font-instrument mb-[18px] text-[clamp(34px,4vw,50px)] font-normal leading-[1.08] tracking-tight text-[#14123A]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <p className="mb-6 text-[17px] text-[#475569]">
                {current.problem}
              </p>
              <div className="rounded-2xl border border-[#1f62d1]/20 bg-white p-5 shadow-2xs">
                <h3 className="mb-1 text-sm font-extrabold uppercase tracking-[0.1em] text-[#1f62d1]">
                  What we build instead
                </h3>
                <p className="text-[16.5px] font-medium text-[#14123A]">
                  {current.fix}
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActive((active + 1) % PROBLEMS.length)}
                className={`cursor-pointer rounded-xl bg-[#14123A] px-7 py-4 text-[15px] font-bold text-white transition hover:bg-[#1f62d1] ${focus}`}
              >
                Next problem
              </button>
              <a
                href={contactHref}
                className={`rounded-xl border-[1.5px] border-[#14123A] bg-white px-7 py-4 text-[15px] font-bold text-[#14123A] no-underline transition hover:bg-[#14123A] hover:text-white ${focus}`}
              >
                Ask about my website
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
