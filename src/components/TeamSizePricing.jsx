import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

const CAPACITY_ROWS = [
  {
    id: 'up-to-1',
    capacity: 'Up to 1 person',
    popularChoice: 'Resident Desk in Downtown Vancouver',
    smartChoice: 'Flex Desk in Downtown Vancouver',
  },
  {
    id: 'up-to-2',
    capacity: 'Up to 2 persons',
    popularChoice: 'Small Private Office Space Vancouver',
    smartChoice: 'Flex Office Space in Downtown Vancouver',
  },
  {
    id: 'up-to-4',
    capacity: 'Up to 4 persons',
    popularChoice: 'Team Office Space in Downtown Vancouver',
    smartChoice: 'Flex Office Space in Downtown Vancouver',
  },
];

/**
 * Clean, transparent comparison table for workspace options by team capacity,
 * featuring Popular Choice / Smart Choice columns, subtle header/column dividers,
 * and a Contact Our Team CTA for larger teams below the table.
 */
export default function TeamSizePricing() {
  return (
    <section
      aria-labelledby="team-size-pricing-heading"
      className="bg-[#f8faff] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1d5ec4]">
            <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Flexible Office Options</span>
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
            workspace options tailored to your capacity requirements.
          </p>
        </div>

        {/* Transparent, Minimal Comparison Table */}
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse bg-transparent text-left">
            <thead>
              <tr className="border-b border-slate-300/80">
                <th
                  scope="col"
                  className="w-[24%] border-r border-slate-300/80 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#1d5ec4] sm:px-8"
                >
                  Capacity
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:px-8"
                >
                  Popular Choice
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:px-8"
                >
                  Smart Choice
                </th>
              </tr>
            </thead>

            <tbody>
              {CAPACITY_ROWS.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors duration-150 hover:bg-[#eaf3ff]/50"
                >
                  <th
                    scope="row"
                    className="border-r border-slate-300/80 px-6 py-5 text-[15.5px] font-bold tracking-tight text-slate-900 sm:px-8 sm:py-6"
                  >
                    {row.capacity}
                  </th>
                  <td className="px-6 py-5 text-[15px] font-semibold text-slate-900 sm:px-8 sm:py-6">
                    {row.popularChoice}
                  </td>
                  <td className="px-6 py-5 text-[14.5px] font-normal text-slate-600 sm:px-8 sm:py-6">
                    {row.smartChoice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Larger Team Note & Contact Our Team CTA */}
        <div className="mt-10 text-center">
          <p className="text-[14.5px] font-medium text-slate-600">
            Looking for upto 6 or more than 6 persons? Get in touch with our
            team to explore additional solutions.
          </p>
          <div className="mt-5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-6 py-3 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184fa9] hover:shadow-md"
            >
              <span>Contact Our Team</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
