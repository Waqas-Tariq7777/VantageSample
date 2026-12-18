import React from 'react';
import { FiCheck } from 'react-icons/fi';
import independentOfficeImg from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

const WHY_SMALL_OFFICE_POINTS = [
  'Professional private office environment',
  'Flexible monthly office solutions',
  'Cost-efficient office alternative',
  'Ideal for focused work',
  'Premium Downtown Vancouver location',
  'Access to shared amenities',
  'Professional business image',
  'Scalable workspace options',
];

/**
 * "Why Small Offices" section matching the reference layout:
 * Left curved-bottom-right workspace photograph and right-side
 * eyebrow, Instrument Serif heading, intro copy, and 8 blue-checkmark points.
 */
export default function WhySmallOffices({
  eyebrow = 'Why Small Offices',
  heading = 'Flexible Workspace Designed for Independent Professionals',
  description = 'Our small office spaces provide businesses with the professionalism and privacy of a traditional office while maintaining the flexibility and affordability modern businesses require.',
  points = WHY_SMALL_OFFICE_POINTS,
  image = independentOfficeImg,
  imageAlt = 'Quiet private small office desk setup for independent professionals at Vantage Business Centre',
}) {
  return (
    <section
      aria-labelledby="why-small-offices-heading"
      className="bg-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Curved Bottom-Right Office Photo */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[110px] shadow-sm sm:rounded-br-[125px]">
              <img
                src={image}
                alt={imageAlt}
                className="h-[300px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Copy & 8 Checkmark Points */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-700">
              <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            <h2
              id="why-small-offices-heading"
              className="font-instrument mt-3 text-3xl font-normal leading-[1.12] tracking-tight text-slate-900 sm:text-[42px]"
            >
              {heading}
            </h2>

            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15px]">
              {description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-[13.5px] text-slate-700 sm:text-[14px]"
                >
                  <FiCheck
                    className="h-4 w-4 shrink-0 text-[#1f62d1]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
