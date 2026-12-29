import React from 'react';

export default function WhyPrivateOffice() {
  return (
    <section
      aria-labelledby="why-private-office-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f62d1]">
              WHY A PRIVATE OFFICE AT VANTAGE
            </p>
            <h2
              id="why-private-office-heading"
              className="mt-3 font-instrument text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[44px]"
            >
              A professional office should fit your profession, not the other
              way round
            </h2>
          </div>

          {/* Right Column */}
          <div className="space-y-5 text-[15px] leading-[1.75] text-[#475569] sm:text-base lg:col-span-7">
            <p>
              A lawyer needs a room where a client can speak freely. An
              accountant needs more hours in March and April. A non-profit needs
              a registered office and a board room it can afford. A company based
              in London, Perth or Houston needs a Vancouver address that is
              real, staffed and answers the phone.
            </p>
            <p>
              Vantage Business Centre gives each of them a furnished, enclosed
              private office in Downtown Vancouver, with high-speed internet,
              meeting rooms, mail handling and reception support. Everything
              runs on flexible monthly terms, so you can start small and move
              to a larger office as you grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
