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
export default function OfficeCostBreakdown({
  eyebrow = 'Small Office Amenities',
  headingPrefix = 'Know Exactly What Your',
  headingHighlight = 'Office Space Includes',
  description = 'Vantage Business Centre provides a fully equipped workspace environment designed around productivity, convenience, and business growth.',
  services = INCLUDED_SERVICES,
  image = workspaceOfficeImg,
  imageAlt = 'Fully equipped private office space at Vantage Business Centre in Downtown Vancouver',
}) {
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
              <span>{eyebrow}</span>
            </div>

            <h2
              id="office-cost-breakdown-heading"
              className="font-instrument mt-3 text-3xl font-normal leading-[1.12] tracking-tight text-white sm:text-[42px]"
            >
              {headingPrefix}{' '}
              <span className="italic text-blue-100">{headingHighlight}</span>
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-blue-50/90">
              {description}
            </p>

            <div className="mt-7">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-100">
                Services Include
              </h3>

              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-[13px] font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
                      <FiCheck className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Curved Office Photograph overlapping white strip */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-lg overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[96px] shadow-[0_20px_50px_rgba(15,23,42,0.28)] lg:ml-auto">
              <img
                src={image}
                alt={imageAlt}
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
