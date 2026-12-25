import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const MORE_WORKSPACES = [
  {
    name: 'Flex Desk',
    description:
      'A flexible workspace designed for professionals who value freedom and convenience.',
    to: '/coworking/flex-desk',
  },
  {
    name: 'Resident Desk',
    description:
      'Your own dedicated workspace in a professional and productive environment.',
    to: '/coworking/resident-desk',
  },
  {
    name: 'Virtual Office',
    description:
      'Establish a professional business presence without needing a physical office.',
    to: '/business-services/virtual-office',
  },
  {
    name: 'Team Office',
    description:
      'A comfortable and private workspace designed for teams to collaborate and grow.',
    to: '/office-spaces/team-offices',
  },
];

/**
 * "Explore More Workspace Options" section placed directly below the
 * "Find the Right Office" table, presenting 4 clean, uncluttered cards.
 */
export default function ExploreMoreWorkspaces({
  items = MORE_WORKSPACES,
}) {
  return (
    <section
      aria-labelledby="explore-more-workspaces-heading"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="explore-more-workspaces-heading"
            className="font-instrument text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Explore More{' '}
            <span className="italic text-[#1d5ec4]">Workspace Options</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.name}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#f8faff] to-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1f62d1]/45 hover:shadow-[0_16px_36px_rgba(29,94,196,0.10)]"
            >
              {/* Subtle Top Accent Line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1d5ec4]/70 via-[#3b82f6]/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div>
                <h3 className="text-[19px] font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#1d5ec4]">
                  {item.name}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-7">
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1f62d1]/30 bg-white px-4 py-2 text-[13.5px] font-semibold text-[#1d5ec4] transition-all duration-200 group-hover:border-[#1f62d1] group-hover:bg-[#1f62d1] group-hover:text-white"
                >
                  <span>Explore</span>
                  <FiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
