import React from 'react';
import {
  FiBriefcase,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiShield,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import npoPhoto from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';

const BENEFIT_CARDS = [
  {
    icon: FiUsers,
    title: 'Board meetings and AGMs',
    description:
      'Meeting room hours come with every private office, from 2 to 8 hours a month depending on your plan, for board meetings, committee calls and volunteer training.',
  },
  {
    icon: FiMapPin,
    title: 'An address funders recognise',
    description:
      'A premium Downtown Vancouver street address, not a PO box, for grant applications, donation receipts and partner correspondence.',
  },
  {
    icon: FiMail,
    title: 'Donations and mail, handled',
    description:
      'We receive mail and parcels for you, send email alerts, and scan or forward mail on plans that include it.',
  },
  {
    icon: FiShield,
    title: 'A budget that stays put',
    description:
      'Furniture, internet, kitchen, coffee and tea, and building security in one monthly price, on flexible terms that follow your funding cycle.',
  },
];

const PLAN_HIGHLIGHTS = [
  {
    icon: FiBriefcase,
    eyebrow: 'SMALL SOCIETY · 1–2 STAFF',
    title: 'Team Dedicated Office · Essential',
    description:
      'Enclosed office for up to 2 people, 4 meeting room hours a month, from $750/month.',
    accent: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiTrendingUp,
    eyebrow: 'GROWING PROGRAM · 3–4 STAFF',
    title: 'Team Dedicated Office · Signature or Premium',
    description:
      'Up to 3 or 4 people, 6 to 8 meeting room hours, reception support and guest greeting.',
    accent: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiGlobe,
    eyebrow: 'VOLUNTEER-RUN · NO DAILY STAFF',
    title: 'Virtual Office · Visit',
    description:
      'Street address, mail pickup, a local phone number and meeting rooms by booking, from $125/month.',
    accent: 'from-[#1f62d1] to-[#60a5fa]',
  },
];

export default function NonProfitsSection() {
  return (
    <section
      id="nonprofits"
      aria-labelledby="nonprofits-heading"
      className="scroll-mt-24 bg-[#f4f7fc] py-8 sm:py-10 lg:flex lg:min-h-screen lg:items-center lg:py-8"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Two-Column Content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#e5efff] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
              <FiUsers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>NON-PROFITS, CHARITIES &amp; NGOS</span>
            </div>
            <h2
              id="nonprofits-heading"
              className="font-instrument mt-2.5 text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0b132b] sm:text-[38px] lg:text-[40px]"
            >
              Office space for non-profits and NGOs in Downtown Vancouver
            </h2>

            <div className="mt-3 space-y-2.5 text-[13.5px] leading-[1.55] text-[#475569] sm:text-[14px]">
              <p>
                Non-profits run on tight budgets, changing funding and small
                teams that do a great deal. Your office should help with all
                three: one predictable monthly cost, a professional address that
                funders and partners trust, and room to grow or shrink when a
                grant starts or ends.
              </p>
              <p>
                Every society incorporated in British Columbia must keep a
                registered office, with a BC delivery address where records can
                be dropped off with a society representative. The society&apos;s
                records, such as financial statements and meeting minutes, are
                kept there too. A staffed downtown office gives your registered
                office a real place to live, with people on site to receive mail
                and deliveries.
              </p>
              <p>
                For international NGOs, a society incorporated outside BC must
                complete an extraprovincial registration to operate here. A
                Vancouver office gives your Canadian program a base, a local
                address and a place to meet partners, volunteers and government
                contacts.
              </p>
            </div>
          </div>

          {/* Right Column - Compact Photo + 4 Benefit Cards */}
          <div className="space-y-3 lg:col-span-6">
            <div className="relative h-28 overflow-hidden rounded-2xl border border-[#1f62d1]/15 shadow-xs sm:h-32">
              <img
                src={npoPhoto}
                alt="Meeting and office space for non-profits and NGOs at Vantage Business Centre"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#071836]/75 via-[#071836]/35 to-transparent"
              />
              <p className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-[0.14em] text-white">
                BC Registered Office &amp; Boardroom Access
              </p>
            </div>

            {BENEFIT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex items-start gap-3.5 rounded-xl border border-[#1f62d1]/15 bg-gradient-to-r from-white to-[#f9fbff] px-4 py-3 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f62d1]/35 hover:shadow-sm"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#1f62d1] text-white shadow-xs">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#0b132b]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#475569]">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom 3 Navy Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLAN_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#071836] to-[#0d244d] px-5 py-4 text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent}`}
                />
                <div className="flex items-center gap-2">
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-[#93c5fd]"
                    aria-hidden="true"
                  />
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
                    {item.eyebrow}
                  </p>
                </div>
                <h3 className="mt-1.5 text-[15.5px] font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
