import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiBriefcase,
  FiCalendar,
  FiChevronRight,
  FiCoffee,
  FiShield,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import workspacePhoto from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const PROMO_BENEFITS = [
  {
    title: 'Workspace Options That Fit Your Business',
    description:
      'Choose a workspace arrangement suited to your business needs, with options for private offices, dedicated desks, and coworking.',
    icon: FiBriefcase,
  },
  {
    title: 'Flexible Monthly Workspace Plans',
    description:
      'Choose flexible workspace options without the limitations of traditional long-term office arrangements.',
    icon: FiCalendar,
  },
  {
    title: 'Space That Grows With Your Team',
    description:
      'Explore workspace solutions that can adapt as your business needs change, from individual workspaces to team offices.',
    icon: FiTrendingUp,
  },
  {
    title: 'A Professional Business Environment',
    description:
      'Work in a professional Downtown Vancouver setting designed for focused work, collaboration, and business activities.',
    icon: FiShield,
  },
  {
    title: 'Shared Amenities & Meeting Spaces',
    description:
      'Make use of shared workspace amenities and meeting spaces. Availability and access depend on your selected workspace plan.',
    icon: FiCoffee,
  },
  {
    title: 'Professional Connections & Networking',
    description:
      'Be part of a professional workspace community with opportunities to connect and build relationships with other professionals.',
    icon: FiUsers,
  },
];

/**
 * Compact promotional section with heading, 6 benefit cards, and Book a Tour CTA
 * on the left, paired with the full-sized curved workspace image on the right
 * over a half-white / half-matching-blue vertical accent column.
 */
export default function PromotionalSection() {
  return (
    <section
      aria-labelledby="promotional-heading"
      className="relative overflow-hidden bg-[#1d5ec4] py-10 text-white sm:py-12"
    >
      {/* Subtle diagonal grid accent on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-64 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          transform: 'skewX(-12deg) translateX(-40px)',
        }}
      />

      {/* Vertical column split equally: top 50% white, bottom 50% matching section blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-0 hidden h-full w-24 bg-[linear-gradient(to_bottom,#ffffff_50%,#1d5ec4_50%)] lg:block xl:right-12"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Heading, Intro, All 6 Compact Cards & CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100">
              <span className="h-[2px] w-4 bg-white/80" aria-hidden="true" />
              <span>Workspace Built Around Your Business</span>
            </div>

            <h2
              id="promotional-heading"
              className="font-instrument mt-2.5 text-3xl font-normal leading-[1.12] tracking-tight text-white sm:text-4xl"
            >
              Flexible Workspace Solutions in{' '}
              <span className="italic text-blue-100">Downtown Vancouver</span>
            </h2>

            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-blue-50/90">
              From custom office layouts to flexible monthly workspace options,
              Vantage Business Centre provides a professional environment for
              individuals, startups, and growing teams in Downtown Vancouver.
            </p>

            {/* Six Compact Benefit Cards on Left Side */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROMO_BENEFITS.map((benefit) => {
                const BenefitIcon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className="flex flex-col rounded-lg border border-white/20 bg-white/10 p-3.5 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/15 text-white">
                        <BenefitIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-[13.5px] font-bold leading-snug text-white">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-blue-50/90">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Book a Tour CTA */}
            <div className="mt-6">
              <Link
                to="/book-a-tour"
                className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-[13.5px] font-semibold text-[#1d5ec4] shadow-md transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d5ec4]"
              >
                <span>Book a Tour</span>
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Side: Full-Sized Supporting Workspace Photograph */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[88px] shadow-[0_20px_50px_rgba(15,23,42,0.28)] ring-1 ring-white/20 lg:ml-auto">
              <img
                src={workspacePhoto}
                alt="Flexible office and coworking interior at Vantage Business Centre in Downtown Vancouver"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
