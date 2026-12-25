import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiChevronRight,
  FiClock,
  FiExternalLink,
  FiMapPin,
  FiNavigation,
} from 'react-icons/fi';

const VANTAGE_MAP_EMBED_URL =
  'https://www.google.com/maps?q=515+West+Pender+Street,+Vancouver,+BC+V6B+6H5&output=embed';

const VANTAGE_MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=515+West+Pender+Street,+Vancouver,+BC+V6B+6H5';

/**
 * Modern two-column Location section with Vantage Business Centre's
 * Downtown Vancouver details on the left and a single live, interactive
 * embedded map on the right.
 */
export default function SmallOfficeLocation({
  headingPrefix = 'Small Offices in the Heart of',
  description = 'Give your business a professional address with flexible small office spaces in Downtown Vancouver. Enjoy convenient access to transit, restaurants, cafés, and key business destinations.',
}) {
  return (
    <section
      aria-labelledby="small-office-location-heading"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Location Details & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#1d5ec4]">
              <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Downtown Vancouver</span>
            </div>

            <h2
              id="small-office-location-heading"
              className="font-instrument mt-4 text-4xl font-normal leading-[1.1] tracking-tight text-slate-900 sm:text-5xl"
            >
              {headingPrefix}{' '}
              <span className="italic text-[#1d5ec4]">Downtown Vancouver</span>
            </h2>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-600">
              {description}
            </p>

            {/* Location Highlights */}
            <div className="mt-7 space-y-3 rounded-2xl border border-slate-200/80 bg-[#f8faff] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#1d5ec4]">
                  <FiMapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-[13px] font-bold text-slate-900">
                    Vantage Business Centre
                  </div>
                  <div className="text-[13px] text-slate-600">
                    254-515 West Pender Street, Vancouver, BC V6B 6H5
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#1d5ec4]">
                  <FiNavigation className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-[13px] font-bold text-slate-900">
                    Steps From Waterfront Station
                  </div>
                  <div className="text-[13px] text-slate-600">
                    2-minute walk to SkyTrain, SeaBus, and West Coast Express
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#1d5ec4]">
                  <FiClock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-[13px] font-bold text-slate-900">
                    Central Business District
                  </div>
                  <div className="text-[13px] text-slate-600">
                    Surrounded by cafés, dining, banks, and professional services
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book-a-tour"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md"
              >
                <span>Book a Tour</span>
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={VANTAGE_MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-[14px] font-semibold text-slate-700 transition-colors hover:border-[#1f62d1]/40 hover:text-[#1d5ec4]"
              >
                <span>Get Directions</span>
                <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Single Live Interactive Map */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className="overflow-hidden rounded-xl bg-slate-100">
                <iframe
                  title="Vantage Business Centre — 515 West Pender Street, Downtown Vancouver"
                  src={VANTAGE_MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[340px] w-full border-0 sm:h-[430px]"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
