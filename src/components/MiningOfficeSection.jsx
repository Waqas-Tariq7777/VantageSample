import React from 'react';
import {
  FiClock,
  FiLayers,
  FiTrendingUp,
  FiUserCheck,
  FiUsers,
} from 'react-icons/fi';
import miningPhoto from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const MINING_CARDS = [
  {
    icon: FiUsers,
    title: 'Board & investor meetings',
    description: 'Up to 8 meeting room hours a month on Premium.',
  },
  {
    icon: FiClock,
    title: 'Site calls at any hour',
    description: '24/7 access on Premium plans.',
  },
  {
    icon: FiTrendingUp,
    title: 'Small HQ, room to grow',
    description: 'Offices for up to 4, with the option to move to a larger office.',
  },
  {
    icon: FiUserCheck,
    title: 'One point of contact',
    description: 'A dedicated account contact on Team Premium.',
  },
];

export default function MiningOfficeSection() {
  return (
    <section
      id="mining"
      aria-labelledby="mining-office-heading"
      className="scroll-mt-24 relative overflow-hidden bg-gradient-to-br from-[#06132b] via-[#071836] to-[#0d2858] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#60a5fa]/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
              <FiLayers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>MINING &amp; EXPLORATION COMPANIES</span>
            </div>
            <h2
              id="mining-office-heading"
              className="font-instrument mt-3.5 text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-white sm:text-[44px]"
            >
              A head office in the city the mining world calls home
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-slate-300 sm:text-base">
              <p>
                More than 1,000 global exploration and mining companies are
                headquartered in Vancouver, alongside the geologists, engineers,
                lawyers, auditors and investors who serve them. For a junior or
                mid-tier company, the head office is where the board meets,
                investors visit and filings are kept, while the work itself
                happens at a project site far away.
              </p>
              <p>
                A Team Dedicated Office on West Pender Street gives a lean
                corporate team a professional base close to the financial
                district, with meeting rooms for board and investor meetings,
                24/7 access for calls with sites in other time zones, and the
                option to move to a larger office as a project advances.
              </p>
            </div>
          </div>

          {/* Right Column - Framed Photo + 2x2 Dark Cards */}
          <div className="space-y-4 lg:col-span-6">
            <div className="relative h-44 overflow-hidden rounded-2xl border border-white/15 shadow-lg">
              <img
                src={miningPhoto}
                alt="Downtown Vancouver head office and boardroom space for mining companies"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06132b]/80 via-[#06132b]/20 to-transparent"
              />
              <p className="absolute bottom-3.5 left-5 text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
                West Pender Financial District Base
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {MINING_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-white/15 bg-gradient-to-br from-[#0e2650] to-[#0a1d3e] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60a5fa]/50"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#1f62d1] text-white shadow-sm">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[15.5px] font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-300">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
