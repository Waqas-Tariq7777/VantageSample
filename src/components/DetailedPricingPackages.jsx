import React from 'react';

const PRICING_GROUPS = [
  {
    id: 'office-space',
    groupTitle: 'Office Space',
    groupTag: 'Private Studios & Team Suites',
    bannerClass: 'border-l-4 border-l-[#1f62d1] bg-[#eff6ff]',
    titleClass: 'text-[#16469c]',
    pillClass: 'bg-[#1f62d1] text-white',
    rowAccentClass: 'border-l-4 border-l-[#1f62d1]/25',
    products: [
      {
        productName: 'Single Flex Studio',
        productTag: 'Flex / Small / Private Office Space',
        packages: [
          {
            packageName: 'Essential',
            idealFor: 'Consultants, Therapists, Independent Advisors',
            amount: '$550',
            unit: '/month',
            popular: false,
          },
          {
            packageName: 'Signature',
            idealFor: 'Entrepreneurs, Solo Consultants, Remote Executives',
            amount: '$650',
            unit: '/month',
            popular: true,
          },
          {
            packageName: 'Premium',
            idealFor: 'Client-Facing Advisors, Established Solo Professionals',
            amount: '$675',
            unit: '/month',
            popular: false,
          },
        ],
      },
      {
        productName: 'Single Dedicated Studio',
        productTag: 'Small / Private Office Space',
        packages: [
          {
            packageName: 'Essential',
            idealFor: 'Accountants, Legal Professionals, Solo Founders',
            amount: '$750',
            unit: '/month',
            popular: false,
          },
          {
            packageName: 'Signature',
            idealFor: 'Tax Advisors, Boutique Consultants, Small Businesses',
            amount: '$850',
            unit: '/month',
            popular: true,
          },
          {
            packageName: 'Premium',
            idealFor: 'Established Practitioners, Executive Consultants',
            amount: '$875',
            unit: '/month',
            popular: false,
          },
        ],
      },
      {
        productName: 'Team Dedicated Office',
        productTag: 'Team Office',
        packages: [
          {
            packageName: 'Essential',
            idealFor: 'Startups, Small Businesses, Project Teams',
            amount: '$750',
            unit: '/month',
            popular: false,
          },
          {
            packageName: 'Signature',
            idealFor: 'Agencies, Growing Companies, Hybrid Teams',
            amount: '$1,150',
            unit: '/month',
            popular: true,
          },
          {
            packageName: 'Premium',
            idealFor: 'Established Firms, Multi-Role Teams, Remote Hubs',
            amount: '$1,500',
            unit: '/month',
            popular: false,
          },
        ],
      },
    ],
  },
  {
    id: 'virtual-office',
    groupTitle: 'Virtual Office',
    groupTag: 'Business Address & Mail Handling',
    bannerClass: 'border-l-4 border-l-indigo-600 bg-indigo-50/90',
    titleClass: 'text-indigo-900',
    pillClass: 'bg-indigo-600 text-white',
    rowAccentClass: 'border-l-4 border-l-indigo-500/25',
    products: [
      {
        productName: 'Non-Resident',
        productTag: 'Virtual Office',
        packages: [
          {
            packageName: 'Standard',
            idealFor: 'Remote Businesses, Online Entrepreneurs, Freelancers',
            amount: '$89',
            unit: '/month',
            popular: false,
          },
        ],
      },
      {
        productName: 'Resident',
        productTag: 'Virtual Office',
        packages: [
          {
            packageName: 'Standard',
            idealFor: 'Small Businesses, Expanding Companies, Registered Firms',
            amount: '$125',
            unit: '/month',
            popular: false,
          },
        ],
      },
    ],
  },
  {
    id: 'coworking',
    groupTitle: 'Coworking',
    groupTag: 'Hot Desks & Dedicated Workstations',
    bannerClass: 'border-l-4 border-l-sky-600 bg-sky-50/90',
    titleClass: 'text-sky-900',
    pillClass: 'bg-sky-600 text-white',
    rowAccentClass: 'border-l-4 border-l-sky-500/25',
    products: [
      {
        productName: 'Flex Desk',
        productTag: 'Flex Desk / Hot Desk',
        packages: [
          {
            packageName: 'Essential',
            idealFor: 'Freelancers, Hybrid Workers, Digital Nomads',
            amount: '$289',
            unit: '/month',
            popular: false,
          },
          {
            packageName: 'Signature',
            idealFor: 'Independent Professionals, Startup Founders',
            amount: '$325',
            unit: '/month',
            popular: true,
          },
          {
            packageName: 'Premium',
            idealFor: 'Frequent Coworkers, Visiting Consultants',
            amount: '$350',
            unit: '/month',
            popular: false,
          },
        ],
      },
      {
        productName: 'Dedicated Desk',
        productTag: 'Dedicated Desk',
        packages: [
          {
            packageName: 'Essential',
            idealFor: 'Remote Professionals, Software Developers, Designers',
            amount: '$375',
            unit: '/month',
            popular: false,
          },
          {
            packageName: 'Signature',
            idealFor: 'Accountants, Writers, Independent Consultants',
            amount: '$425',
            unit: '/month',
            popular: true,
          },
          {
            packageName: 'Premium',
            idealFor: 'Full-Time Creators, Business Professionals',
            amount: '$450',
            unit: '/month',
            popular: false,
          },
        ],
      },
    ],
  },
  {
    id: 'meeting-rooms',
    groupTitle: 'Meeting Rooms',
    groupTag: 'Hourly Meeting & Presentation Space',
    bannerClass: 'border-l-4 border-l-emerald-600 bg-emerald-50/90',
    titleClass: 'text-emerald-900',
    pillClass: 'bg-emerald-600 text-white',
    rowAccentClass: 'border-l-4 border-l-emerald-500/25',
    isHourlyGroup: true,
    products: [
      {
        productName: 'Meeting Room',
        productTag: 'Hourly Booking',
        packages: [
          {
            packageName: 'Hourly Booking',
            idealFor: 'Consultants, Corporate Teams, Recruiters, Agencies',
            amount: '$35',
            unit: '/hour',
            popular: false,
          },
        ],
      },
    ],
  },
];

function getPackageBadgeStyle(packageName) {
  if (packageName === 'Signature') {
    return 'border border-blue-200 bg-[#dbeafe] text-[#1d5ec4]';
  }
  return 'border border-slate-200 bg-slate-50 text-black';
}

/**
 * Comprehensive unified "Detailed Pricing & Packages" table covering
 * Office Space, Virtual Office, Coworking, and Meeting Rooms with
 * tasteful color-coded group dividers and clear role-based Ideal For details.
 */
export default function DetailedPricingPackages() {
  return (
    <section
      id="detailed-pricing"
      aria-labelledby="detailed-pricing-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1d5ec4]">
            <span className="h-[2px] w-4 bg-[#1d5ec4]" aria-hidden="true" />
            <span>Detailed Pricing &amp; Packages</span>
          </div>

          <h2
            id="detailed-pricing-heading"
            className="font-instrument mt-3 text-4xl font-normal leading-[1.1] tracking-tight text-slate-900 sm:text-5xl"
          >
            Every workspace, every package,{' '}
            <span className="italic text-[#1d5ec4]">one clear monthly price</span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
            Choose the workspace that fits how you work, then the package that
            fits your budget. Private studios, team offices, virtual offices and
            coworking desks each come in clear package levels, so you can start
            where it makes sense and upgrade whenever your business grows.
          </p>
        </div>

        {/* Single Comprehensive Unified Pricing Table */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          {/* Distinctive Gradient Table Header (Desktop / Tablet) — Left-Aligned */}
          <div className="hidden grid-cols-12 items-center bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#1d5ec4] px-6 py-4 text-left text-[11.5px] font-bold uppercase tracking-[0.14em] text-blue-100 sm:px-8 md:grid">
            <div className="col-span-4 pr-5">Product / Workspace</div>
            <div className="col-span-2 px-5">Package</div>
            <div className="col-span-2 px-5">Price</div>
            <div className="col-span-4 pl-5">Ideal For</div>
          </div>

          {/* All 4 Product Groups inside One Unified Table */}
          <div className="divide-y divide-slate-200">
            {PRICING_GROUPS.map((group) => (
              <div key={group.id}>
                {/* Centered Colorful Category Divider Row */}
                <div
                  className={`flex flex-wrap items-center justify-center gap-2.5 border-b border-slate-200/80 px-6 py-3.5 text-center sm:px-8 ${group.bannerClass}`}
                >
                  <h3 className={`text-[16px] font-bold ${group.titleClass}`}>
                    {group.groupTitle}
                  </h3>
                  <span className="text-[12.5px] font-medium text-slate-600">
                    — {group.groupTag}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${group.pillClass}`}
                  >
                    {group.isHourlyGroup ? 'Hourly Rate' : 'Monthly Plans'}
                  </span>
                </div>

                {/* Product Rows */}
                <div className="divide-y divide-slate-200/80">
                  {group.products.map((product) => (
                    <div
                      key={product.productName}
                      className="divide-y divide-slate-100"
                    >
                      {product.packages.map((pkg, pkgIndex) => (
                        <div
                          key={`${product.productName}-${pkg.packageName}`}
                          className={`group grid grid-cols-1 gap-2.5 px-6 py-4 text-left transition-all duration-150 sm:px-8 md:grid-cols-12 md:items-center md:gap-0 md:divide-x md:divide-slate-100 ${group.rowAccentClass} ${
                            pkg.popular
                              ? 'bg-[#f4f8ff]/80 hover:bg-[#eaf3ff]/80'
                              : 'bg-white hover:bg-slate-50/85'
                          }`}
                        >
                          {/* 1. Product / Workspace (First Column, Left-Aligned) */}
                          <div className="md:col-span-4 md:pr-5">
                            <div
                              className={
                                pkgIndex === 0 ? 'block' : 'block md:hidden'
                              }
                            >
                              <div className="text-[15.5px] font-bold text-slate-900">
                                {product.productName}
                              </div>
                              <div className="mt-0.5 text-[12px] font-medium text-[#1d5ec4]">
                                {product.productTag}
                              </div>
                            </div>
                          </div>

                          {/* 2. Package (Second Column, Left-Aligned) */}
                          <div className="flex items-center gap-2 md:col-span-2 md:px-5">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 md:hidden">
                              Package:
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold ${getPackageBadgeStyle(
                                pkg.packageName
                              )}`}
                            >
                              {pkg.packageName === 'Premium' ? (
                                <span className="bg-gradient-to-r from-[#133a7c] via-[#1f62d1] to-[#60a5fa] bg-clip-text font-bold text-transparent">
                                  {pkg.packageName}
                                </span>
                              ) : (
                                pkg.packageName
                              )}
                            </span>
                          </div>

                          {/* 3. Price (After Package Column, Left-Aligned) */}
                          <div className="flex items-baseline justify-between md:col-span-2 md:justify-start md:px-5">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 md:hidden">
                              {group.isHourlyGroup
                                ? 'Hourly Price'
                                : 'Monthly Price'}
                            </span>
                            <div className="flex items-baseline gap-0.5 tabular-nums">
                              <span
                                className={`text-[21px] font-bold tracking-tight transition-colors ${
                                  pkg.popular
                                    ? 'text-[#1f62d1]'
                                    : 'text-slate-900 group-hover:text-[#1f62d1]'
                                }`}
                              >
                                {pkg.amount}
                              </span>
                              <span className="text-[12.5px] font-medium text-slate-500">
                                {pkg.unit}
                              </span>
                            </div>
                          </div>

                          {/* 4. Ideal For (Last Column, Left-Aligned) */}
                          <div className="border-t border-slate-100 pt-2 text-[13.5px] leading-snug text-slate-600 md:col-span-4 md:border-t-0 md:pl-5 md:pt-0">
                            <span className="mr-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 md:hidden">
                              Ideal For:
                            </span>
                            {pkg.idealFor}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
