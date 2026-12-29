import React from 'react';
import { FiBriefcase, FiCheck, FiGlobe, FiMapPin } from 'react-icons/fi';
import intlPhoto from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

const INTERNATIONAL_FEATURES = [
  'Live receptionist with message forwarding abroad (150 min a month on Premium)',
  'Mail scanning, forwarding, shredding and 90-day storage',
  'BC registered and records office address, subject to registry rules',
  '24/7 access for calls across time zones',
  'Local Vancouver phone number with voicemail-to-email (Virtual Office Visit)',
];

const STARTER_OPTIONS = [
  {
    icon: FiMapPin,
    eyebrow: 'NO TEAM HERE YET',
    title: 'Virtual Office',
    subtitle: 'Non-Resident $89 · Resident $125',
    topBar: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiBriefcase,
    eyebrow: 'FIRST HIRE IN VANCOUVER',
    title: 'Single Flex Studio',
    subtitle: 'Premium · from $675/month',
    topBar: 'from-[#1f62d1] to-[#0b132b]',
  },
];

export default function InternationalOfficeSection() {
  return (
    <section
      id="international"
      aria-labelledby="international-office-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
              <FiGlobe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>NON-RESIDENT &amp; INTERNATIONAL COMPANIES</span>
            </div>
            <h2
              id="international-office-heading"
              className="font-instrument mt-3.5 text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[44px]"
            >
              A real Vancouver office for companies based outside Canada
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#475569] sm:text-base">
              <p>
                Opening in Canada usually starts with paperwork, an address and
                someone local to pick up the phone. A foreign company that
                carries on business in BC registers as an extraprovincial
                company, and must name at least one attorney, a BC resident or
                BC company, unless its head office is in BC.
              </p>
              <p>
                A Vantage office gives your Canadian entity a staffed street
                address, live call answering in your company name with messages
                forwarded abroad, and a desk for your team whenever they fly in.
                Annual reminders for the BC annual report and CRA deadlines help
                you stay on top of filings from another time zone.
              </p>
              <p>
                If your team is not in Vancouver yet, start with a Virtual
                Office and move into a private office when you hire locally.
                Your address and mail stay the same.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#1f62d1]/15 bg-gradient-to-b from-[#f4f8ff] to-[#eef4ff]/60 shadow-sm">
              {/* Top Photo Banner */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={intlPhoto}
                  alt="Downtown Vancouver private office for international companies"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071836]/80 via-[#071836]/25 to-transparent"
                />
                <p className="absolute bottom-4 left-6 text-xs font-bold uppercase tracking-[0.16em] text-[#93c5fd]">
                  WHAT INTERNATIONAL CLIENTS USE MOST
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <ul className="space-y-3.5">
                  {INTERNATIONAL_FEATURES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-snug text-[#0b132b] sm:text-[15px]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1f62d1]/15 text-[#1f62d1]">
                        <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {STARTER_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    return (
                      <div
                        key={option.title}
                        className="relative overflow-hidden rounded-xl border border-[#1f62d1]/20 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <div
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${option.topBar}`}
                        />
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1f62d1]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1f62d1]">
                            {option.eyebrow}
                          </p>
                        </div>
                        <h3 className="mt-2.5 text-[16px] font-bold text-[#0b132b]">
                          {option.title}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium text-[#475569]">
                          {option.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
