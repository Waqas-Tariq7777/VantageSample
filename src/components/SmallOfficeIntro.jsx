import React from 'react';
import smallOfficeRoomImg from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

/**
 * Editorial intro section placed directly below the Small Office Hero,
 * matching the reference layout: left curved-bottom-right office photo
 * and right-side eyebrow, Instrument Serif heading, and two-paragraph copy.
 */
export default function SmallOfficeIntro({
  eyebrow = 'Flexible Small Office Solutions',
  heading = 'Professional Office Space Without the Complexity of Traditional Leasing',
  paragraphs = [
    'Traditional office leasing can be expensive and restrictive for smaller businesses. Our small office solutions provide businesses with a professional and fully functional workspace while maintaining the flexibility modern professionals need.',
    'Whether you are launching a startup, working independently, or growing a small business, our compact office spaces are designed around productivity, convenience, and professionalism.',
  ],
  image = smallOfficeRoomImg,
  imageAlt = 'Compact private small office with desk and natural window lighting at Vantage Business Centre',
}) {
  return (
    <section
      aria-labelledby="small-office-intro-heading"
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
                className="h-[290px] w-full object-cover sm:h-[360px]"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading & Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-700">
              <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            <h2
              id="small-office-intro-heading"
              className="font-instrument mt-3 text-3xl font-normal leading-[1.12] tracking-tight text-slate-900 sm:text-[42px]"
            >
              {heading}
            </h2>

            <div className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15px]">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
