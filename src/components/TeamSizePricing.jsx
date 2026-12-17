import React, { useEffect, useState } from 'react';
import { FiCheck, FiChevronRight, FiUsers, FiX } from 'react-icons/fi';
import WorkspaceInquiryForm from './WorkspaceInquiryForm';

const TEAM_SIZE_TIERS = [
  {
    id: 'individual-office',
    name: 'Individual Office',
    capacity: 'Office space for 1 person',
    recommendedWorkspace: 'Vantage Flex Office',
    price: '$550',
    priceSuffix: '/month',
    priceLabel: 'Starting at',
    solution: 'Vantage Flex Office — $550/month',
    popular: false,
    benefits: [
      'Private office environment',
      'Flexible monthly options',
      'High-speed internet & amenities',
    ],
  },
  {
    id: 'small-team',
    name: 'Small Team',
    capacity: 'Office space for up to 2 people',
    recommendedWorkspace: 'Vantage Studio Office',
    price: '$750',
    priceSuffix: '/month',
    priceLabel: 'Starting at',
    solution: 'Vantage Studio Office — $750/month',
    popular: true,
    benefits: [
      'Fully enclosed private office',
      'Ideal for 1–2 professionals',
      'Shared meeting & lounge access',
    ],
  },
  {
    id: 'growing-team',
    name: 'Growing Team',
    capacity: 'Office space for up to 4 people',
    recommendedWorkspace: 'Vantage Team Office',
    price: '$1,150',
    priceSuffix: '/month',
    priceLabel: 'Starting at',
    solution: 'Vantage Team Office — $1,150/month',
    popular: false,
    benefits: [
      'Dedicated team office space',
      'High-speed internet access',
      'Access to meeting facilities',
    ],
  },
  {
    id: 'larger-team',
    name: 'Larger Team',
    capacity: 'Office space for 6 or more people',
    recommendedWorkspace: 'Custom Team Office Suite',
    price: 'Contact for Pricing',
    priceSuffix: '',
    priceLabel: 'Tailored setup',
    solution: 'Vantage Team Office — $1,150/month',
    popular: false,
    benefits: [
      'Multi-desk team office layout',
      'Dedicated private environment',
      'Downtown Vancouver location',
    ],
  },
];

/**
 * "Office Pricing by Team Size" section placed below Small Office Amenities.
 * Displays 4 responsive team-size pricing cards in a single row on desktop and
 * reuses WorkspaceInquiryForm in a modal when Reserve Office is clicked.
 */
export default function TeamSizePricing() {
  const [selectedTier, setSelectedTier] = useState(null);

  useEffect(() => {
    if (!selectedTier) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedTier(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedTier]);

  return (
    <section
      aria-labelledby="team-size-pricing-heading"
      className="bg-[#f8faff] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1d5ec4]">
            <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Flexible Office Pricing</span>
          </div>

          <h2
            id="team-size-pricing-heading"
            className="font-instrument mt-3 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Find the Right Office for{' '}
            <span className="italic text-[#1d5ec4]">Your Team</span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Whether you work independently or manage a growing team, explore
            office spaces and pricing that match your workspace requirements.
          </p>
        </div>

        {/* Four Pricing Cards in One Row on Desktop */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_SIZE_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 ${
                tier.popular
                  ? 'border-[#1f62d1] bg-[#eaf3ff] shadow-[0_14px_34px_rgba(29,94,196,0.12)]'
                  : 'border-slate-200/90 bg-white shadow-xs hover:border-[#1f62d1]/40 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      tier.popular
                        ? 'bg-white text-[#1d5ec4]'
                        : 'bg-[#eaf3ff] text-[#1d5ec4]'
                    }`}
                  >
                    <FiUsers className="h-3 w-3" aria-hidden="true" />
                    <span>{tier.recommendedWorkspace}</span>
                  </span>

                  {tier.popular && (
                    <span className="rounded-full bg-[#1f62d1] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-[20px] font-bold text-slate-900">
                  {tier.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-slate-600">
                  {tier.capacity}
                </p>

                {/* Monthly Price */}
                <div className="mt-5 border-y border-slate-900/10 py-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {tier.priceLabel}
                  </span>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span
                      className={`font-bold text-slate-900 ${
                        tier.priceSuffix
                          ? 'text-[28px] text-[#1d5ec4]'
                          : 'text-[20px] text-[#1d5ec4]'
                      }`}
                    >
                      {tier.price}
                    </span>
                    {tier.priceSuffix && (
                      <span className="text-[13px] font-medium text-slate-600">
                        {tier.priceSuffix}
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Benefits */}
                <ul className="mt-5 space-y-2.5">
                  {tier.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-[13px] text-slate-700"
                    >
                      <FiCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1f62d1]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reserve Office CTA */}
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
                >
                  <span>Reserve Office</span>
                  <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Shared Reservation Modal Reusing WorkspaceInquiryForm */}
      {selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-reserve-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          <div
            aria-hidden="true"
            onClick={() => setSelectedTier(null)}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <div className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(15,23,42,0.35)]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-7">
              <div>
                <h3
                  id="team-reserve-modal-title"
                  className="font-instrument text-2xl font-normal text-slate-900 sm:text-[28px]"
                >
                  Reserve{' '}
                  <span className="italic text-[#1d5ec4]">
                    {selectedTier.name}
                  </span>
                </h3>
                <p className="mt-0.5 text-[13px] text-slate-600">
                  {selectedTier.capacity} • {selectedTier.recommendedWorkspace}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTier(null)}
                aria-label="Close reservation dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-7">
              <WorkspaceInquiryForm
                key={selectedTier.id}
                initialWorkspaceType="Private Office"
                initialSolution={selectedTier.solution}
                onSuccessDone={() => setSelectedTier(null)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
