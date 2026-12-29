import React from 'react';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import contactBgImg from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';

const CONTACT_CARDS = [
  {
    icon: FiMapPin,
    eyebrow: 'OUR OFFICE',
    title: 'Address: Downtown - Vancouver',
    detail: '254-515 West Pender Street, Vancouver BC V6B 6H5',
    href: null,
    topBar: 'from-[#60a5fa] to-[#1f62d1]',
    cardBg: 'from-[#f4f8ff] to-white border-[#1f62d1]/20',
    iconBg: 'from-[#3b82f6] to-[#1f62d1] shadow-[#1f62d1]/25',
    eyebrowColor: 'text-[#1f62d1]',
  },
  {
    icon: FiPhone,
    eyebrow: 'CALL US',
    title: 'Phone',
    detail: '(236) 468 7865',
    href: 'tel:+12364687865',
    topBar: 'from-[#3b82f6] to-[#184fa9]',
    cardBg: 'from-[#ebf2ff] to-white border-[#1d5ec4]/25',
    iconBg: 'from-[#1f62d1] to-[#184fa9] shadow-[#184fa9]/25',
    eyebrowColor: 'text-[#184fa9]',
  },
  {
    icon: FiMail,
    eyebrow: 'EMAIL US',
    title: 'Email',
    detail: 'info@vantagebc.ca',
    href: 'mailto:info@vantagebc.ca',
    topBar: 'from-[#1f62d1] to-[#10306b]',
    cardBg: 'from-[#e6efff] to-white border-[#16469c]/25',
    iconBg: 'from-[#184fa9] to-[#10306b] shadow-[#10306b]/25',
    eyebrowColor: 'text-[#16469c]',
  },
  {
    icon: FiClock,
    eyebrow: 'OPENING HOURS',
    title: 'Business Hours',
    detail: 'Monday – Friday 9:00 AM – 6:00 PM',
    href: null,
    topBar: 'from-[#16469c] to-[#0b132b]',
    cardBg: 'from-[#eef3fa] to-white border-[#0b132b]/20',
    iconBg: 'from-[#16469c] to-[#0b132b] shadow-[#0b132b]/25',
    eyebrowColor: 'text-[#0b132b]',
  },
];

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="bg-white pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Rounded Background Image Banner */}
        <div className="relative overflow-hidden rounded-3xl px-6 pb-28 pt-14 text-center text-white shadow-sm sm:px-10 sm:pb-32 sm:pt-18">
          <img
            src={contactBgImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-slate-950/65"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93c5fd]">
              GET IN TOUCH
            </p>
            <h1
              id="contact-hero-heading"
              className="font-instrument mt-3 text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              Contact Vantage Business Centre
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-100 sm:text-[16px]">
              Connect with our team to learn more about coworking spaces,
              private offices, dedicated desks, meeting rooms, virtual offices,
              and flexible workspace solutions in Downtown Vancouver.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-200 sm:text-[15px]">
              Whether you are looking for a professional workspace, business
              support, or flexible office solutions, our team is here to help.
            </p>
          </div>
        </div>

        {/* 4 Overlapping White Contact Info Cards */}
        <div className="relative z-20 mx-auto -mt-20 max-w-[1160px] px-2 sm:px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-b p-6 shadow-[0_14px_34px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(15,23,42,0.12)] ${card.cardBg}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.topBar}`}
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${card.eyebrowColor}`}
                    >
                      {card.eyebrow}
                    </span>
                  </div>
                  <h2 className="mt-4 text-[16px] font-bold leading-snug text-[#0b132b]">
                    {card.title}
                  </h2>
                  {card.href ? (
                    <a
                      href={card.href}
                      className={`mt-2 inline-block text-[14px] font-semibold transition-colors hover:underline ${card.eyebrowColor}`}
                    >
                      {card.detail}
                    </a>
                  ) : (
                    <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                      {card.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
