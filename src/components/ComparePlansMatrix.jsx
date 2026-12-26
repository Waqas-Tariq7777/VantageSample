import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const PLAN_COLUMNS = [
  { id: 'business-address', label: 'Business Address', highlighted: false },
  { id: 'flex-desk', label: 'Flex Desk', highlighted: false },
  { id: 'resident-desk', label: 'Resident Desk', highlighted: true },
  { id: 'flex-office', label: 'Flex Office', highlighted: false },
  { id: 'studio-office', label: 'Studio Office', highlighted: false },
  { id: 'team-office', label: 'Team Office', highlighted: false },
];

const COMPARISON_ROWS = [
  {
    feature: 'Starting price / month',
    isPrice: true,
    values: ['$89', '$289', '$375', '$550', '$750', '$750'],
  },
  {
    feature: 'Best for',
    values: [
      'Remote businesses',
      '1–3 days a week',
      '4–5 days a week',
      'Private calls & focus',
      '1–2 people',
      'Growing teams',
    ],
  },
  {
    feature: 'Workspace',
    values: [
      '—',
      'Any open seat',
      'Reserved desk',
      'Private office access',
      'Enclosed office',
      'Team office',
    ],
  },
  {
    feature: 'People',
    values: ['—', '1', '1', '1', '1–2', '2–4'],
  },
  {
    feature: 'Downtown business address',
    values: [true, true, true, true, true, true],
  },
  {
    feature: 'Mail & package handling',
    values: [true, true, true, true, true, true],
  },
  {
    feature: 'High-speed internet',
    values: [false, true, true, true, true, true],
  },
  {
    feature: 'Kitchen & lounges',
    values: [false, true, true, true, true, true],
  },
  {
    feature: 'Meeting room access',
    values: [
      'Pay per use ($35/hr)',
      'Bookable ($35/hr)',
      'Included / bookable',
      'Included / bookable',
      'Included / bookable',
      'Included / bookable',
    ],
  },
  {
    feature: 'Lockable storage',
    values: [false, false, true, false, true, true],
  },
  {
    feature: 'Company registration support',
    values: [true, 'Available', 'Available', 'Available', 'Available', 'Available'],
  },
  {
    feature: 'Term',
    values: ['Monthly', 'Monthly', 'Monthly', 'Monthly', 'Monthly', 'Monthly'],
  },
];

const PLAN_CTAS = [
  { label: 'Get address', to: '/business-services/virtual-office' },
  { label: 'Book a tour', to: '/book-a-tour' },
  { label: 'Book a tour', to: '/book-a-tour' },
  { label: 'Book a tour', to: '/book-a-tour' },
  { label: 'Book a tour', to: '/book-a-tour' },
  { label: 'Get a quote', to: '/contact' },
];

function renderCellContent(value, isPrice) {
  if (value === true) {
    return (
      <FiCheck
        className="h-4 w-4 text-[#1f62d1]"
        aria-label="Included"
      />
    );
  }
  if (value === false || value === '—') {
    return <span className="text-slate-400">—</span>;
  }
  if (isPrice) {
    return <span className="text-[15px] font-bold text-slate-900">{value}</span>;
  }
  return <span>{value}</span>;
}

/**
 * Side-by-side "Compare Plans" matrix matching the reference design,
 * with Business Address at $89 and Team Office at $750.
 */
export default function ComparePlansMatrix() {
  return (
    <section
      id="compare-plans"
      aria-labelledby="compare-plans-heading"
      className="scroll-mt-24 bg-[#f8faff] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#1f62d1]">
            COMPARE PLANS
          </p>
          <h2
            id="compare-plans-heading"
            className="font-instrument mt-2 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Every plan, side by side
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            See exactly what changes as you move up, so you only pay for what
            you use.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="bg-[#0b1736] text-white">
                <th
                  scope="col"
                  className="w-[20%] px-5 py-4 text-[13px] font-semibold text-slate-200"
                >
                  Feature
                </th>
                {PLAN_COLUMNS.map((col) => (
                  <th
                    key={col.id}
                    scope="col"
                    className={`w-[13.3%] px-4 py-4 text-[13px] font-bold ${
                      col.highlighted ? 'bg-[#1f62d1] text-white' : 'text-white'
                    }`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-[13px] text-slate-700">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-semibold text-slate-900"
                  >
                    {row.feature}
                  </th>
                  {row.values.map((val, colIdx) => {
                    const isHighlighted = PLAN_COLUMNS[colIdx].highlighted;
                    return (
                      <td
                        key={`${row.feature}-${PLAN_COLUMNS[colIdx].id}`}
                        className={`px-4 py-3.5 ${
                          isHighlighted ? 'bg-[#eff6ff]/70' : ''
                        }`}
                      >
                        {renderCellContent(val, row.isPrice)}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Bottom Action Links Row */}
              <tr className="border-t border-slate-200 bg-white">
                <th scope="row" className="px-5 py-4" aria-label="Plan actions" />
                {PLAN_CTAS.map((cta, colIdx) => {
                  const isHighlighted = PLAN_COLUMNS[colIdx].highlighted;
                  return (
                    <td
                      key={`cta-${PLAN_COLUMNS[colIdx].id}`}
                      className={`px-4 py-4 ${
                        isHighlighted ? 'bg-[#eff6ff]/70' : ''
                      }`}
                    >
                      <Link
                        to={cta.to}
                        className="text-[13px] font-semibold text-[#1f62d1] underline underline-offset-4 transition-colors hover:text-[#184fa9]"
                      >
                        {cta.label}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
