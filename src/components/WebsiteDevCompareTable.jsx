import React from 'react';
import { FiCheck } from 'react-icons/fi';

const PACKAGE_COLUMNS = [
  { id: 'landing', label: 'Landing', highlighted: false },
  { id: 'starter', label: 'Starter', highlighted: false },
  { id: 'business', label: 'Business', highlighted: true },
  { id: 'redesign', label: 'Redesign', highlighted: false },
  { id: 'store', label: 'Store', highlighted: false },
  { id: 'webapp', label: 'Web App', highlighted: false },
];

const COMPARISON_ROWS = [
  {
    feature: 'Pages',
    values: ['1', '4–5', 'Up to 10', 'Up to 8', 'Store pages', 'By scope'],
  },
  {
    feature: 'Mobile-friendly design',
    values: [true, true, true, true, true, true],
  },
  {
    feature: 'Enquiry or contact form',
    values: [true, true, true, true, true, true],
  },
  {
    feature: 'Edit content yourself',
    values: ['No', 'No', true, true, true, true],
  },
  {
    feature: 'Backend and database',
    values: ['No', 'No', true, true, true, true],
  },
  {
    feature: 'Admin panel',
    values: [
      'None',
      'None',
      'Content editor',
      'Content editor',
      'Products, orders',
      'Custom',
    ],
  },
  {
    feature: 'Online payments',
    values: ['No', 'No', 'No', 'No', true, 'By scope'],
  },
  {
    feature: 'Customer or staff logins',
    values: ['No', 'No', 'No', 'No', true, true],
  },
];

function renderCellContent(value) {
  if (value === true) {
    return (
      <FiCheck className="h-4 w-4 text-[#1f62d1]" aria-label="Included" />
    );
  }
  if (value === 'No' || value === 'None') {
    return <span className="text-slate-400">{value}</span>;
  }
  return <span>{value}</span>;
}

export default function WebsiteDevCompareTable() {
  return (
    <section
      aria-labelledby="compare-packages-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header matching ComparePlansMatrix */}
        <div className="max-w-2xl">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#1f62d1]">
            COMPARE PACKAGES
          </p>
          <h2
            id="compare-packages-heading"
            className="font-instrument mt-2 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Every package, side by side
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            See exactly what is included as you move up, so you only pay for
            what your website needs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="bg-[#0b1736] text-white">
                <th
                  scope="col"
                  className="w-[22%] px-5 py-4 text-[13px] font-semibold text-slate-200"
                >
                  Compare packages
                </th>
                {PACKAGE_COLUMNS.map((col) => (
                  <th
                    key={col.id}
                    scope="col"
                    className={`w-[13%] px-4 py-4 text-[13px] font-bold ${
                      col.highlighted ? 'bg-[#1f62d1] text-white' : 'text-white'
                    }`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-[13.5px] text-slate-700">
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
                    const isHighlighted = PACKAGE_COLUMNS[colIdx].highlighted;
                    return (
                      <td
                        key={`${row.feature}-${PACKAGE_COLUMNS[colIdx].id}`}
                        className={`px-4 py-3.5 ${
                          isHighlighted ? 'bg-[#eff6ff]/70 font-medium' : ''
                        }`}
                      >
                        {renderCellContent(val)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-center text-[13px] text-slate-500">
          Prices do not include domain, hosting, paid plugins or taxes.
        </p>
      </div>
    </section>
  );
}
