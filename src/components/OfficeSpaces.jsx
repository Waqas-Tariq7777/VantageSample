import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiChevronDown } from 'react-icons/fi';
import { OFFICE_SPACES } from '../data/offices';

/**
 * "Office Spaces" section displaying square architectural cards with a
 * colorful centerpiece card, consistent tier pricing, and a "View More Office Spaces" toggle.
 */
export default function OfficeSpaces() {
  const [showAll, setShowAll] = useState(false);

  const visibleOffices = showAll ? OFFICE_SPACES : OFFICE_SPACES.slice(0, 3);

  return (
    <section
      aria-labelledby="office-spaces-heading"
      className="bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d5ec4]">
            Office Spaces
          </span>
          <h2
            id="office-spaces-heading"
            className="font-instrument mt-3.5 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Private Office Space in{' '}
            <span className="italic text-[#1d5ec4]">Downtown Vancouver</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Find the right office space for your business at Vantage Business
            Centre. From flexible private offices and compact studio offices to
            dedicated team workspaces, explore professional office solutions
            designed to support your business in Downtown Vancouver.
          </p>
        </div>

        {/* Square Office Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleOffices.map((office, index) => {
            const isCenterFeatured = index === 1;

            return (
              <Link
                key={office.id}
                to={office.to}
                className={`group flex flex-col justify-between rounded-none border transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5ec4] focus-visible:ring-offset-2 ${
                  isCenterFeatured
                    ? 'border-[#1d5ec4] bg-gradient-to-br from-[#1f62d1] via-[#1b54b2] to-[#133a7c] text-white shadow-[0_20px_45px_rgba(29,94,196,0.28)]'
                    : 'border-slate-200 bg-white text-slate-900 shadow-xs hover:border-[#1d5ec4]/45 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]'
                }`}
              >
                <div>
                  {/* Card Image */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={office.image}
                      alt={office.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        isCenterFeatured
                          ? 'bg-white text-[#1d5ec4]'
                          : 'bg-slate-900/80 text-white backdrop-blur-xs'
                      }`}
                    >
                      {office.tierLabel}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3
                      className={`text-[19px] font-bold leading-snug ${
                        isCenterFeatured ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {office.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-[13.5px] leading-relaxed ${
                        isCenterFeatured ? 'text-blue-50/90' : 'text-slate-600'
                      }`}
                    >
                      {office.description}
                    </p>

                    {/* Ideal Audience & Consistent Pricing */}
                    <div
                      className={`mt-4 space-y-1.5 border-t pt-3.5 text-[12.5px] ${
                        isCenterFeatured
                          ? 'border-white/20'
                          : 'border-slate-100'
                      }`}
                    >
                      <p
                        className={
                          isCenterFeatured ? 'text-blue-50/90' : 'text-slate-600'
                        }
                      >
                        <span
                          className={`font-semibold ${
                            isCenterFeatured ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          Ideal for:
                        </span>{' '}
                        {office.idealFor}
                      </p>
                      <div className="pt-1">
                        <p
                          className={`text-[15px] font-bold ${
                            isCenterFeatured ? 'text-white' : 'text-[#1d5ec4]'
                          }`}
                        >
                          {office.price}
                        </p>
                        <p
                          className={`text-[11.5px] ${
                            isCenterFeatured
                              ? 'text-blue-100/80'
                              : 'text-slate-500'
                          }`}
                        >
                          {office.pricingNote}
                        </p>
                      </div>
                    </div>

                    {/* 3 Key Benefits */}
                    <ul className="mt-4 space-y-2">
                      {office.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className={`flex items-start gap-2 text-[13px] ${
                            isCenterFeatured
                              ? 'text-blue-50'
                              : 'text-slate-700'
                          }`}
                        >
                          <FiCheck
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isCenterFeatured
                                ? 'text-blue-200'
                                : 'text-[#1d5ec4]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div
                  className={`border-t px-6 py-4 ${
                    isCenterFeatured
                      ? 'border-white/15 bg-white/5'
                      : 'border-slate-100 bg-slate-50/60'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 text-[13.5px] font-semibold transition-colors ${
                      isCenterFeatured
                        ? 'text-white'
                        : 'text-[#1d5ec4] group-hover:text-[#184fa9]'
                    }`}
                  >
                    <span>{office.cta}</span>
                    <FiArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View More Office Spaces Button */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 border border-[#1f62d1] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1f62d1] transition-colors hover:bg-[#1f62d1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
          >
            <span>
              {showAll
                ? 'Show Fewer Office Spaces'
                : 'View More Office Spaces'}
            </span>
            <FiChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                showAll ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
