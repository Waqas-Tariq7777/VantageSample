import React from 'react';
import { FiBarChart2, FiBriefcase, FiShield } from 'react-icons/fi';
import legalPhoto from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import acctPhoto from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';
import finPhoto from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const PRACTICE_CARDS = [
  {
    icon: FiShield,
    image: legalPhoto,
    imageAlt: 'Confidential private office for lawyers and legal professionals',
    title: 'Lawyers & legal professionals',
    description:
      'Sole practitioners, notaries and small firms get an enclosed office for confidential conversations, reception to greet clients, a meeting room for signings, and printing and scanning for documents.',
    suggested: 'Suggested: Single Dedicated Studio · Signature',
    topBar: 'from-[#60a5fa] to-[#1f62d1]',
    iconBg: 'from-[#3b82f6] to-[#1f62d1]',
  },
  {
    icon: FiBarChart2,
    image: acctPhoto,
    imageAlt: 'Private office space for accountants and bookkeepers',
    title: 'Accountants & bookkeepers',
    description:
      'Work late through tax season with 24/7 access, keep paper secure with mail shredding and 90-day storage, and let annual reminders flag BC annual report and CRA deadlines.',
    suggested: 'Suggested: Single Flex Studio · Premium',
    topBar: 'from-[#3b82f6] to-[#184fa9]',
    iconBg: 'from-[#1f62d1] to-[#184fa9]',
  },
  {
    icon: FiBriefcase,
    image: finPhoto,
    imageAlt: 'Client-ready office for financial advisors and planners',
    title: 'Financial advisors & planners',
    description:
      'Meet clients in a private room, take calls in your business name, and work comfortably at a sit-stand desk, with 6 meeting room hours a month for reviews and planning sessions.',
    suggested: 'Suggested: Single Dedicated Studio · Premium',
    topBar: 'from-[#1f62d1] to-[#0b132b]',
    iconBg: 'from-[#184fa9] to-[#0b132b]',
  },
];

export default function ClientFacingPracticesSection() {
  return (
    <section
      id="practices"
      aria-labelledby="client-facing-practices-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Left-Aligned Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
            <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LAW, ACCOUNTING &amp; FINANCIAL ADVICE</span>
          </div>
          <h2
            id="client-facing-practices-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[44px]"
          >
            Private offices for client-facing professional practices
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#475569] sm:text-base">
            When clients share their legal matters, tax records or investments,
            they expect a closed door and a professional welcome. Our enclosed
            offices, staffed reception and bookable meeting rooms are set up for
            exactly that.
          </p>
        </div>

        {/* 3-Column Practice Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRACTICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#1f62d1]/15 bg-gradient-to-b from-white to-[#f8faff] shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${card.topBar}`}
                />

                <div className="relative h-40 overflow-hidden bg-slate-100">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute bottom-3 left-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${card.iconBg}`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-[18px] font-bold text-[#0b132b]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-block rounded-full border border-[#1f62d1]/20 bg-[#eef4ff] px-4 py-2 text-[12.5px] font-bold leading-snug text-[#184fa9]">
                      {card.suggested}
                    </span>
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
