import React from 'react';

const COMPARISON_ROWS = [
  {
    aspect: 'Commitment',
    traditional: 'Usually several years',
    vantage: 'Month to month',
  },
  {
    aspect: 'Upfront cost',
    traditional: 'Deposit, legal fees, fit-out',
    vantage: 'No legal or fit-out fees',
  },
  {
    aspect: 'Furniture',
    traditional: 'You buy it',
    vantage: 'Ready on day one',
  },
  {
    aspect: 'Internet & utilities',
    traditional: 'Separate bills',
    vantage: 'Included',
  },
  {
    aspect: 'Meeting rooms & kitchen',
    traditional: 'Only if you build them',
    vantage: 'Shared and ready',
  },
  {
    aspect: 'Growing or shrinking',
    traditional: 'Sublet or renegotiate',
    vantage: 'Change plans as you go',
  },
];

export default function WhyFlexiblePricing() {
  return (
    <section className="bg-[#f4f7fc] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f62d1]">
              WHY FLEXIBLE PRICING
            </p>
            <h2 className="mt-3 font-instrument text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[46px]">
              What a traditional lease asks for, and what we ask for
            </h2>
            <p className="mt-5 max-w-[420px] text-[15px] leading-relaxed text-[#475569] sm:text-base">
              With Vantage, one monthly price covers what a lease leaves you to
              sort out yourself.
            </p>
            <div className="mt-8">
              <a
                href="#plans"
                className="inline-flex items-center justify-center rounded-lg bg-[#1f62d1] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#184fa9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f62d1]"
              >
                See All Plans
              </a>
            </div>
          </div>

          {/* Right Column - Comparison Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th
                        scope="col"
                        className="w-[34%] px-6 py-4 text-sm font-semibold text-[#64748b]"
                      >
                        What you deal with
                      </th>
                      <th
                        scope="col"
                        className="w-[34%] px-6 py-4 text-sm font-semibold text-[#64748b]"
                      >
                        Traditional office lease
                      </th>
                      <th
                        scope="col"
                        className="w-[32%] bg-[#1f62d1] px-6 py-4 text-sm font-semibold text-white"
                      >
                        Vantage
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.aspect}
                        className="transition-colors duration-150 hover:bg-slate-50/60"
                      >
                        <td className="px-6 py-4 text-[14px] font-semibold text-[#0b132b]">
                          {row.aspect}
                        </td>
                        <td className="px-6 py-4 text-[14px] text-[#334155]">
                          {row.traditional}
                        </td>
                        <td className="bg-[#f4f8ff] px-6 py-4 text-[14px] font-semibold text-[#0b132b]">
                          {row.vantage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
