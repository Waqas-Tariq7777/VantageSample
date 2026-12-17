import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { FEATURED_WORKSPACES } from '../data/workspaces';

/**
 * "Featured Workspaces" section featuring centered intro copy,
 * ice-blue curved-corner workspace cards matching the reference design,
 * and a "View More Workspaces" toggle revealing all six options.
 */
export default function FeaturedWorkspaces() {
  const [showAll, setShowAll] = useState(false);

  const visibleWorkspaces = showAll
    ? FEATURED_WORKSPACES
    : FEATURED_WORKSPACES.slice(0, 3);

  return (
    <section
      aria-labelledby="featured-workspaces-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1d5ec4]">
            Our Workspaces
          </span>
          <h2
            id="featured-workspaces-heading"
            className="font-instrument mt-3.5 text-4xl font-normal tracking-tight text-slate-900 sm:text-5xl"
          >
            Choose Your Workspace in{' '}
            <span className="italic text-[#1d5ec4]">Downtown Vancouver</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Find the right workspace for your business at Vantage Business
            Centre. From flexible coworking desks and private offices to team
            workspaces and virtual office solutions, explore professional
            options designed to support the way you work.
          </p>
        </div>

        {/* Workspace Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleWorkspaces.map((workspace) => {
            const WorkspaceIcon = workspace.icon;
            return (
              <article
                key={workspace.id}
                className="flex flex-col justify-between rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[84px] bg-[#eaf3ff] p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
              >
                <div>
                  {/* Top Icon */}
                  <div className="text-[#1f62d1]">
                    <WorkspaceIcon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-[20px] font-bold leading-snug text-slate-900">
                    {workspace.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-700">
                    {workspace.description}
                  </p>

                  {/* Audience & Price */}
                  <div className="mt-4 space-y-1.5 border-t border-[#1f62d1]/15 pt-4 text-[13px]">
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Ideal for:
                      </span>{' '}
                      {workspace.idealFor}
                    </p>
                    <p className="font-semibold text-[#1d5ec4]">
                      {workspace.price}
                    </p>
                  </div>

                  {/* 3 Key Benefits */}
                  <ul className="mt-4 space-y-2">
                    {workspace.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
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

                {/* Solid Royal Blue CTA Button */}
                <div className="mt-7">
                  <Link
                    to={workspace.to}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
                  >
                    <span>{workspace.cta}</span>
                    <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* View More Workspaces Toggle */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-md border border-[#1f62d1] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#1f62d1] transition-colors hover:bg-[#1f62d1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1] focus-visible:ring-offset-2"
          >
            <span>
              {showAll ? 'Show Fewer Workspaces' : 'View More Workspaces'}
            </span>
            <FiChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                showAll ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
