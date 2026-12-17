import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { BUSINESS_SOLUTIONS } from '../data/businessSolutions';

/**
 * "Business Solutions" section displaying all six Vancouver business services
 * using the ice-blue curved-corner card design from Featured Workspaces,
 * initially showing 3 cards with a "View More Business Solutions" toggle.
 */
export default function BusinessSolutions() {
  const [showAll, setShowAll] = useState(false);

  const visibleSolutions = showAll
    ? BUSINESS_SOLUTIONS
    : BUSINESS_SOLUTIONS.slice(0, 3);

  return (
    <section
      aria-labelledby="business-solutions-heading"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d5ec4]">
            Business Solutions
          </span>
          <h2
            id="business-solutions-heading"
            className="font-instrument mt-3.5 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Business Solutions &amp; Professional Services in{' '}
            <span className="italic text-[#1d5ec4]">Vancouver</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Discover professional business solutions in Vancouver designed to
            help your company build a stronger presence, improve online
            visibility, and support long-term growth. From business address
            services and website development to digital marketing and business
            growth strategy, Vantage Business Centre provides solutions to
            support your business at every stage.
          </p>
        </div>

        {/* Business Solution Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleSolutions.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <Link
                key={service.id}
                to={service.to}
                className="group flex flex-col justify-between rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[84px] bg-[#eaf3ff] p-7 transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2 sm:p-8"
              >
                <div>
                  {/* Top Icon */}
                  <div className="text-[#1f62d1]">
                    <ServiceIcon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-[20px] font-bold leading-snug text-slate-900">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-700">
                    {service.description}
                  </p>

                  {/* Audience & Price */}
                  <div className="mt-4 space-y-1.5 border-t border-[#1f62d1]/15 pt-4 text-[13px]">
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Ideal for:
                      </span>{' '}
                      {service.idealFor}
                    </p>
                    <p className="font-semibold text-[#1d5ec4]">
                      {service.price}
                    </p>
                  </div>

                  {/* 3 Key Benefits */}
                  <ul className="mt-4 space-y-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
                      >
                        <FiCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1f62d1]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solid Royal Blue CTA Button */}
                <div className="mt-7">
                  <span className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors group-hover:bg-[#184fa9]">
                    <span>{service.cta}</span>
                    <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View More Business Solutions Toggle */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-md border border-[#1f62d1] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1f62d1] transition-colors hover:bg-[#1f62d1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
          >
            <span>
              {showAll
                ? 'Show Fewer Business Solutions'
                : 'View More Business Solutions'}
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
