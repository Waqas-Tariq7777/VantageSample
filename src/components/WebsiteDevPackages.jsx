import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const PACKAGES = [
  {
    name: 'Landing Page',
    tagline: 'One page for a campaign or offer',
    price: '$99',
    features: [
      '1 long landing page',
      'Custom responsive design',
      'Enquiry form',
      'Basic on-page SEO',
      'Frontend only, no admin panel',
    ],
    featured: false,
    topBar: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    name: 'Starter Website',
    tagline: 'Frontend-only site for a new business',
    price: '$299',
    features: [
      '4 to 5 pages',
      'Home, About, Services, Contact',
      'Custom responsive design',
      'Contact form and map',
      'Frontend only, no admin panel',
    ],
    featured: false,
    topBar: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    name: 'Business Website',
    tagline: 'A company site you can update yourself',
    price: '$499',
    features: [
      'Up to 10 pages',
      'Content editor (CMS) for text and images',
      'Blog or news section',
      'On-page SEO and analytics setup',
      'Walkthrough on making edits',
    ],
    featured: true,
    topBar: '',
  },
  {
    name: 'Website Redesign',
    tagline: 'A fresh version of your current site',
    price: '$699',
    priceNote: 'or custom based on website condition',
    features: [
      'Review of your current website',
      'New design, up to 8 pages',
      'Existing content moved into an editor you can use',
      'Mobile and speed improvements',
      'Old page links redirected for SEO',
    ],
    featured: false,
    topBar: 'from-[#1f62d1] to-[#10306b]',
  },
  {
    name: 'Online Store',
    tagline: 'Sell products and take payments',
    price: '$899',
    features: [
      'Product and category pages',
      'Cart and secure checkout',
      'Payment gateway setup',
      'Admin for products and orders',
      'Up to 30 products added by us',
    ],
    featured: false,
    topBar: 'from-[#184fa9] to-[#14123A]',
  },
  {
    name: 'Web App with Admin Panel',
    tagline: 'Full frontend and backend, built to order',
    price: '$999',
    features: [
      'Custom frontend and backend',
      'Database and secure user logins',
      'Admin panel to manage data',
      'User roles and permissions',
      'Integrations scoped with you',
    ],
    featured: false,
    topBar: 'from-[#14123A] to-[#1f62d1]',
  },
];

export default function WebsiteDevPackages() {
  return (
    <section
      id="packages"
      aria-labelledby="website-dev-packages-heading"
      className="scroll-mt-24 bg-[#f4f7fc] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#e5efff] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
            PRICING
          </span>
          <h2
            id="website-dev-packages-heading"
            className="font-instrument mt-4 text-4xl font-normal leading-[1.08] tracking-tight text-[#14123A] sm:text-5xl"
          >
            Website packages for every stage
          </h2>
          <p className="mt-3.5 text-[15.5px] text-[#475569] sm:text-[17px]">
            From a single landing page to a full web app with an admin panel.
          </p>
        </div>

        {/* 6 Package Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-200 hover:-translate-y-1 sm:p-8 ${
                pkg.featured
                  ? 'bg-gradient-to-br from-[#1f62d1] via-[#1a54ba] to-[#14123A] text-white shadow-[0_20px_48px_rgba(31,98,209,0.28)]'
                  : 'border border-slate-200/90 bg-white text-[#14123A] shadow-2xs hover:shadow-md'
              }`}
            >
              {!pkg.featured && (
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${pkg.topBar}`}
                />
              )}

              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`text-xl font-bold leading-snug ${
                      pkg.featured ? 'text-white' : 'text-[#1f62d1]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  {pkg.featured && (
                    <span className="shrink-0 rounded-full bg-[#93c5fd] px-3 py-1 text-[11px] font-bold text-[#14123A]">
                      Recommended
                    </span>
                  )}
                </div>

                <p
                  className={`mt-1.5 text-[13.5px] ${
                    pkg.featured ? 'text-blue-100' : 'text-[#475569]'
                  }`}
                >
                  {pkg.tagline}
                </p>

                <div className="mt-5">
                  <p
                    className={`text-[12px] font-medium ${
                      pkg.featured ? 'text-blue-100' : 'text-[#64748b]'
                    }`}
                  >
                    CAD, one-time, from
                  </p>
                  <p
                    className={`mt-1 text-4xl font-extrabold tracking-tight ${
                      pkg.featured ? 'text-white' : 'text-[#14123A]'
                    }`}
                  >
                    {pkg.price}
                  </p>
                  {pkg.priceNote && (
                    <p
                      className={`mt-1 text-[12.5px] font-medium ${
                        pkg.featured ? 'text-blue-100' : 'text-[#1f62d1]'
                      }`}
                    >
                      {pkg.priceNote}
                    </p>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-[14px] leading-snug ${
                        pkg.featured ? 'text-slate-100' : 'text-[#334155]'
                      }`}
                    >
                      <FiCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? 'text-[#93c5fd]' : 'text-[#1f62d1]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className={`block w-full rounded-full px-5 py-3 text-center text-[14.5px] font-bold transition-colors ${
                    pkg.featured
                      ? 'bg-white text-[#14123A] hover:bg-[#eef4ff]'
                      : 'border-[1.5px] border-[#1f62d1] bg-white text-[#1f62d1] hover:bg-[#1f62d1] hover:text-white'
                  }`}
                >
                  Choose package
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
