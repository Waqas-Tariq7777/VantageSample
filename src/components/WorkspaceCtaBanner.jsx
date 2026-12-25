import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

/**
 * Clean box-style royal-blue pre-footer CTA banner sitting on a white surface:
 * "Ready for a More Professional Workspace?" with Book a Tour and Contact Us buttons.
 */
export default function WorkspaceCtaBanner() {
  return (
    <section
      aria-labelledby="workspace-cta-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#1d5ec4] px-6 py-12 text-center text-white shadow-[0_20px_50px_rgba(29,94,196,0.22)] sm:px-12 sm:py-14">
          <h2
            id="workspace-cta-heading"
            className="font-instrument text-3xl font-normal tracking-tight text-white sm:text-5xl"
          >
            Ready for a More Professional Workspace?
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-relaxed text-blue-50/95 sm:text-[15.5px]">
            Upgrade from temporary seating to a dedicated professional
            workstation in Downtown Vancouver.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-a-tour"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#1d5ec4] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <span>Book a Tour</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#1d5ec4] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <span>Contact Us</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
