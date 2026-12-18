import React, { useEffect, useState } from 'react';
import {
  FiCalendar,
  FiEye,
  FiMapPin,
  FiNavigation,
  FiX,
} from 'react-icons/fi';
import { OFFICE_LOCATIONS } from '../data/locations';
import WorkspaceInquiryForm from './WorkspaceInquiryForm';

/**
 * Location section for the Small Office Space page:
 * Centered Downtown Vancouver intro, 8 live interactive map cards (4x2 on desktop)
 * with slide-in "See Location" and "Reserve Office" actions on hover,
 * a live-map preview modal, and a reservation modal reusing WorkspaceInquiryForm.
 */
export default function SmallOfficeLocation({
  headingPrefix = 'Small Offices in the Heart of',
  description = 'Give your business a professional address with flexible small office spaces in Downtown Vancouver. Enjoy convenient access to transit, restaurants, cafés, and key business destinations.',
}) {
  const [mapModalLocation, setMapModalLocation] = useState(null);
  const [reserveLocation, setReserveLocation] = useState(null);

  const activeModalOpen = Boolean(mapModalLocation || reserveLocation);

  useEffect(() => {
    if (!activeModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMapModalLocation(null);
        setReserveLocation(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalOpen]);

  return (
    <section
      aria-labelledby="small-office-location-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Introductory Content */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#eaf3ff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#1d5ec4]">
            <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Downtown Vancouver</span>
          </div>

          <h2
            id="small-office-location-heading"
            className="font-instrument mt-3.5 text-4xl font-normal leading-[1.1] tracking-tight text-slate-900 sm:text-5xl"
          >
            {headingPrefix}{' '}
            <span className="italic text-[#1d5ec4]">Downtown Vancouver</span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        {/* 8 Interactive Location Cards (2 Rows x 4 Cards on Desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICE_LOCATIONS.map((location) => (
            <article
              key={location.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1f62d1]/40 hover:shadow-[0_16px_36px_rgba(15,23,42,0.10)]"
            >
              {/* Live Map Preview Area */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <iframe
                  title={`Map preview for ${location.name}`}
                  src={location.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="pointer-events-none h-full w-full border-0 transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay Tint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-slate-950/0 transition-colors duration-300 lg:group-hover:bg-slate-950/45 lg:group-focus-within:bg-slate-950/45"
                />

                {/* Slide-In Action Buttons from the Right Side */}
                <div className="absolute inset-y-0 right-0 z-10 flex flex-col items-end justify-center gap-2.5 p-3 transition-all duration-300 ease-out lg:translate-x-full lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={() => setMapModalLocation(location)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-900 shadow-md transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f62d1]"
                  >
                    <FiEye className="h-3.5 w-3.5 text-[#1d5ec4]" aria-hidden="true" />
                    <span>See Location</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReserveLocation(location)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f62d1] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-md transition-colors hover:bg-[#184fa9] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reserve Office</span>
                  </button>
                </div>
              </div>

              {/* Location Card Details */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="inline-block rounded-full bg-[#eaf3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d5ec4]">
                    {location.district}
                  </span>
                  <h3 className="mt-2 text-[15.5px] font-bold leading-snug text-slate-900">
                    {location.name}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-1.5 text-[12.5px] leading-snug text-slate-600">
                    <FiMapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d5ec4]"
                      aria-hidden="true"
                    />
                    <span>{location.address}</span>
                  </p>
                </div>

                <p className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[12px] font-medium text-slate-500">
                  <FiNavigation
                    className="h-3 w-3 shrink-0 text-[#1d5ec4]"
                    aria-hidden="true"
                  />
                  <span>{location.transit}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* See Location Live Map Modal */}
      {mapModalLocation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="see-location-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          <div
            aria-hidden="true"
            onClick={() => setMapModalLocation(null)}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <div className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(15,23,42,0.35)]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-7">
              <div>
                <span className="inline-block rounded-full bg-[#eaf3ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d5ec4]">
                  {mapModalLocation.district}
                </span>
                <h3
                  id="see-location-modal-title"
                  className="mt-1.5 text-[20px] font-bold text-slate-900"
                >
                  {mapModalLocation.name}
                </h3>
                <p className="mt-0.5 text-[13px] text-slate-600">
                  {mapModalLocation.address} • {mapModalLocation.transit}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMapModalLocation(null)}
                aria-label="Close location map"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="h-[340px] w-full bg-slate-100 sm:h-[420px]">
              <iframe
                title={`Live map for ${mapModalLocation.name}`}
                src={mapModalLocation.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-7">
              <span className="text-[12.5px] text-slate-500">
                Interactive Downtown Vancouver map view
              </span>
              <button
                type="button"
                onClick={() => {
                  const chosen = mapModalLocation;
                  setMapModalLocation(null);
                  setReserveLocation(chosen);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#184fa9]"
              >
                <FiCalendar className="h-4 w-4" aria-hidden="true" />
                <span>Reserve This Office</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reserve Office Modal (Reusing Hero Multi-Step WorkspaceInquiryForm) */}
      {reserveLocation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-office-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          <div
            aria-hidden="true"
            onClick={() => setReserveLocation(null)}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <div className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(15,23,42,0.35)]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-7">
              <div>
                <h3
                  id="reserve-office-modal-title"
                  className="font-instrument text-2xl font-normal text-slate-900 sm:text-[28px]"
                >
                  Reserve Your{' '}
                  <span className="italic text-[#1d5ec4]">Office</span>
                </h3>
                <p className="mt-0.5 text-[13px] text-slate-600">
                  Complete the quick inquiry below for your selected location.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setReserveLocation(null)}
                aria-label="Close reservation dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-7">
              <WorkspaceInquiryForm
                key={reserveLocation.id}
                initialWorkspaceType="Private Office"
                selectedLocation={`${reserveLocation.name} — ${reserveLocation.address}`}
                onSuccessDone={() => setReserveLocation(null)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
