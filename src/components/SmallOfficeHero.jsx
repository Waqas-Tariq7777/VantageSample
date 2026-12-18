import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import smallOfficePhoto from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

/**
 * Full-screen architectural split hero for the Small Office page.
 * Features left-aligned editorial content on a warm off-white background (#f7f5f0)
 * and a right-side office photograph that emerges seamlessly through a soft
 * blurred gradient transition into sharp architectural detail.
 */
export default function SmallOfficeHero({
  eyebrow = 'SMALL & PROFESSIONAL OFFICES',
  headingPrefix = 'Small Office Space for Rent in',
  headingHighlight = 'Downtown Vancouver',
  description = 'Find professional small office space in Downtown Vancouver at Vantage Business Centre. Ideal for entrepreneurs, startups, consultants, and small businesses seeking a private, flexible workspace in a central location.',
  image = smallOfficePhoto,
  imageAlt = 'Modern private small office with natural lighting and glass partitions at Vantage Business Centre in Downtown Vancouver',
}) {
  return (
    <section
      aria-labelledby="small-office-hero-heading"
      className="relative flex min-h-[460px] items-center overflow-hidden bg-[#f7f5f0] lg:min-h-[520px]"
    >
      {/* Right-Side Architectural Image with Soft Blur & Gradient Emergence (Tablet/Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] md:block lg:w-[58%]"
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
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-24 pt-12 sm:px-6 sm:pb-28 md:pt-14 lg:px-8">
        <div className="animate-editorial-up max-w-xl md:max-w-[52%] lg:max-w-[48%]">
          {/* Eyebrow */}
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#1d5ec4] sm:text-[12px]">
            {eyebrow}
          </p>

          {/* Main Heading */}
          <h1
            id="small-office-hero-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]"
          >
            {headingPrefix}{' '}
            <span className="italic text-[#1d5ec4]">{headingHighlight}</span>
          </h1>

          {/* Supporting Description */}
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-600 sm:text-[16px]">
            {description}
          </p>

          {/* Prominent CTA Button */}
          <div className="mt-8">
            <Link
              to="/book-a-tour"
              className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5f0]"
            >
              <span>Book a Private Tour</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Mobile Stacked Image (Clean, No Excessive Blur) */}
        <div className="relative mt-10 md:hidden">
          <div className="relative overflow-hidden">
            <img
              src={image}
              alt={imageAlt}
              className="h-64 w-full object-cover sm:h-80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#f7f5f0] to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
