import React from 'react';

const HIGHLIGHTS = [
  {
    title: 'Mobile-friendly',
    subtitle: 'Works on every screen size',
  },
  {
    title: 'SEO-ready',
    subtitle: 'Structure search engines can read',
  },
  {
    title: 'Fast-loading',
    subtitle: 'Built around performance',
  },
  {
    title: 'Scalable',
    subtitle: 'Add pages and features later',
  },
];

export default function WebsiteDevHighlightsBar() {
  return (
    <section
      aria-label="Website development highlights"
      className="relative z-20 -mt-4 pb-8 sm:-mt-5 sm:pb-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-2xl bg-gradient-to-r from-[#1f62d1] via-[#276be0] to-[#184fa9] px-6 py-6 text-white shadow-[0_18px_40px_rgba(20,18,58,0.16)] sm:px-10 sm:py-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title}>
                <h2 className="text-[18px] font-bold leading-snug text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-[13.5px] leading-snug text-blue-100">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
