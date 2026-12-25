import React, { useEffect, useState } from 'react';
import { FiCheck, FiChevronRight, FiX } from 'react-icons/fi';
import WorkspaceInquiryForm from './WorkspaceInquiryForm';

const STUDIO_TIERS = [
  {
    id: 'essential',
    name: 'Vantage Studio Office Essential',
    tierLabel: 'Essential',
    plainTitle: true,
    price: '$750',
    tagline: 'Compact private office for 1–2 professionals',
    description:
      'A compact private studio office in Downtown Vancouver with flexible monthly terms, without a traditional long-term commercial lease.',
    features: [
      'Compact private office for 1–2 professionals',
      'Professional business environment',
      'High-speed internet',
      'Flexible monthly terms',
      'Premium Downtown Vancouver address',
    ],
    useCases:
      'Focused solo/duo work, Client meetings, Professional presence without long-term leasing',
    idealFor: 'Solo professionals, Freelancers, Consultants, 1–2 person startups',
    popular: false,
  },
  {
    id: 'essential-plus',
    name: 'Vantage Studio Office Essential Plus',
    tierLabel: 'Essential Plus',
    plainTitle: true,
    price: '$850',
    tagline: 'Compact private office + meeting and mail facilities',
    description:
      'Everything in Essential, plus meeting facility access and mail and package handling for a complete professional workspace.',
    features: [
      'Everything in Essential',
      'Access to meeting facilities',
      'Mail and package handling',
      'Shared business amenities',
    ],
    useCases:
      'Focused work, Client meetings, Receiving business mail and packages',
    idealFor:
      'Freelancers meeting clients, Consultants, Small agencies of 1–2, Remote professionals',
    popular: false,
  },
  {
    id: 'signature',
    name: 'Vantage Studio Office Signature',
    tierLabel: 'Signature',
    plainTitle: true,
    price: '$950',
    tagline: 'Compact private office + business address presence',
    description:
      'A professional Downtown Vancouver studio office with meeting access, business address presence, and secure private workspace for client-facing work.',
    features: [
      'Everything in Essential Plus',
      'Professional business address for correspondence',
      'Secure office environment',
      'Priority parcel notification',
    ],
    useCases:
      'Client-facing work, Business correspondence, Professional image in Downtown Vancouver',
    idealFor:
      'Established solo professionals, Consultants and professional firms, Client-facing 1–2 person teams',
    popular: true,
  },
  {
    id: 'signature-plus',
    name: 'Vantage Studio Office Signature Plus',
    tierLabel: 'Signature Plus',
    plainTitle: true,
    price: '$1,050',
    tagline: 'Compact private office + business address presence',
    description:
      'Everything in Signature, plus expanded meeting access, networking opportunities, and upgrade options as your business grows.',
    features: [
      'Expanded meeting access',
      'Networking opportunities',
      'Business-friendly atmosphere',
      'Upgrade options',
    ],
    useCases:
      'Growing business operations, Frequent meetings, Networking, Future upgrade to larger office',
    idealFor:
      'Growing freelancers / agencies, 1–2 person companies planning expansion, Professionals needing flexibility',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Vantage Studio Office Premium',
    tierLabel: 'Premium',
    highlightColor: 'text-amber-600',
    price: '$1,150',
    tagline: 'Compact private office + business address presence',
    description:
      'A complete serviced studio office solution with premium meeting access, priority support, and flexible growth options in Downtown Vancouver.',
    features: [
      'Premium meeting access',
      'Priority support',
      'Flexible growth / upgrade options',
    ],
    useCases:
      'Complete professional operations, Premium client meetings, Business growth with priority support',
    idealFor:
      'Established professionals, Client-heavy consultants, Companies wanting complete serviced office',
    popular: false,
  },
  {
    id: 'premium-plus',
    name: 'Vantage Studio Office Premium Plus',
    tierLabel: 'Premium Plus',
    highlightColor: 'text-emerald-600',
    price: '$1,250',
    tagline: 'Compact private office + business address presence',
    description:
      'Everything in Premium, plus maximum meeting access and dedicated assistance for a complete, worry-free studio office experience in Downtown Vancouver.',
    features: [
      'Maximum meeting access',
      'Dedicated assistance / priority onboarding',
      'Complete serviced studio office solution',
    ],
    useCases:
      'Maximum-facility professional work, Frequent premium meetings, Worry-free serviced office experience',
    idealFor:
      'Professionals wanting maximum facilities, Premium client-facing consultants, Businesses wanting everything managed in one monthly plan',
    popular: false,
  },
];

/**
 * Six-tier comparison grid placed directly below SmallOfficePlansPricing
 * on the Small Office Space page.
 */
export default function StudioOfficeTiers({
  eyebrow = 'Studio Office Tiers',
  headingPrefix = 'Six Tailored Plans for',
  headingHighlight = 'Small Private Office Space',
  description = 'Compare all six Vantage Studio Office packages in Downtown Vancouver to find the right balance of private workspace, meeting access, business address support, and priority service.',
  tiers = STUDIO_TIERS,
  baseSolution = 'Vantage Studio Office — $750/month',
}) {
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
      aria-labelledby="studio-office-tiers-heading"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1d5ec4]">
            <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h2
            id="studio-office-tiers-heading"
            className="font-instrument mt-3 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            {headingPrefix}{' '}
            <span className="italic text-[#1d5ec4]">{headingHighlight}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        {/* Compact Modern Tiers Grid (Col 1: Essential, Col 2: Signature, Col 3: Premium on Desktop) */}
        <div
          className={`mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ${
            tiers.length === 6 ? 'lg:grid-flow-col lg:grid-rows-2' : ''
          }`}
        >
          {tiers.map((tier) => (
            <article
              key={tier.id}
              className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                tier.popular
                  ? 'border-[#1f62d1] bg-gradient-to-b from-[#f0f6ff] to-white shadow-[0_14px_32px_rgba(29,94,196,0.12)]'
                  : 'border-slate-200/90 bg-white shadow-xs hover:border-[#1f62d1]/45 hover:shadow-[0_12px_24px_rgba(15,23,42,0.07)]'
              }`}
            >
              <div>
                {/* Header & Price Pill */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[16.5px] font-bold leading-snug text-slate-900">
                      {tier.plainTitle ? (
                        tier.name
                      ) : (
                        <>
                          {tier.name.replace(tier.tierLabel, '')}
                          <span className="bg-gradient-to-r from-[#133a7c] via-[#1f62d1] to-[#60a5fa] bg-clip-text text-transparent">
                            {tier.tierLabel}
                          </span>
                        </>
                      )}
                    </h3>
                    <p className="mt-0.5 text-[12px] font-medium text-[#1d5ec4]">
                      {tier.tagline}
                    </p>
                  </div>
                  {tier.popular && (
                    <span className="shrink-0 rounded-full bg-[#1f62d1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}
                </div>

                {/* Compact Inset Price Bar */}
                <div className="mt-3.5 flex items-baseline justify-between rounded-xl border border-slate-200/70 bg-slate-50/80 px-3.5 py-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Monthly Plan
                  </span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[22px] font-bold leading-none text-[#1f62d1]">
                      {tier.price}
                    </span>
                    <span className="text-[12px] font-medium text-slate-500">
                      /mo
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-3 text-[12.5px] leading-relaxed text-slate-600">
                  {tier.description}
                </p>

                {/* Features */}
                <ul className="mt-3.5 space-y-1.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-[12.5px] text-slate-700"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1f62d1]/12 text-[#1f62d1]">
                        <FiCheck className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Ideal For */}
                <p className="mt-3.5 border-t border-slate-100 pt-3 text-[12px] leading-snug text-slate-600">
                  <span className="font-semibold text-slate-900">
                    Ideal For:
                  </span>{' '}
                  {tier.idealFor}
                </p>
              </div>

              {/* Reserve CTA */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1f62d1] px-4 py-2 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
                >
                  <span>Reserve This Plan</span>
                  <FiChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Reservation Modal Reusing WorkspaceInquiryForm */}
      {selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-tier-modal-title"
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
                  id="studio-tier-modal-title"
                  className="font-instrument text-2xl font-normal text-slate-900 sm:text-[26px]"
                >
                  Reserve{' '}
                  <span className="italic text-[#1d5ec4]">
                    {selectedTier.name}
                  </span>
                </h3>
                <p className="mt-0.5 text-[13px] text-slate-600">
                  {selectedTier.price}/month • {selectedTier.tagline}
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
                initialSolution={selectedTier.solution || baseSolution}
                onSuccessDone={() => setSelectedTier(null)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
