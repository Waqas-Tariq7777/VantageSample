import React from 'react';
import {
  FiCoffee,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiShield,
  FiWifi,
} from 'react-icons/fi';

const INCLUDED_BASICS = [
  {
    title: 'High-speed internet',
    description: 'Reliable Wi-Fi across the space',
    icon: FiWifi,
  },
  {
    title: 'Mail & package handling',
    description: 'We receive deliveries for you',
    icon: FiMail,
  },
  {
    title: 'Kitchen & lounges',
    description: 'Shared kitchen and common areas',
    icon: FiCoffee,
  },
  {
    title: 'Downtown address',
    description: 'West Pender Street, V6B 6H5',
    icon: FiMapPin,
  },
  {
    title: 'Cleaning & utilities',
    description: 'Maintained workspace & utilities',
    icon: FiShield,
  },
  {
    title: 'Friendly front desk',
    description: 'Guests welcomed, questions answered',
    icon: FiMessageSquare,
  },
];

/**
 * "Included with every workspace plan" card section matching the uploaded
 * reference layout: soft ice-gray rounded container with 6 icon-backed items
 * in a 4-column desktop grid.
 */
export default function IncludedWithEveryPlan() {
  return (
    <section
      aria-labelledby="included-every-plan-heading"
      className="bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#f4f7fc] px-7 py-9 sm:px-10 sm:py-11">
          <h2
            id="included-every-plan-heading"
            className="font-instrument text-3xl font-normal tracking-tight text-slate-900 sm:text-[36px]"
          >
            Included with every workspace plan
          </h2>
          <p className="mt-1.5 text-[14px] text-slate-600">
            No extra line items for the basics.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED_BASICS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1f62d1] shadow-xs">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-bold leading-snug text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
