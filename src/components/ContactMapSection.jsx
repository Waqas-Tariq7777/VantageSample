import React from 'react';

const VANTAGE_MAP_EMBED_URL =
  'https://www.google.com/maps?q=515+West+Pender+Street,+Vancouver,+BC+V6B+6H5&output=embed';

const VANTAGE_MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=515+West+Pender+Street,+Vancouver,+BC+V6B+6H5';

export default function ContactMapSection() {
  return (
    <section aria-label="Vantage Business Centre location map" className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative h-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-[#dbe6f6] shadow-xs sm:h-[430px]">
          <iframe
            title="Vantage Business Centre — 254-515 West Pender Street, Vancouver BC V6B 6H5"
            src={VANTAGE_MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />

          {/* Bottom-Left Floating Address Card */}
          <div className="absolute bottom-5 left-5 z-10 max-w-[270px] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.12)]">
            <p className="text-[15px] font-bold text-[#0b132b]">
              254-515 West Pender Street
            </p>
            <p className="mt-1 text-[13.5px] text-[#475569]">
              Vancouver BC V6B 6H5
            </p>
            <a
              href={VANTAGE_MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-[14px] font-bold text-[#1f62d1] transition-colors hover:text-[#184fa9]"
            >
              Get directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
