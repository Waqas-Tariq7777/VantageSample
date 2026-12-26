import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PLAN_SITUATIONS = [
  {
    id: 'business-address',
    prompt: 'I only need a business address',
    recommendations: [
      {
        name: 'Business Address',
        price: '$89/month',
        description:
          'A downtown Vancouver address and mail handling, without paying for a desk.',
        to: '/business-services/virtual-office',
      },
    ],
  },
  {
    id: 'part-time-days',
    prompt: 'I work here 1–3 days a week',
    recommendations: [
      {
        name: 'Flex Desk',
        price: '$289/month',
        description:
          'Flexible hot desk access in a modern coworking environment whenever you drop in.',
        to: '/coworking/flex-desk',
      },
    ],
  },
  {
    id: 'every-day',
    prompt: 'I am in almost every day',
    recommendations: [
      {
        name: 'Dedicated Desk',
        price: '$375/month',
        description:
          'Your own reserved Resident Desk workstation in Downtown Vancouver with daily access.',
        to: '/coworking/resident-desk',
      },
    ],
  },
  {
    id: 'private-calls',
    prompt: 'I need a private room for calls',
    recommendations: [
      {
        name: 'Meeting Room',
        price: '$35/hour',
        description:
          'Private meeting space for client calls, presentations, and focused discussions by the hour.',
        to: '/business-services/meeting-rooms',
      },
      {
        name: 'Single Flex Studio',
        price: '$550/month',
        description:
          'Your own flexible private studio office if you take confidential calls every day.',
        to: '/office-spaces/small-offices',
      },
    ],
  },
  {
    id: 'own-office',
    prompt: 'I want my own office (1–2 people)',
    recommendations: [
      {
        name: 'Single Dedicated Studio',
        price: '$750/month',
        description:
          'A compact, fully enclosed small private office designed for 1–2 professionals.',
        to: '/office-spaces/small-offices',
      },
      {
        name: 'Single Flex Studio',
        price: '$550/month',
        description:
          'A flexible monthly studio option for solo professionals seeking privacy.',
        to: '/office-spaces/small-offices',
      },
    ],
  },
  {
    id: 'team-office',
    prompt: 'I need an office for my team',
    recommendations: [
      {
        name: 'Team Dedicated Office',
        price: '$750/month',
        description:
          'A dedicated private office environment built for team collaboration and growth.',
        to: '/office-spaces/team-offices',
      },
    ],
  },
];

/**
 * "Find Your Plan" interactive selector matching the reference layout.
 * Renders with no option selected and no suggestions visible by default;
 * selecting a work-style prompt reveals the matching Prices at a Glance plan(s).
 */
export default function FindYourPlan() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedSituation = PLAN_SITUATIONS.find(
    (item) => item.id === selectedId
  );

  return (
    <section
      aria-labelledby="find-your-plan-heading"
      className="border-t border-slate-200/70 bg-[#f4f7fc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow, Heading & Intro */}
          <div className="lg:col-span-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#1f62d1]">
              FIND YOUR PLAN
            </p>

            <h2
              id="find-your-plan-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-tight text-slate-900 sm:text-[44px]"
            >
              Not sure which plan fits? Start with how you work.
            </h2>

            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
              Choose the line that sounds most like you. We will highlight the
              plan most people in your situation pick.
            </p>
          </div>

          {/* Right Column: 6 Situation Options + Dynamic Recommendation */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PLAN_SITUATIONS.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className={`rounded-xl border px-5 py-3.5 text-left text-[13.5px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] ${
                      isSelected
                        ? 'border-[#1f62d1] bg-[#1f62d1] text-white shadow-sm'
                        : 'border-slate-200/90 bg-white text-slate-800 hover:border-[#1f62d1]/50 hover:text-[#1d5ec4]'
                    }`}
                  >
                    {item.prompt}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Recommendations (Hidden until user selects an option) */}
            {selectedSituation && (
              <div className="mt-5 space-y-3">
                {selectedSituation.recommendations.map((rec) => (
                  <div
                    key={rec.name}
                    className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#1f62d1] bg-white px-6 py-4.5 shadow-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
                        RECOMMENDED FOR YOU
                      </p>
                      <h3 className="mt-1 text-[17px] font-bold text-slate-900">
                        {rec.name} ·{' '}
                        <span className="text-[#1f62d1]">{rec.price}</span>
                      </h3>
                      <p className="mt-1 text-[13px] text-slate-600">
                        {rec.description}
                      </p>
                    </div>

                    <Link
                      to={rec.to}
                      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
                    >
                      See the plan
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
