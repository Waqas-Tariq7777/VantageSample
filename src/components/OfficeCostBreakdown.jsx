import React from 'react';
import { FiCheck } from 'react-icons/fi';
import workspaceOfficeImg from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

const INCLUDED_SERVICES = [
  'High-speed internet',
  'Professional meeting rooms',
  'Shared lounges & common areas',
  'Kitchen facilities',
  'Secure office environment',
  'Mail & package handling',
  'Networking opportunities',
  'Business-friendly atmosphere',
];

/**
 * Total Office Cost Breakdown section matching the royal-blue reference design:
 * Left diagonal grid texture, updated "TRANSPARENT OFFICE PRICING" topline and
 * "Know Exactly What Your Office Space Includes" heading, 8 checkmark services,
 * and a right-side curved office photo overlapping a vertical white accent strip.
 */
export default function OfficeCostBreakdown() {
  return (
    <section
      aria-labelledby="office-cost-breakdown-heading"
      className="relative overflow-hidden bg-[#1d5ec4] py-14 text-white sm:py-18"
    >
      {/* Subtle diagonal grid accent on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-72 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          transform: 'skewX(-12deg) translateX(-40px)',
        }}
      />

      {/* Vertical accent strip split equally: top 50% white, bottom 50% blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-0 hidden h-full w-24 bg-[linear-gradient(to_bottom,#ffffff_50%,#1d5ec4_50%)] lg:block xl:right-14"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Topline, Heading, Description & Services List */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-blue-100">
              <span className="h-[2px] w-4 bg-white/85" aria-hidden="true" />
              <span>Small Office Amenities</span>
            </div>

            <h2
              id="office-cost-breakdown-heading"
              className="font-instrument mt-3 text-3xl font-normal leading-[1.12] tracking-tight text-white sm:text-[42px]"
            >
              Know Exactly What Your Office Space Includes
            </h2>

            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-blue-50/90">
              Vantage Business Centre provides a fully equipped workspace
              environment designed around productivity, convenience, and
              business growth.
            </p>

            <h3 className="mt-6 text-[16px] font-bold text-white">
              Services Include
            </h3>

            <ul className="mt-3.5 space-y-2.5">
              {INCLUDED_SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2.5 text-[13.5px] text-blue-50/95"
                >
                  <FiCheck
                    className="h-4 w-4 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Curved Office Photograph overlapping white strip */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-lg overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[96px] shadow-[0_20px_50px_rgba(15,23,42,0.28)] lg:ml-auto">
              <img
                src={workspaceOfficeImg}
                alt="Fully equipped private office space at Vantage Business Centre in Downtown Vancouver"
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
