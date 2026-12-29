import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiActivity,
  FiArrowRight,
  FiAward,
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiCoffee,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiHeart,
  FiHome,
  FiLayers,
  FiShield,
  FiShoppingBag,
  FiTool,
  FiTruck,
  FiZap,
} from 'react-icons/fi';

const INDUSTRIES = [
  {
    icon: FiActivity,
    title: 'Healthcare & Dental Clinics',
    description:
      'Patient-friendly clinic websites with practitioner profiles, service pages, and online appointment requests.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiHome,
    title: 'Real Estate & Property Management',
    description:
      'Property showcase sites, neighbourhood guides, tenant portals, and lead capture for agents and managers.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiTool,
    title: 'Plumbing & Home Services',
    description:
      'Local SEO-driven service websites with emergency call CTAs, service area pages, and quick quote forms.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
  {
    icon: FiBookOpen,
    title: 'Educational Institutions & Schools',
    description:
      'Accessible academic websites featuring program directories, admissions guides, calendars, and parent resources.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiDatabase,
    title: 'School Management Systems',
    description:
      'Custom web applications with student records, staff portals, attendance tracking, and role-based admin panels.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiCoffee,
    title: 'Restaurants & Hospitality',
    description:
      'Mobile-ready dining and venue websites with interactive menus, reservation links, and location details.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
  {
    icon: FiBriefcase,
    title: 'Professional Services & Consultants',
    description:
      'Credibility-focused websites highlighting advisory expertise, case studies, and consultation booking.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiShield,
    title: 'Law Firms & Legal Services',
    description:
      'Authoritative practice websites organized by legal area, lawyer bios, and confidential client intake forms.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiLayers,
    title: 'Construction & Contractors',
    description:
      'Project portfolio sites showcasing completed builds, safety certifications, and commercial bid enquiries.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
  {
    icon: FiShoppingBag,
    title: 'E-commerce & Retail Businesses',
    description:
      'Online storefronts with organized product categories, secure payment checkout, and order management.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiCompass,
    title: 'Fitness & Wellness',
    description:
      'Energetic studio and clinic websites with class schedules, trainer bios, and membership enquiry flows.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiZap,
    title: 'Startups & Small Businesses',
    description:
      'Fast-launching, conversion-focused websites and landing pages built to validate offers and win early customers.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
  {
    icon: FiGlobe,
    title: 'Corporate Businesses & Agencies',
    description:
      'Multi-page corporate platforms with CMS editing, news hubs, and scalable architecture for growing teams.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiHeart,
    title: 'Non-profit Organizations',
    description:
      'Mission-driven websites for societies and charities with event updates, volunteer sign-ups, and impact stories.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiAward,
    title: 'Beauty & Salon Businesses',
    description:
      'Stylish service menus, before-and-after galleries, and seamless booking links for salons and spas.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
  {
    icon: FiBarChart2,
    title: 'Accounting & Financial Firms',
    description:
      'Trustworthy websites for CPAs and advisors featuring tax checklists, service tiers, and client portals.',
    shade: 'from-[#60a5fa] to-[#1f62d1]',
  },
  {
    icon: FiTruck,
    title: 'Logistics & Transportation',
    description:
      'Clear B2B websites detailing fleet capabilities, freight routes, tracking links, and dispatch quote requests.',
    shade: 'from-[#3b82f6] to-[#184fa9]',
  },
  {
    icon: FiCpu,
    title: 'Technology & SaaS Companies',
    description:
      'Modern product websites with feature walkthroughs, pricing matrices, demo requests, and fast performance.',
    shade: 'from-[#1f62d1] to-[#14123A]',
  },
];

export default function WebsiteDevIndustries() {
  return (
    <section
      aria-labelledby="website-dev-industries-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#eef4ff] px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
            INDUSTRIES WE SERVE
          </span>
          <h2
            id="website-dev-industries-heading"
            className="font-instrument mt-4 text-4xl font-normal leading-[1.08] tracking-tight text-[#14123A] sm:text-5xl"
          >
            Websites built for every industry
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#475569] sm:text-[17px]">
            From local clinics and trades to law firms, schools, e-commerce
            brands, and growing startups, we tailor every website around how
            your customers find and choose you.
          </p>
        </div>

        {/* 18-Card Responsive Grid (6x3 Desktop, 9x2 Tablet, 1-col Mobile -> Zero Empty Space) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#14123A]/10 bg-gradient-to-b from-white to-[#f8faff] p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#1f62d1]/40 hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.shade}`}
                />

                <div className="flex items-start gap-4">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-105 ${item.shade}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[16.5px] font-bold leading-snug text-[#14123A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Custom Industry Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#14123A] px-6 py-6 text-white shadow-md sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-[16px] font-bold text-white">
              Don&apos;t see your specific industry listed?
            </p>
            <p className="mt-1 text-[14px] text-slate-300">
              We build custom websites and web applications for specialized
              businesses across Vancouver and beyond.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1f62d1] px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#2b6fe0]"
          >
            <span>Discuss Your Industry</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
