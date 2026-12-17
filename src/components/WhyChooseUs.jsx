import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiChevronRight } from 'react-icons/fi';
import whyChooseImg from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

const WHY_CHOOSE_BENEFITS = [
  {
    title: 'A Convenient Downtown Vancouver Location',
    description:
      "Work from 515 West Pender Street, near Waterfront Station and Vancouver's downtown business district.",
  },
  {
    title: 'Flexible Workspace Options',
    description:
      'Choose from coworking desks, dedicated workstations, virtual office solutions, and private offices to suit your working needs.',
  },
  {
    title: 'Flexible Monthly Plans',
    description:
      'Choose a workspace solution with flexible monthly terms instead of committing to a traditional long-term office arrangement.',
  },
  {
    title: 'A Professional Business Address',
    description:
      'Establish your business presence with a Downtown Vancouver address and professional mail and package handling services.',
  },
  {
    title: 'Workspace That Grows With Your Business',
    description:
      'Start with a virtual office or coworking desk and explore private office and team workspace options as your business needs change.',
  },
  {
    title: 'Professional Networking Opportunities',
    description:
      'Connect with entrepreneurs, consultants, and other professionals in a business-focused environment that encourages collaboration and professional relationships.',
  },
];

/**
 * Compact "Why Choose Us" section matching the reference layout:
 * Left workspace photo with a sweeping curved bottom-left corner,
 * paired with a dark geometric-ribbon header block, blue-checkmark benefits list,
 * and a compact Book a Tour CTA on the right.
 */
export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Column: Compact Photo with Sweeping Bottom-Left Curve */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] overflow-hidden rounded-bl-[100px] sm:min-h-[320px] lg:min-h-0 lg:rounded-bl-[120px]">
              <img
                src={whyChooseImg}
                alt="Modern meeting and workspace interior at Vantage Business Centre in Downtown Vancouver"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Compact Dark Header Banner + Checkmark Benefits + CTA */}
          <div className="flex flex-col bg-white lg:col-span-7">
            {/* Top Dark Header Block with Diagonal Grid & Blue Bottom Ribbons */}
            <div className="relative overflow-hidden bg-[#15171c] px-6 pb-8 pt-6 text-white sm:px-8 sm:pt-7">
              {/* Subtle grid lines in top-right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-36 w-48 opacity-15"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                  transform: 'skewX(-16deg) translateX(20px)',
                }}
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  <span
                    className="h-[2px] w-3.5 bg-[#3b82f6]"
                    aria-hidden="true"
                  />
                  <span>Why Vantage</span>
                </div>

                <h2
                  id="why-choose-heading"
                  className="font-instrument mt-2 text-2xl font-normal leading-[1.15] tracking-tight text-white sm:text-[32px]"
                >
                  Why Choose Vantage Business Centre in{' '}
                  <span className="italic text-[#60a5fa]">
                    Downtown Vancouver?
                  </span>
                </h2>

                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">
                  Find a professional workspace in Downtown Vancouver with
                  flexible monthly options, a convenient business address, and
                  workspace solutions designed for freelancers, startups, remote
                  professionals, and growing businesses.
                </p>
              </div>

              {/* Layered Blue Geometric Ribbons at Bottom of Dark Block */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 44"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 h-6 w-full"
              >
                <polygon points="0,44 0,14 340,44" fill="#1e40af" opacity="0.85" />
                <polygon points="180,44 600,6 600,44" fill="#1d5ec4" opacity="0.92" />
                <polygon points="0,44 310,22 600,44" fill="#2563eb" opacity="0.65" />
              </svg>
            </div>

            {/* Bottom White Area: Compact 6 Benefits List + CTA */}
            <div className="flex flex-1 flex-col justify-between px-6 py-5 sm:px-8 sm:py-6">
              <ul className="space-y-2">
                {WHY_CHOOSE_BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-2.5">
                    <FiCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1f62d1]"
                      aria-hidden="true"
                    />
                    <div className="text-[12.5px] leading-snug">
                      <span className="font-semibold text-slate-900">
                        {benefit.title}:
                      </span>{' '}
                      <span className="text-slate-600">
                        {benefit.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Compact CTA Footer */}
              <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-[15px] font-bold text-slate-900">
                    Ready to Find Your Workspace?
                  </h3>
                  <p className="text-[12.5px] text-slate-600">
                    Explore a professional workspace in Downtown Vancouver.
                  </p>
                </div>
                <Link
                  to="/book-a-tour"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#1f62d1] px-5 py-2 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
                >
                  <span>Book a Tour</span>
                  <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
