import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import flexOfficeImg from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import studioOfficeImg from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import teamOfficeImg from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

const PRIVATE_OFFICE_PLANS = [
  {
    id: 'vantage-flex-office',
    badge: 'VANTAGE FLEX OFFICE',
    title: 'Vantage Flex Office',
    price: 'Starting at $550/month',
    description:
      'A flexible private office solution designed for professionals who require privacy and a professional business environment without the commitment of traditional office leasing.',
    features: [
      'Flexible private office access',
      'Quiet professional workspace',
      'Shared business amenities',
      'High-speed internet',
      'Downtown Vancouver location',
      'Flexible monthly options',
    ],
    bestFor:
      'Consultants, therapists, entrepreneurs, and remote professionals.',
    image: flexOfficeImg,
    imageAlt: 'Vantage Flex Office workspace in Downtown Vancouver',
  },
  {
    id: 'vantage-studio-office',
    badge: 'VANTAGE STUDIO OFFICE',
    title: 'Vantage Studio Office',
    price: 'Starting at $750/month',
    description:
      'A compact and fully enclosed private office designed for solo professionals and small businesses seeking a permanent professional workspace.',
    features: [
      'Fully enclosed office',
      'Ideal for 1–2 professionals',
      'Secure business environment',
      'Comfortable workspace setup',
      'Access to shared amenities',
      'Flexible office terms',
    ],
    bestFor: 'Accountants, consultants, legal professionals, and startups.',
    image: studioOfficeImg,
    imageAlt: 'Vantage Studio Office enclosed private office in Downtown Vancouver',
  },
  {
    id: 'vantage-team-office',
    badge: 'VANTAGE TEAM OFFICE',
    title: 'Vantage Team Office',
    price: 'Starting at $1,150/month',
    description:
      'A spacious private office solution designed for growing teams and businesses that require flexibility, professionalism, and room to scale.',
    features: [
      'Spacious team office',
      'Professional workspace environment',
      'High-speed internet',
      'Shared meeting facilities',
      'Flexible office solutions',
      'Premium Downtown Vancouver address',
    ],
    bestFor: 'Startups, agencies, consultants, and growing teams.',
    image: teamOfficeImg,
    imageAlt: 'Vantage Team Office workspace in Downtown Vancouver',
  },
];

/**
 * Pricing & Plans section for the Private Office Space page matching the
 * 3-card square architectural layout with a colorful royal-blue center card
 * and centered introductory header.
 */
export default function PrivateOfficePlansPricing() {
  return (
    <section
      aria-labelledby="private-office-plans-heading"
      className="bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Introductory Content */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#1d5ec4]">
            Plans and Pricing · Office Space Options
          </span>

          <h2
            id="private-office-plans-heading"
            className="font-instrument mt-3.5 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Private Office Solutions for{' '}
            <span className="italic text-[#1d5ec4]">Every Business Size</span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Compare flexible private office plans in Downtown Vancouver—from
            solo Flex and Studio offices to dedicated Team suites designed to
            support your business at every stage.
          </p>
        </div>

        {/* Three Square Architectural Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRIVATE_OFFICE_PLANS.map((plan, index) => {
            const isCenterFeatured = index === 1;

            return (
              <article
                key={plan.id}
                className={`group flex flex-col justify-between rounded-none border transition-all duration-300 hover:-translate-y-1 ${
                  isCenterFeatured
                    ? 'border-[#1d5ec4] bg-gradient-to-br from-[#1f62d1] via-[#1b54b2] to-[#133a7c] text-white shadow-[0_20px_45px_rgba(29,94,196,0.28)]'
                    : 'border-slate-200 bg-white text-slate-900 shadow-xs hover:border-[#1d5ec4]/45 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]'
                }`}
              >
                <div>
                  {/* Top Photo & Badge */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={plan.image}
                      alt={plan.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        isCenterFeatured
                          ? 'bg-white text-[#1d5ec4]'
                          : 'bg-slate-900/80 text-white backdrop-blur-xs'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3
                      className={`text-[20px] font-bold leading-snug ${
                        isCenterFeatured ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {plan.title}
                    </h3>

                    <p
                      className={`mt-1.5 text-[16px] font-bold ${
                        isCenterFeatured ? 'text-white' : 'text-[#1d5ec4]'
                      }`}
                    >
                      {plan.price}
                    </p>

                    <p
                      className={`mt-3 text-[13.5px] leading-relaxed ${
                        isCenterFeatured ? 'text-blue-50/90' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>

                    {/* Features */}
                    <div
                      className={`mt-4 border-t pt-4 ${
                        isCenterFeatured
                          ? 'border-white/20'
                          : 'border-slate-100'
                      }`}
                    >
                      <h4
                        className={`text-[13px] font-bold uppercase tracking-wider ${
                          isCenterFeatured ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        Features
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-2 text-[13px] ${
                              isCenterFeatured
                                ? 'text-blue-50'
                                : 'text-slate-700'
                            }`}
                          >
                            <FiCheck
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isCenterFeatured
                                  ? 'text-blue-200'
                                  : 'text-[#1d5ec4]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Best For */}
                    <div
                      className={`mt-4 border-t pt-3.5 text-[12.5px] ${
                        isCenterFeatured
                          ? 'border-white/20 text-blue-50/90'
                          : 'border-slate-100 text-slate-600'
                      }`}
                    >
                      <span
                        className={`font-bold ${
                          isCenterFeatured ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        Best For:
                      </span>{' '}
                      {plan.bestFor}
                    </div>
                  </div>
                </div>

                {/* Book a Tour CTA */}
                <div
                  className={`border-t px-6 py-4 ${
                    isCenterFeatured
                      ? 'border-white/15 bg-white/5'
                      : 'border-slate-100 bg-slate-50/60'
                  }`}
                >
                  <Link
                    to="/book-a-tour"
                    className={`inline-flex items-center gap-2 text-[13.5px] font-semibold transition-colors ${
                      isCenterFeatured
                        ? 'text-white hover:text-blue-100'
                        : 'text-[#1d5ec4] hover:text-[#184fa9]'
                    }`}
                  >
                    <span>Book a Tour</span>
                    <FiArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
