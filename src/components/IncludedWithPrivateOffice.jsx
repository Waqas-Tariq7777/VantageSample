import React from 'react';
import { FiCheck } from 'react-icons/fi';
import amenitiesPhoto from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

const INCLUDED_ITEMS = [
  'Furnished office with ergonomic chairs',
  'High-speed internet and Wi-Fi',
  'Lounge, shared kitchen, coffee and tea',
  'CCTV and building security',
  'Business-hour access, 24/7 on Premium',
  'Flexible monthly terms',
];

export default function IncludedWithPrivateOffice() {
  return (
    <section
      aria-labelledby="included-private-office-heading"
      className="relative overflow-hidden bg-[#1f62d1] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Vertical White Accent Stripe Behind Right Image (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-12 hidden w-24 bg-white lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: White Text & Checklist on Royal Blue */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-blue-100">
              <span className="h-[2px] w-4 bg-white/85" aria-hidden="true" />
              <span>ESSENTIAL PACKAGE AMENITIES</span>
            </div>

            <h2
              id="included-private-office-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl"
            >
              Included with every private office
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-blue-100 sm:text-base">
              The essentials are built into every Essential package.
            </p>

            <h3 className="mt-7 text-[18px] font-bold text-white">
              Services Include
            </h3>

            <ul className="mt-4 space-y-3">
              {INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] font-medium text-white"
                >
                  <FiCheck
                    className="h-4 w-4 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Curved Office Photo */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[110px] shadow-xl sm:rounded-br-[130px]">
              <img
                src={amenitiesPhoto}
                alt="Furnished private office and shared business amenities at Vantage Business Centre"
                className="h-[320px] w-full object-cover sm:h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
