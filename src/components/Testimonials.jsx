import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { FiStar, FiUser } from 'react-icons/fi';

const TESTIMONIALS = [
  {
    role: 'Business Consultant',
    quote:
      '“Professional atmosphere, excellent location, and flexible office solutions that perfectly fit our growing business.”',
    name: 'John William',
    company: 'Manager at Furniti',
    featured: false,
  },
  {
    role: 'Startup Founder',
    quote:
      '“The ideal balance between affordability, flexibility, and professionalism in Downtown Vancouver.”',
    name: 'John William',
    company: 'Manager at Furniti',
    featured: true,
  },
  {
    role: 'Creative Agency Owner',
    quote:
      '“Vantage Business Centre gave our team the professional presence and flexibility we were looking for.”',
    name: 'John William',
    company: 'Manager at Furniti',
    featured: false,
  },
];

/**
 * "What Our Members Say" testimonials section matching the reference layout:
 * Centered header, 3 ice-blue curved-bottom cards with an elevated center card,
 * royal-blue quote icons, star ratings, and overlapping circular avatars.
 */
export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#f8faff] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-600">
            <span className="h-[2px] w-3.5 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Client Experiences</span>
          </div>

          <h2
            id="testimonials-heading"
            className="font-instrument mt-3 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            What Our <span className="italic text-[#1d5ec4]">Members Say</span>
          </h2>

          <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600">
            Professionals and businesses across Vancouver choose Vantage
            Business Centre for flexible workspace solutions, premium amenities,
            and a productive professional environment.
          </p>
        </div>

        {/* Three Testimonial Cards */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-3 md:gap-7">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.role}
              className={`flex flex-col items-center ${
                item.featured ? 'md:-mt-6' : ''
              }`}
            >
              {/* Ice-Blue Curved Card */}
              <article
                className={`w-full rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[96px] bg-gradient-to-b from-[#f4f8ff] to-[#e4effe] px-7 text-center shadow-xs transition-transform duration-200 hover:-translate-y-1 ${
                  item.featured ? 'pb-16 pt-12' : 'pb-14 pt-10'
                }`}
              >
                <div className="flex justify-center text-[#1f62d1]">
                  <FaQuoteLeft className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-[19px] font-bold leading-snug text-slate-900">
                  {item.role}
                </h3>

                {/* 5-Star Rating */}
                <div
                  className="mt-2.5 flex items-center justify-center gap-1 text-[#1f62d1]"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <FiStar
                      key={starIndex}
                      className="h-3.5 w-3.5 fill-[#1f62d1]/15"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p
                  className={`mt-4 leading-relaxed text-slate-600 ${
                    item.featured ? 'text-[15px]' : 'text-[13.5px]'
                  }`}
                >
                  {item.quote}
                </p>
              </article>

              {/* Overlapping Circular Avatar */}
              <div className="relative z-10 -mt-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#dbeafe] text-[#1d5ec4] shadow-md">
                <FiUser className="h-7 w-7" aria-hidden="true" />
              </div>

              {/* Member Name & Role */}
              <div className="mt-3 text-center">
                <div className="text-[16px] font-bold text-slate-900">
                  {item.name}
                </div>
                <div className="text-[12.5px] text-slate-500">
                  {item.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
