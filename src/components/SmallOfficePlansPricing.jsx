import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiChevronRight } from 'react-icons/fi';
import officePreviewImg from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const SMALL_OFFICE_FEATURES = [
  'Fully enclosed private office',
  'Ideal for 1–2 professionals',
  'Secure office environment',
  'High-speed internet',
  'Shared business amenities',
  'Flexible office terms',
  'Downtown Vancouver location',
  'Professional business atmosphere',
];

/**
 * Plans and Pricing section for the Small Office page matching the reference design:
 * Topline "Plans and Pricing", second line "Vantage Small Office Space", H2 heading,
 * ice-blue curved-corner pricing card on the left, and curved office photo on the right.
 */
export default function SmallOfficePlansPricing({
  subtitle = 'Vantage Small Office Space',
  heading = 'Compact Private Offices for Professionals & Small Businesses',
  price = '$750',
  description = 'Find a compact and fully enclosed office in Downtown Vancouver, designed for solo professionals and small businesses. Enjoy a private working environment with access to shared business amenities and flexible office terms.',
  features = SMALL_OFFICE_FEATURES,
  idealFor = 'Solo professionals, Accountants and consultants, Entrepreneurs, Small business owners, Legal professionals.',
  image = officePreviewImg,
  imageAlt = 'Vantage Small Office Space workspace interior in Downtown Vancouver',
}) {
  return (
    <section
      aria-labelledby="small-office-pricing-heading"
      className="bg-[#f8faff] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-700">
            <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Plans and Pricing</span>
          </div>

          <p className="mt-2 text-[14px] font-semibold tracking-wide text-[#1d5ec4]">
            {subtitle}
          </p>

          <h2
            id="small-office-pricing-heading"
            className="font-instrument mt-2 text-3xl font-normal leading-[1.12] tracking-tight text-slate-900 sm:text-[42px]"
          >
            {heading}
          </h2>
        </div>

        {/* Two-Column Content: Ice-Blue Card + Right Curved Photo */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Ice-Blue Curved Pricing Card */}
          <div className="lg:col-span-6">
            <article className="rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[110px] bg-[#eaf3ff] p-8 sm:p-10">
              <div className="text-[22px] font-bold text-slate-900 sm:text-[24px]">
                Starting at <span className="text-[#1f62d1]">{price}</span>/month
              </div>

              <p className="mt-3 text-[13.5px] leading-relaxed text-slate-700">
                {description}
              </p>

              {/* Features List */}
              <h3 className="mt-6 text-[18px] font-bold text-slate-900">
                Features
              </h3>
              <ul className="mt-3 space-y-2">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
                  >
                    <FiCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1f62d1]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Ideal For */}
              <h3 className="mt-6 text-[18px] font-bold text-slate-900">
                Ideal For
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700">
                {idealFor}
              </p>

              {/* Book a Tour CTA */}
              <div className="mt-7">
                <Link
                  to="/book-a-tour"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
                >
                  <span>Book a Tour</span>
                  <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Right Column: Curved Office Photograph */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[96px] shadow-sm">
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
