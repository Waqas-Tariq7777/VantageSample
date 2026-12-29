import React from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiGlobe, FiShield, FiUsers } from 'react-icons/fi';
import flexImg from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';
import smallImg from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import teamImg from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const OFFICE_SIZES = [
  {
    icon: FiBriefcase,
    image: flexImg,
    imageAlt: 'Single Flex Studio private office in Downtown Vancouver',
    eyebrow: 'FLEX OFFICE',
    title: 'Single Flex Studio',
    description:
      'A compact private office for 1–2 professionals, with a premium street address and mail receiving included.',
    price: '$550',
    tiers: 'Essential $550 · Signature $650 · Premium $675',
    featured: false,
    accentBar: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiShield,
    image: smallImg,
    imageAlt: 'Single Dedicated Studio enclosed private office',
    eyebrow: 'SMALL OFFICE',
    title: 'Single Dedicated Studio',
    description:
      'A private enclosed office for one person, with meeting room hours included from the Essential package.',
    price: '$750',
    tiers: 'Essential $750 · Signature $850 · Premium $875',
    featured: true,
    accentBar: 'from-[#1f62d1] to-[#0b132b]',
  },
  {
    icon: FiUsers,
    image: teamImg,
    imageAlt: 'Team Dedicated Office suite for growing teams',
    eyebrow: 'TEAM OFFICE',
    title: 'Team Dedicated Office',
    description:
      'A private enclosed office for 2 people on Essential, 3 on Signature and 4 on Premium.',
    price: '$750',
    tiers: 'Essential $750 · Signature $1,150 · Premium $1,500',
    featured: false,
    accentBar: 'from-[#3b82f6] to-[#184fa9]',
  },
];

export default function PrivateOfficeSizesSection() {
  return (
    <section
      id="sizes"
      aria-labelledby="choose-by-team-size-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
            <FiUsers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CHOOSE BY TEAM SIZE</span>
          </div>
          <h2
            id="choose-by-team-size-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[44px]"
          >
            Three private offices, from one person to four
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.7] text-[#475569] sm:text-base">
            Each office comes in Essential, Signature and Premium packages, so
            you can add services as your needs grow.
          </p>
        </div>

        {/* 3-Column Office Size Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OFFICE_SIZES.map((office) => {
            const Icon = office.icon;
            return (
              <div
                key={office.title}
                className={`group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 ${
                  office.featured
                    ? 'border-2 border-[#1f62d1] bg-gradient-to-b from-[#f2f7ff] to-white shadow-[0_18px_42px_rgba(31,98,209,0.12)]'
                    : 'border border-slate-200 bg-white shadow-2xs hover:shadow-md'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-r ${office.accentBar}`}
                />

                {/* Top Office Photo */}
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={office.image}
                    alt={office.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {office.featured && (
                    <span className="absolute right-4 top-3 rounded-full bg-[#1f62d1] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white shadow-sm">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1f62d1]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
                        {office.eyebrow}
                      </p>
                    </div>
                    <h3 className="mt-3 text-[20px] font-bold text-[#0b132b]">
                      {office.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                      {office.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <p className="text-[12.5px] font-medium text-[#475569]">
                      from
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="font-instrument text-[42px] leading-none text-[#0b132b]">
                        {office.price}
                      </span>
                      <span className="text-[14px] text-[#475569]">/month</span>
                    </div>
                    <p className="mt-2.5 text-[12.5px] font-medium text-[#184fa9]">
                      {office.tiers}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Virtual Office Callout + Compare Link */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1f62d1]/20 bg-gradient-to-r from-[#eef4ff] via-[#f4f8ff] to-[#e6efff] px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5 sm:items-center">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f62d1] text-white shadow-xs">
              <FiGlobe className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[15px] font-bold text-[#0b132b]">
                Don&apos;t need a room every day?
              </p>
              <p className="mt-0.5 text-[14px] text-[#475569]">
                A Virtual Office gives you the same street address and mail
                handling: Non-Resident from $89, Resident from $125 a month.
              </p>
            </div>
          </div>
          <Link
            to="/office-spaces/pricing"
            className="shrink-0 rounded-lg bg-[#1f62d1] px-4 py-2.5 text-[14px] font-bold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
          >
            Compare all packages →
          </Link>
        </div>
      </div>
    </section>
  );
}
