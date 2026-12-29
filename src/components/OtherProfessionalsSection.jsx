import React from 'react';
import {
  FiCompass,
  FiCpu,
  FiGlobe,
  FiHeart,
  FiHome,
  FiLayers,
  FiMonitor,
  FiPhoneCall,
  FiUsers,
} from 'react-icons/fi';

const OTHER_PROFESSIONALS = [
  {
    icon: FiGlobe,
    title: 'Immigration consultants',
    description:
      'A private room for client interviews and secure document handling.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiHeart,
    title: 'Therapists & counsellors',
    description: 'A quiet enclosed office for one-to-one sessions.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiHome,
    title: 'Real estate & mortgage brokers',
    description: 'A downtown base to meet buyers, sellers and lenders.',
    shade: 'from-[#1f62d1] to-[#10306b]',
  },
  {
    icon: FiPhoneCall,
    title: 'Insurance brokers',
    description: 'Call answering and a professional address clients trust.',
    shade: 'from-[#3b82f6] to-[#1f62d1]',
  },
  {
    icon: FiCompass,
    title: 'Consultants & coaches',
    description: 'A compact studio with a meeting room when clients visit.',
    shade: 'from-[#1f62d1] to-[#184fa9]',
  },
  {
    icon: FiLayers,
    title: 'Engineers, geologists & architects',
    description: 'Monitors, wired internet and room for drawings and reports.',
    shade: 'from-[#184fa9] to-[#0b132b]',
  },
  {
    icon: FiUsers,
    title: 'Recruiters & HR consultants',
    description: 'Meeting rooms for candidate interviews downtown.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiCpu,
    title: 'Tech startups & small teams',
    description: 'A lockable team office that grows from 2 to 4 people.',
    shade: 'from-[#1f62d1] to-[#10306b]',
  },
  {
    icon: FiMonitor,
    title: 'Remote employees',
    description:
      'A private office in Vancouver for staff of companies based elsewhere.',
    shade: 'from-[#16469c] to-[#0b132b]',
  },
];

export default function OtherProfessionalsSection() {
  return (
    <section
      aria-labelledby="other-professionals-heading"
      className="bg-[#f4f7fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e5efff] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
            <FiUsers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AND MANY MORE</span>
          </div>
          <h2
            id="other-professionals-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.1] tracking-[-0.015em] text-[#0b132b] sm:text-[44px]"
          >
            Other professionals who choose a private office here
          </h2>
        </div>

        {/* 3x3 Card Grid (No Empty Space at the End) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OTHER_PROFESSIONALS.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === OTHER_PROFESSIONALS.length - 1;
            return (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-[#1f62d1]/15 bg-gradient-to-b from-white to-[#f8fbff] p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f62d1]/35 hover:shadow-md ${
                  isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.shade}`}
                />
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-105 ${item.shade}`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[16.5px] font-bold leading-snug text-[#0b132b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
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
