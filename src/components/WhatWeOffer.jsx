import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiMail, FiSearch } from 'react-icons/fi';
import { SERVICE_CATEGORIES } from '../data/services';
import workspaceImgOne from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import workspaceImgTwo from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import workspaceImgThree from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

/**
 * Compact "What We Offer" section:
 * Left side displays heading, intro, 3x2 grid of 6 action/category buttons
 * (defaulting to Top Picks), and the 3-image staggered collage below.
 * Right side displays a 2-column grid of compact service cards where an odd
 * final card spans full width.
 */
export default function WhatWeOffer({ onOpenFindOffice }) {
  const [activeCategoryId, setActiveCategoryId] = useState(
    SERVICE_CATEGORIES[0].id
  );

  const activeCategory =
    SERVICE_CATEGORIES.find((category) => category.id === activeCategoryId) ||
    SERVICE_CATEGORIES[0];

  const hasOddCards = activeCategory.services.length % 2 === 1;

  return (
    <section
      aria-labelledby="what-we-offer-heading"
      className="bg-slate-50 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, Subtitle, 3x2 Buttons & 3-Image Collage */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2
                id="what-we-offer-heading"
                className="font-instrument text-4xl font-normal tracking-tight text-slate-900 sm:text-[46px]"
              >
                What We <span className="italic text-[#1d5ec4]">Offer</span>
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                From flexible office spaces and coworking solutions to
                professional business services, Vantage Business Centre provides
                the workspace and support your business needs to grow in
                Vancouver.
              </p>

              {/* 6 Buttons arranged in a 3 x 2 Grid below description & above images */}
              <div
                role="tablist"
                aria-label="Service categories and quick actions"
                className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      id={`tab-${category.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`panel-${category.id}`}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`rounded-lg px-3 py-2 text-center text-[12.5px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5ec4] focus-visible:ring-offset-2 ${
                        isSelected
                          ? 'bg-[#1d5ec4] text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1d5ec4]/40 hover:text-[#1d5ec4]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}

                {/* 5th Button: Contact Us */}
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-[12.5px] font-semibold text-slate-700 transition-all duration-200 hover:border-[#1d5ec4]/40 hover:text-[#1d5ec4]"
                >
                  <FiMail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Contact Us</span>
                </Link>

                {/* 6th Button: Find Office (opens shared Navbar dialog) */}
                <button
                  type="button"
                  onClick={() => onOpenFindOffice?.()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1f62d1] bg-[#eff6ff] px-3 py-2 text-center text-[12.5px] font-semibold text-[#1d5ec4] transition-all duration-200 hover:bg-[#dbeafe] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5ec4] focus-visible:ring-offset-2"
                >
                  <FiSearch
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Find Office</span>
                </button>
              </div>
            </div>

            {/* Compact 3-Image Staggered Collage */}
            <div className="relative mt-6 max-w-[440px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2.5 -top-2.5 h-20 w-20 rounded-2xl bg-[#1d5ec4]/10"
              />
              <div className="relative grid grid-cols-12 items-end gap-2.5">
                <div className="col-span-7 overflow-hidden rounded-2xl shadow-md ring-2 ring-white">
                  <img
                    src={workspaceImgOne}
                    alt="Modern office workspace in Downtown Vancouver"
                    className="h-28 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-32"
                  />
                </div>
                <div className="col-span-5 translate-y-2 overflow-hidden rounded-2xl shadow-md ring-4 ring-slate-50">
                  <img
                    src={workspaceImgTwo}
                    alt="Collaborative coworking environment at Vantage Business Centre"
                    className="h-22 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-26"
                  />
                </div>
                <div className="col-span-8 col-start-3 z-10 -mt-2.5 overflow-hidden rounded-2xl shadow-lg ring-4 ring-slate-50">
                  <img
                    src={workspaceImgThree}
                    alt="Private meeting and studio space in Vancouver"
                    className="h-22 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-26"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact 2-Column Service Cards Grid */}
          <div className="flex flex-col lg:col-span-7">
            <div
              id={`panel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory.id}`}
              className="grid flex-1 grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              {activeCategory.services.map((service, index) => {
                const ServiceIcon = service.icon;
                const isOddFinalCard =
                  hasOddCards && index === activeCategory.services.length - 1;

                return (
                  <article
                    key={service.title}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1d5ec4]/40 hover:shadow-[0_10px_24px_rgba(29,94,196,0.09)] ${
                      isOddFinalCard ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1d5ec4] transition-colors duration-200 group-hover:bg-[#1d5ec4] group-hover:text-white">
                          <ServiceIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="text-[14.5px] font-semibold leading-snug text-slate-900">
                          {service.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-[12.5px] leading-snug text-slate-600">
                        {service.description}
                      </p>

                      {service.highlights?.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-[12px] font-medium text-slate-700"
                            >
                              <FiCheck
                                className="h-3.5 w-3.5 shrink-0 text-[#1d5ec4]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-2.5">
                      <Link
                        to={service.to}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1d5ec4] transition-colors hover:text-[#184fa9]"
                      >
                        <span>{service.cta}</span>
                        <FiArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
