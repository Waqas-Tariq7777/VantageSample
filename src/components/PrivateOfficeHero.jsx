import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import privateOfficePhoto from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const PROFESSION_OPTIONS = [
  { id: 'legal', label: 'Lawyers' },
  { id: 'acct', label: 'Accountants' },
  { id: 'fin', label: 'Financial advisors' },
  { id: 'npo', label: 'Non-profits & NGOs' },
  { id: 'intl', label: 'Non-resident companies' },
  { id: 'mining', label: 'Mining companies' },
  { id: 'consult', label: 'Consultants' },
  { id: 'therapy', label: 'Therapists' },
];

/**
 * Full-screen architectural split hero for the Private Office page.
 * Matches SmallOfficeHero's warm off-white background (#f7f5f0) and
 * right-side soft gradient-emergent photograph, with content tailored
 * to Private Office Space in Downtown Vancouver.
 */
export default function PrivateOfficeHero({
  onOpenFindOffice,
  selectedProfession,
  onSelectProfession,
  image = privateOfficePhoto,
  imageAlt = 'Modern private office space with natural light at Vantage Business Centre in Downtown Vancouver',
}) {
  const [localProfession, setLocalProfession] = useState(null);
  const currentProfession =
    selectedProfession !== undefined ? selectedProfession : localProfession;

  const handleSelectProfession = (id) => {
    if (onSelectProfession) {
      onSelectProfession(id);
    } else {
      setLocalProfession(id);
    }
    const target = document.getElementById('who');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="private-office-hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#f7f5f0] md:h-screen"
    >
      {/* Right-Side Architectural Image with Soft Blur & Gradient Emergence (Tablet/Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[56%] md:block lg:w-[58%]"
      >
        {/* Sharp Base Photograph fading in smoothly from left to right */}
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover object-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 12%, black 28%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 12%, black 28%)',
          }}
        />

        {/* Subtle Narrow Blur Band along Left Edge */}
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full scale-[1.01] object-cover object-center blur-[2px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, transparent 22%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, transparent 22%)',
          }}
        />

        {/* Narrow Warm Off-White Veil ensuring zero visible straight boundary */}
        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#f7f5f0] via-[#f7f5f0]/35 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 sm:pb-24 md:pt-12 lg:px-8">
        <div className="animate-editorial-up max-w-2xl md:max-w-[54%] lg:max-w-[50%]">
          {/* Eyebrow */}
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#1d5ec4] sm:text-[12px]">
            PRIVATE OFFICE SPACE · DOWNTOWN VANCOUVER
          </p>

          {/* Main Heading */}
          <h1
            id="private-office-hero-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.06] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]"
          >
            Private office space in{' '}
            <span className="italic text-[#1d5ec4]">Downtown Vancouver,</span>{' '}
            built around the work you do
          </h1>

          {/* Supporting Description */}
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-[16px]">
            Lawyers, accountants, financial advisors, non-profits, mining
            companies and businesses based outside Canada all need something
            different from an office. Tell us who you are and we will show you
            the private office, address and support that fit, on West Pender
            Street near Waterfront Station.
          </p>

          {/* I AM A... Profession Selector Pills */}
          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1d5ec4]">
              I AM A...
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PROFESSION_OPTIONS.map((profession) => {
                const isSelected = currentProfession === profession.id;
                return (
                  <button
                    key={profession.id}
                    type="button"
                    onClick={() => handleSelectProfession(profession.id)}
                    aria-pressed={isSelected}
                    className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#1f62d1] bg-[#1f62d1] text-white shadow-xs'
                        : 'border-slate-300/90 bg-white/80 text-slate-700 hover:border-[#1f62d1] hover:text-[#1f62d1]'
                    }`}
                  >
                    {profession.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/book-a-tour"
              className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5f0]"
            >
              <span>Book a Private Tour</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={onOpenFindOffice}
              className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white/85 px-6 py-3.5 text-[14.5px] font-semibold text-slate-800 shadow-xs transition-colors hover:border-[#1f62d1] hover:text-[#1f62d1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5f0]"
            >
              Find My Office
            </button>
          </div>
        </div>

        {/* Mobile Stacked Image */}
        <div className="relative mt-10 md:hidden">
          <div className="relative overflow-hidden">
            <img
              src={image}
              alt={imageAlt}
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
