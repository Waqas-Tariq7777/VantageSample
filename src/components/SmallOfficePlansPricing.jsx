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
  heading = 'Compact Small Offices for Professionals & Growing Businesses',
  introDescription = 'Discover thoughtfully designed office spaces that bring comfort, privacy, and productivity together. From compact workspaces to flexible office solutions, find an environment that adapts to the way you work and grow.',
  cardTitle = 'Vantage Studio Office',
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
        <div className="mx-auto max-w-5xl text-center">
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

          {introDescription && (
            <p className="mx-auto mt-4 max-w-4xl text-[15px] leading-relaxed text-slate-600">
              {introDescription}
            </p>
          )}
        </div>

        {/* Two-Column Content: Ice-Blue Card + Right Curved Photo */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Ice-Blue Curved Pricing Card */}
          <div className="lg:col-span-6">
            <article className="rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[110px] border border-[#1f62d1]/15 bg-gradient-to-br from-[#f2f7ff] via-[#eaf3ff] to-[#dfecff] p-7 shadow-[0_18px_45px_rgba(29,94,196,0.10)] sm:p-9">
              {/* Card Title + Inset Price Bar */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white bg-white/85 p-4 shadow-xs backdrop-blur-xs sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-[21px] font-bold tracking-tight text-slate-900 sm:text-[23px]">
                    {cardTitle}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-medium text-slate-500">
                    Downtown Vancouver · Move-In Ready
                  </p>
                </div>

                <div className="sm:text-right">
                  <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                    Starting at
                  </span>
                  <div className="flex items-baseline gap-0.5 sm:justify-end">
                    <span className="text-[30px] font-bold leading-none text-[#1f62d1]">
                      {price}
                    </span>
                    <span className="text-[13px] font-semibold text-slate-500">
                      /month
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-[13.5px] leading-relaxed text-slate-700">
                {description}
              </p>

              {/* 2-Column Structured Features Grid */}
              <div className="mt-6">
                <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Included Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 rounded-lg border border-white bg-white/75 px-3 py-2 text-[12.5px] font-medium text-slate-800 shadow-2xs"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1f62d1]/12 text-[#1f62d1]">
                        <FiCheck className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal For Pills */}
              <div className="mt-6">
                <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Ideal For
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {idealFor
                    .replace(/\.$/, '')
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((audience) => (
                      <span
                        key={audience}
                        className="rounded-full border border-[#1f62d1]/15 bg-white/85 px-3 py-1 text-[12px] font-medium text-slate-700"
                      >
                        {audience}
                      </span>
                    ))}
                </div>
              </div>

              {/* Book a Tour CTA */}
              <div className="mt-7 pt-1">
                <Link
                  to="/book-a-tour"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-6 py-3 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md"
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
