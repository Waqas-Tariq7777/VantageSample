import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

const PRICING_GLANCE_ROWS = [
  {
    index: '01',
    workspace: 'Business Address',
    subtitle: 'Virtual Office',
    description:
      'Establish a credible Downtown Vancouver mailing address with mail and package handling.',
    idealFor: ['Remote founders', 'Online businesses', 'Company registration'],
    amount: '$89',
    unit: '/month',
    to: '/business-services/virtual-office',
    isHourly: false,
    featured: false,
  },
  {
    index: '02',
    workspace: 'Meeting Room',
    subtitle: 'Meeting Space / Office',
    description:
      'Book private, presentation-ready rooms by the hour for client and team discussions.',
    idealFor: ['Client pitches', 'Candidate interviews', 'Team workshops'],
    amount: '$35',
    unit: '/hour',
    to: '/business-services/meeting-rooms',
    isHourly: true,
    featured: false,
  },
  {
    index: '03',
    workspace: 'Flex Desk',
    subtitle: 'Hot Desk',
    description:
      'Drop into any available coworking workstation on a flexible schedule without long-term lock-in.',
    idealFor: ['Hybrid professionals', 'Freelancers', 'Visiting consultants'],
    amount: '$289',
    unit: '/month',
    to: '/coworking/flex-desk',
    isHourly: false,
    featured: false,
  },
  {
    index: '04',
    workspace: 'Dedicated Desk',
    subtitle: 'Resident Desk',
    description:
      'Your own reserved daily workstation in a quiet, professional shared office environment.',
    idealFor: ['Daily remote workers', 'Designers & developers', 'Independent consultants'],
    amount: '$375',
    unit: '/month',
    to: '/coworking/resident-desk',
    isHourly: false,
    featured: false,
  },
  {
    index: '05',
    workspace: 'Single Flex Studio',
    subtitle: 'Flex Office / Small Office / Private Office',
    description:
      'Enjoy a quiet, private office in Downtown Vancouver with flexible monthly terms.',
    idealFor: ['Solo consultants', 'Therapists & advisors', 'Focused independent work'],
    amount: '$550',
    unit: '/month',
    to: '/office-spaces/small-offices',
    isHourly: false,
    featured: false,
  },
  {
    index: '06',
    workspace: 'Single Dedicated Studio',
    subtitle: 'Small Office / Private Office',
    description:
      'A compact, fully enclosed private studio office built for 1–2 professionals.',
    idealFor: ['Accountants & legal pros', '1–2 person startups', 'Client-facing work'],
    amount: '$750',
    unit: '/month',
    to: '/office-spaces/small-offices',
    isHourly: false,
    featured: true,
  },
  {
    index: '07',
    workspace: 'Team Dedicated Office',
    subtitle: 'Team Office',
    description:
      'A dedicated private office environment designed for growing teams to collaborate daily.',
    idealFor: ['Growing startups', 'Small agencies', 'Collaborative teams'],
    amount: '$750',
    unit: '/month',
    to: '/office-spaces/team-offices',
    isHourly: false,
    featured: false,
  },
];

/**
 * Contemporary "Prices at a Glance" section with an editorial split header,
 * refined Instrument Serif heading, and clickable pricing rows linked to
 * their respective Vantage Business Centre pages.
 */
export default function PricesAtAGlance() {
  return (
    <section
      id="plans"
      aria-labelledby="prices-at-a-glance-heading"
      className="bg-[#f8faff] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header (Closer Horizontal Balance) */}
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1d5ec4]">
              <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
              <span>Transparent Coworking Rates</span>
            </div>

            <h2
              id="prices-at-a-glance-heading"
              className="font-instrument mt-3 text-5xl font-normal leading-[1.04] tracking-[0.015em] text-slate-900 sm:text-6xl lg:text-[60px]"
            >
              Prices at a{' '}
              <span className="italic text-[#1d5ec4]">Glance</span>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pb-1">
            <p className="max-w-2xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[16px]">
              Compare transparent monthly and hourly rates across Vantage
              Business Centre&apos;s flexible coworking and office space
              solutions in Downtown Vancouver—built for solo professionals,
              startups, and growing teams of every working style.
            </p>
          </div>
        </div>

        {/* Clickable Modern Architectural Pricing Rows */}
        <div className="mt-12 space-y-2.5">
          {PRICING_GLANCE_ROWS.map((row) => (
            <Link
              key={row.workspace}
              to={row.to}
              className={`group relative flex flex-col gap-3 rounded-2xl border px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5 ${
                row.featured
                  ? 'border-[#1f62d1]/35 bg-[#f0f6ff] shadow-[0_12px_30px_rgba(29,94,196,0.08)]'
                  : 'border-slate-200/80 bg-white hover:border-[#1f62d1]/40 hover:bg-[#fcfdff] hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)]'
              }`}
            >
              {/* Left: Index + Workspace Name + Category Subtitle */}
              <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                <span
                  className={`mt-1 text-[12px] font-bold tracking-widest transition-colors sm:mt-0 ${
                    row.featured
                      ? 'text-[#1d5ec4]'
                      : 'text-slate-400 group-hover:text-[#1d5ec4]'
                  }`}
                >
                  {row.index}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={`text-[18px] font-bold tracking-tight transition-colors sm:text-[20px] ${
                        row.featured
                          ? 'text-[#133a7c]'
                          : 'text-slate-900 group-hover:text-[#1d5ec4]'
                      }`}
                    >
                      {row.workspace}
                    </h3>

                    {row.featured && (
                      <span className="rounded-full bg-[#1f62d1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 text-[13px] font-medium text-[#1d5ec4]">
                    {row.subtitle}
                  </p>

                  <p className="mt-1.5 max-w-2xl text-[13.5px] leading-snug text-slate-600">
                    {row.description}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Ideal For:
                    </span>
                    {row.idealFor.map((useCase) => (
                      <span
                        key={useCase}
                        className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${
                          row.featured
                            ? 'border-[#1f62d1]/20 bg-white text-slate-700'
                            : 'border-slate-200/80 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Prominent Price Display + Subtle Link Arrow */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 sm:justify-end sm:gap-4 sm:border-t-0 sm:pt-0">
                {row.isHourly ? (
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    Hourly Rate
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:hidden">
                    Monthly
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <div className="text-right tabular-nums">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Starting at
                    </span>
                    <div className="mt-0.5 flex items-baseline justify-end gap-1">
                      <span
                        className={`text-[28px] font-bold leading-none tracking-tight transition-colors sm:text-[32px] ${
                          row.featured
                            ? 'text-[#1f62d1]'
                            : 'text-slate-900 group-hover:text-[#1f62d1]'
                        }`}
                      >
                        {row.amount}
                      </span>
                      <span className="text-[13.5px] font-medium text-slate-500">
                        {row.unit}
                      </span>
                    </div>
                  </div>

                  <FiArrowUpRight
                    className="h-4 w-4 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1f62d1]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
