import React from 'react';

const GROWTH_STEPS = [
  {
    step: 'STEP 1 · $89',
    title: 'Business Address',
    description: 'Register your company downtown.',
    barColor: 'bg-[#b8d0fb]',
  },
  {
    step: 'STEP 2 · $289',
    title: 'Flex Desk',
    description: 'Come in when home gets loud.',
    barColor: 'bg-[#8cb3f8]',
  },
  {
    step: 'STEP 3 · $375',
    title: 'Resident Desk',
    description: 'Keep your setup every day.',
    barColor: 'bg-[#5a91f2]',
  },
  {
    step: 'STEP 4 · $550–$750',
    title: 'Flex or Studio Office',
    description: 'A door for calls and clients.',
    barColor: 'bg-[#1f62d1]',
  },
  {
    step: 'STEP 5 · $750',
    title: 'Team Office',
    description: 'Room for the people you hire.',
    barColor: 'bg-[#0b132b]',
  },
];

export default function GrowWithVantage() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[600px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f62d1]">
            GROW WITH VANTAGE
          </p>
          <h2 className="mt-3 font-instrument text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[46px]">
            Start small. Move up without moving out.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#475569] sm:text-base">
            Your address, mail and community stay the same as your plan changes.
          </p>
        </div>

        {/* 5-Step Progression */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {GROWTH_STEPS.map((item) => (
            <div key={item.title} className="flex flex-col">
              <div
                className={`h-[3px] w-full rounded-full ${item.barColor}`}
                aria-hidden="true"
              />
              <p className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#64748b]">
                {item.step}
              </p>
              <h3 className="mt-1.5 text-[18px] font-bold leading-snug text-[#0b132b]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
