import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiLayers,
  FiLayout,
  FiLock,
  FiRefreshCw,
  FiSearch,
  FiShoppingBag,
  FiSmartphone,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi';

const LandingArt = () => (
  <svg
    role="img"
    aria-label="Diagram of a landing page with a lead capture form"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#f8faff" />
    <rect x="34" y="48" width="218" height="24" rx="12" fill="#14123A" />
    <rect x="34" y="84" width="176" height="24" rx="12" fill="#1f62d1" />
    <rect x="34" y="132" width="206" height="10" rx="5" fill="#cbd5e1" />
    <rect x="34" y="152" width="184" height="10" rx="5" fill="#cbd5e1" />
    <rect x="34" y="182" width="124" height="34" rx="17" fill="#3b82f6" />
    <rect x="296" y="34" width="194" height="292" rx="18" fill="#14123A" />
    <rect x="318" y="68" width="150" height="34" rx="9" fill="#fff" />
    <rect x="318" y="114" width="150" height="34" rx="9" fill="#fff" />
    <rect x="318" y="160" width="150" height="72" rx="9" fill="#fff" />
    <rect x="318" y="252" width="150" height="40" rx="10" fill="#1f62d1" />
    <path
      d="M36 300l48-28 44 12 56-50 50 14"
      fill="none"
      stroke="#1f62d1"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const StarterArt = () => (
  <svg
    role="img"
    aria-label="Diagram of a 4 to 5 page starter business website"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#f8faff" />
    <rect x="28" y="26" width="464" height="44" rx="12" fill="#14123A" />
    <rect x="46" y="41" width="76" height="14" rx="7" fill="#60a5fa" />
    <rect x="240" y="43" width="44" height="10" rx="5" fill="#cbd5e1" />
    <rect x="296" y="43" width="44" height="10" rx="5" fill="#cbd5e1" />
    <rect x="352" y="43" width="44" height="10" rx="5" fill="#cbd5e1" />
    <rect x="408" y="38" width="66" height="20" rx="10" fill="#1f62d1" />
    <rect x="28" y="88" width="224" height="132" rx="16" fill="#1f62d1" />
    <rect x="48" y="114" width="150" height="18" rx="9" fill="#fff" />
    <rect x="48" y="142" width="120" height="14" rx="7" fill="#93c5fd" />
    <rect x="48" y="172" width="94" height="26" rx="13" fill="#fff" />
    <rect x="268" y="88" width="224" height="132" rx="16" fill="#eef4ff" />
    <circle cx="380" cy="144" r="34" fill="#1f62d1" />
    <circle cx="380" cy="144" r="14" fill="#fff" />
    <rect x="28" y="236" width="144" height="94" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="188" y="236" width="144" height="94" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="348" y="236" width="144" height="94" rx="14" fill="#dbeafe" />
    <rect x="46" y="258" width="70" height="12" rx="6" fill="#14123A" />
    <rect x="206" y="258" width="70" height="12" rx="6" fill="#14123A" />
    <rect x="366" y="258" width="70" height="12" rx="6" fill="#1f62d1" />
  </svg>
);

const BusinessArt = () => (
  <svg
    role="img"
    aria-label="Diagram of a multi-page CMS business website"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#f8faff" />
    <rect x="28" y="26" width="90" height="14" rx="7" fill="#14123A" />
    <rect x="330" y="28" width="40" height="9" rx="4" fill="#cbd5e1" />
    <rect x="384" y="28" width="40" height="9" rx="4" fill="#cbd5e1" />
    <rect x="438" y="22" width="56" height="22" rx="11" fill="#1f62d1" />
    <rect x="28" y="66" width="464" height="150" rx="16" fill="#1f62d1" />
    <rect x="56" y="98" width="200" height="20" rx="10" fill="#fff" />
    <rect x="56" y="128" width="150" height="20" rx="10" fill="#93c5fd" />
    <rect x="56" y="168" width="96" height="28" rx="14" fill="#fff" />
    <circle cx="410" cy="141" r="52" fill="#60a5fa" />
    <circle cx="410" cy="141" r="24" fill="#14123A" />
    <rect x="28" y="236" width="144" height="98" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="188" y="236" width="144" height="98" rx="14" fill="#eef4ff" />
    <rect x="348" y="236" width="144" height="98" rx="14" fill="#dbeafe" />
    <g fill="#14123A">
      <rect x="46" y="292" width="80" height="10" rx="5" />
      <rect x="206" y="292" width="92" height="10" rx="5" />
      <rect x="366" y="292" width="70" height="10" rx="5" />
    </g>
    <g fill="#1f62d1">
      <circle cx="62" cy="264" r="14" />
      <circle cx="222" cy="264" r="14" />
      <circle cx="382" cy="264" r="14" />
    </g>
  </svg>
);

const RedesignArt = () => (
  <svg
    role="img"
    aria-label="Illustration comparing an old cluttered page with a clean new page"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect x="10" y="40" width="210" height="280" rx="16" fill="#e2e8f0" />
    <g fill="#94a3b8">
      <rect x="28" y="60" width="174" height="30" />
      <rect x="28" y="100" width="52" height="90" />
      <rect x="88" y="100" width="114" height="12" />
      <rect x="88" y="120" width="114" height="12" />
      <rect x="88" y="140" width="92" height="12" />
      <rect x="28" y="200" width="82" height="44" />
      <rect x="118" y="200" width="84" height="44" />
      <rect x="28" y="254" width="174" height="10" />
      <rect x="28" y="272" width="174" height="10" />
      <rect x="28" y="290" width="134" height="10" />
    </g>
    <path
      d="M236 180h40M262 164l18 16-18 16"
      fill="none"
      stroke="#14123A"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="296" y="16" width="214" height="328" rx="22" fill="#f8faff" stroke="#1f62d1" strokeWidth="2" />
    <rect x="318" y="38" width="70" height="12" rx="6" fill="#14123A" />
    <rect x="318" y="70" width="170" height="116" rx="16" fill="#1f62d1" />
    <circle cx="450" cy="106" r="22" fill="#93c5fd" />
    <rect x="318" y="204" width="144" height="18" rx="9" fill="#14123A" />
    <rect x="318" y="234" width="170" height="9" rx="4" fill="#cbd5e1" />
    <rect x="318" y="252" width="136" height="9" rx="4" fill="#cbd5e1" />
    <rect x="318" y="286" width="110" height="34" rx="17" fill="#1f62d1" />
  </svg>
);

const StoreArt = () => (
  <svg
    role="img"
    aria-label="Diagram of an online store with product cards and checkout"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#f8faff" />
    <rect x="24" y="24" width="472" height="44" rx="12" fill="#14123A" />
    <rect x="44" y="39" width="84" height="14" rx="7" fill="#60a5fa" />
    <rect x="412" y="34" width="66" height="24" rx="12" fill="#1f62d1" />
    <rect x="24" y="86" width="144" height="178" rx="16" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="40" y="102" width="112" height="82" rx="10" fill="#dbeafe" />
    <rect x="40" y="198" width="90" height="12" rx="6" fill="#14123A" />
    <rect x="40" y="220" width="54" height="24" rx="12" fill="#1f62d1" />
    <rect x="184" y="86" width="144" height="178" rx="16" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="200" y="102" width="112" height="82" rx="10" fill="#eef4ff" />
    <rect x="200" y="198" width="90" height="12" rx="6" fill="#14123A" />
    <rect x="200" y="220" width="54" height="24" rx="12" fill="#1f62d1" />
    <rect x="344" y="86" width="152" height="246" rx="18" fill="#14123A" />
    <rect x="364" y="110" width="112" height="16" rx="8" fill="#93c5fd" />
    <rect x="364" y="144" width="112" height="26" rx="8" fill="#1e295b" />
    <rect x="364" y="182" width="112" height="26" rx="8" fill="#1e295b" />
    <rect x="364" y="230" width="112" height="1" fill="#334155" />
    <rect x="364" y="274" width="112" height="38" rx="12" fill="#1f62d1" />
    <rect x="24" y="280" width="304" height="52" rx="14" fill="#eef4ff" />
    <rect x="44" y="300" width="164" height="12" rx="6" fill="#1f62d1" />
  </svg>
);

const WebAppArt = () => (
  <svg
    role="img"
    aria-label="Diagram of a custom web application with admin dashboard"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#14123A" />
    <rect x="20" y="20" width="106" height="320" rx="14" fill="#1d2152" />
    <rect x="36" y="42" width="74" height="14" rx="7" fill="#60a5fa" />
    <rect x="36" y="82" width="74" height="28" rx="8" fill="#1f62d1" />
    <rect x="36" y="122" width="74" height="22" rx="8" fill="#ffffff" fillOpacity="0.1" />
    <rect x="36" y="154" width="74" height="22" rx="8" fill="#ffffff" fillOpacity="0.1" />
    <rect x="36" y="186" width="74" height="22" rx="8" fill="#ffffff" fillOpacity="0.1" />
    <rect x="142" y="20" width="112" height="86" rx="14" fill="#1e2761" />
    <rect x="266" y="20" width="112" height="86" rx="14" fill="#1e2761" />
    <rect x="390" y="20" width="110" height="86" rx="14" fill="#1f62d1" />
    <rect x="158" y="42" width="52" height="10" rx="5" fill="#93c5fd" />
    <rect x="282" y="42" width="52" height="10" rx="5" fill="#93c5fd" />
    <rect x="406" y="42" width="52" height="10" rx="5" fill="#ffffff" />
    <rect x="158" y="66" width="72" height="18" rx="9" fill="#ffffff" />
    <rect x="282" y="66" width="72" height="18" rx="9" fill="#ffffff" />
    <rect x="406" y="66" width="72" height="18" rx="9" fill="#93c5fd" />
    <rect x="142" y="122" width="358" height="218" rx="16" fill="#ffffff" />
    <rect x="164" y="144" width="140" height="14" rx="7" fill="#14123A" />
    <rect x="164" y="176" width="314" height="32" rx="8" fill="#f4f7fc" />
    <rect x="164" y="220" width="314" height="32" rx="8" fill="#eef4ff" />
    <rect x="164" y="264" width="314" height="32" rx="8" fill="#f4f7fc" />
  </svg>
);

const ScaleArt = () => (
  <svg
    role="img"
    aria-label="Site map showing pages added as a business grows"
    className="h-auto w-full min-w-0"
    viewBox="0 0 520 360"
  >
    <rect width="520" height="360" rx="22" fill="#f8faff" />
    <path
      d="M260 90v50M90 190v-50h340v50M260 140v50M430 240v40"
      fill="none"
      stroke="#14123A"
      strokeWidth="4"
    />
    <rect x="185" y="30" width="150" height="62" rx="14" fill="#14123A" />
    <g fill="#fff" stroke="#cbd5e1" strokeWidth="1.5">
      <rect x="20" y="180" width="140" height="62" rx="14" />
      <rect x="190" y="180" width="140" height="62" rx="14" />
      <rect x="360" y="180" width="140" height="62" rx="14" />
    </g>
    <rect
      x="360"
      y="280"
      width="140"
      height="62"
      rx="14"
      fill="#dbeafe"
      stroke="#1f62d1"
      strokeWidth="3"
      strokeDasharray="9 7"
    />
    <g
      fontFamily="Inter, system-ui, sans-serif"
      fontSize="16"
      fontWeight="800"
      textAnchor="middle"
      fill="#14123A"
    >
      <text x="260" y="67" fill="#fff">
        Home
      </text>
      <text x="90" y="217">
        Services
      </text>
      <text x="260" y="217">
        About
      </text>
      <text x="430" y="217">
        Contact
      </text>
      <text x="430" y="317" fill="#1f62d1">
        + New page
      </text>
    </g>
  </svg>
);

const SERVICES = [
  {
    id: 'landing',
    tab: 'Landing Page',
    tabIcon: FiZap,
    price: '$99',
    badge: 'Campaign & Launch',
    title: 'Landing Page Development',
    text: 'One focused page for a campaign, offer, or product launch, engineered to turn ad clicks and referrals into real enquiries.',
    highlights: [
      {
        icon: FiZap,
        title: 'Focused Conversion Flow',
        detail: 'Single clear message with lead form above the fold.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiSmartphone,
        title: 'Mobile-First Speed',
        detail: 'Fast-loading layout tuned for phone visitors.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiSearch,
        title: 'Basic On-Page SEO',
        detail: 'Clean headings, metadata, and indexable structure.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiCode,
        title: 'Clean Frontend Build',
        detail: 'Lightweight code with zero admin bloat.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['1 Long Page', 'Lead Form Included', 'Fast Launch'],
    panel: 'border border-[#1f62d1]/20 bg-gradient-to-br from-[#f4f7fc] via-white to-[#eef4ff]',
    Art: LandingArt,
  },
  {
    id: 'starter',
    tab: 'Starter Website',
    tabIcon: FiLayout,
    price: '$299',
    badge: 'New Businesses',
    title: 'Starter Website Development',
    text: 'A clean 4 to 5 page frontend website for new Vancouver businesses that need a credible Home, About, Services, and Contact presence.',
    highlights: [
      {
        icon: FiLayout,
        title: '4–5 Core Pages',
        detail: 'Home, About, Services, and Contact ready to launch.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiSmartphone,
        title: 'Responsive Design',
        detail: 'Sharp presentation across desktop, tablet, and phone.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiGlobe,
        title: 'Contact Form & Map',
        detail: 'Direct enquiry form with Downtown Vancouver map.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiCheckCircle,
        title: 'Low Overhead Setup',
        detail: 'Simple frontend architecture with no complex CMS.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['4–5 Pages', 'Form + Map', 'Mobile Ready'],
    panel: 'border border-[#1f62d1]/20 bg-gradient-to-br from-[#eef4ff] via-white to-[#f4f7fc]',
    Art: StarterArt,
  },
  {
    id: 'business',
    tab: 'Business Website',
    tabIcon: FiGlobe,
    price: '$499',
    badge: 'Recommended · Up to 10 Pages',
    title: 'Business Website Development',
    text: 'A complete, responsive company website with an intuitive CMS editor so your team can publish updates, blogs, and service pages anytime.',
    highlights: [
      {
        icon: FiLayers,
        title: 'Up to 10 Custom Pages',
        detail: 'Structured around your services, team, and trust signals.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiCode,
        title: 'Built-In CMS Editor',
        detail: 'Update text, images, and news posts yourself.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiSearch,
        title: 'SEO & Analytics Setup',
        detail: 'Search-ready structure with visitor tracking.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiCheckCircle,
        title: 'Team Walkthrough',
        detail: 'Guided training so you feel confident editing.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['Up to 10 Pages', 'CMS + Blog', 'SEO + Analytics'],
    panel: 'border border-[#1f62d1]/25 bg-gradient-to-br from-[#eef4ff] via-[#f8faff] to-[#e6efff]',
    Art: BusinessArt,
  },
  {
    id: 'redesign',
    tab: 'Website Redesign',
    tabIcon: FiRefreshCw,
    price: '$699',
    badge: 'Refresh & Modernize',
    title: 'Website Redesign Solutions',
    text: 'Transform an outdated, slow website into a fresh, modern, and mobile-friendly experience while protecting your existing search rankings.',
    highlights: [
      {
        icon: FiSearch,
        title: 'Full Site Audit & SEO Redirects',
        detail: 'Old page links redirected cleanly to protect rankings.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiLayout,
        title: 'Fresh 8-Page UI Overhaul',
        detail: 'Cleaner navigation aligned with your current brand.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiSmartphone,
        title: 'Speed & Mobile Upgrade',
        detail: 'Faster load times and smoother phone layouts.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiLayers,
        title: 'Content Migration',
        detail: 'Existing copy moved into an easy-to-edit CMS.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['Up to 8 Pages', '301 SEO Redirects', 'CMS Included'],
    panel: 'border border-[#1f62d1]/20 bg-gradient-to-br from-[#f4f7fc] via-white to-[#e8f0fe]',
    Art: RedesignArt,
  },
  {
    id: 'store',
    tab: 'Online Store',
    tabIcon: FiShoppingBag,
    price: '$899',
    badge: 'E-Commerce',
    title: 'Online Store Development',
    text: 'Sell products online with organized category pages, a smooth shopping cart, secure payment checkout, and an order management dashboard.',
    highlights: [
      {
        icon: FiShoppingBag,
        title: 'Product & Category Pages',
        detail: 'Clean catalog browsing with up to 30 products added.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiLock,
        title: 'Secure Cart & Checkout',
        detail: 'Trusted payment gateway setup for smooth orders.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiDatabase,
        title: 'Orders & Inventory Admin',
        detail: 'Manage products, stock, and customer orders easily.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiSmartphone,
        title: 'Mobile Checkout Ready',
        detail: 'Frictionless buying experience on smartphones.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['Cart + Checkout', 'Up to 30 Products', 'Order Admin'],
    panel: 'border border-[#1f62d1]/20 bg-gradient-to-br from-[#eef4ff] via-white to-[#dbeafe]/60',
    Art: StoreArt,
  },
  {
    id: 'webapp',
    tab: 'Web App & Admin',
    tabIcon: FiCpu,
    price: '$999',
    badge: 'Custom Full-Stack',
    title: 'Web App with Admin Panel',
    text: 'Custom frontend and backend systems built to order—complete with databases, user authentication, role permissions, and third-party integrations.',
    highlights: [
      {
        icon: FiCpu,
        title: 'Custom Frontend & Backend',
        detail: 'Tailored workflows engineered around your operations.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiDatabase,
        title: 'Database & User Logins',
        detail: 'Secure authentication for staff and customers.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiLock,
        title: 'Role-Based Permissions',
        detail: 'Dedicated admin panel to manage records safely.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiLayers,
        title: 'API & Tool Integrations',
        detail: 'Connected to your CRM, payments, or booking flow.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['Full-Stack App', 'Auth & Roles', 'Custom Admin'],
    panel: 'border border-[#14123A]/20 bg-gradient-to-br from-[#eef3fa] via-white to-[#e6efff]',
    Art: WebAppArt,
  },
  {
    id: 'scale',
    tab: 'Scalable Website',
    tabIcon: FiTrendingUp,
    price: 'Custom',
    badge: 'Long-Term Growth',
    title: 'Scalable Business Websites',
    text: 'A flexible foundation that expands alongside your company—add new service lines, Vancouver locations, portals, and features as you grow.',
    highlights: [
      {
        icon: FiTrendingUp,
        title: 'Built to Expand',
        detail: 'Add new services, locations, and landing pages anytime.',
        shade: 'from-[#60a5fa] to-[#1f62d1]',
      },
      {
        icon: FiLayers,
        title: 'Modular Architecture',
        detail: 'Reusable components keep design consistent at scale.',
        shade: 'from-[#3b82f6] to-[#184fa9]',
      },
      {
        icon: FiZap,
        title: 'Feature Add-Ons',
        detail: 'Layer in booking, payments, or portals when needed.',
        shade: 'from-[#1f62d1] to-[#10306b]',
      },
      {
        icon: FiCheckCircle,
        title: 'Ongoing Support',
        detail: 'Long-term technical partner as your business evolves.',
        shade: 'from-[#184fa9] to-[#14123A]',
      },
    ],
    stats: ['Multi-Location', 'Modular UI', 'Ongoing Support'],
    panel: 'border border-[#1f62d1]/20 bg-gradient-to-br from-[#f4f7fc] via-white to-[#eef4ff]',
    Art: ScaleArt,
  },
];

export default function WhatWeBuild() {
  const [activeId, setActiveId] = useState(SERVICES[2].id);
  const current = SERVICES.find((s) => s.id === activeId) || SERVICES[0];
  const { badge, title, text, highlights, stats, panel, Art } = current;

  return (
    <section
      id="work"
      aria-labelledby="what-we-build-heading"
      className="bg-white py-16 text-[#14123A] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1f62d1]">
            <FiCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WHAT WE BUILD</span>
          </span>
          <h2
            id="what-we-build-heading"
            className="font-instrument mt-3 text-4xl font-normal leading-[1.06] tracking-tight text-[#14123A] sm:text-5xl lg:text-[54px]"
          >
            Pick what you need
          </h2>
          <p className="mt-2 text-[15.5px] leading-relaxed text-[#475569]">
            Explore all of our website development packages—from quick campaign
            landing pages to full-stack web applications.
          </p>
        </div>

        {/* Balanced Single-Row Package Tabs on Desktop (Zero Uneven Wrapping) */}
        <div
          role="tablist"
          aria-label="Choose a website package"
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-7"
        >
          {SERVICES.map((s, index) => {
            const isActive = s.id === activeId;
            const isLast = index === SERVICES.length - 1;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(s.id)}
                className={`inline-flex cursor-pointer items-center justify-center rounded-xl border-[1.5px] px-3 py-2.5 text-center text-[13px] font-bold transition-all duration-150 ${
                  isLast ? 'col-span-2 sm:col-span-3 lg:col-span-1' : ''
                } ${
                  isActive
                    ? 'border-[#14123A] bg-[#14123A] text-white shadow-sm'
                    : 'border-[#1f62d1]/20 bg-white text-[#14123A] hover:border-[#1f62d1] hover:bg-[#f4f7fc]'
                }`}
              >
                <span>{s.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Rich Content & Visual Showcase Panel */}
        <div
          role="tabpanel"
          className={`mt-6 grid grid-cols-1 items-center gap-10 rounded-[28px] p-6 shadow-[0_14px_40px_rgba(20,18,58,0.05)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11 ${panel}`}
        >
          {/* Left Rich Details */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#1f62d1] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              {badge}
            </span>

            <h3 className="font-instrument mt-3 text-3xl font-normal leading-tight text-[#14123A] sm:text-[40px]">
              {title}
            </h3>

            <p className="mt-1.5 text-[15.5px] leading-relaxed text-[#475569]">
              {text}
            </p>

            {/* 2x2 Feature Highlight Cards with Colorful Gradient Icons */}
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {highlights.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-[#1f62d1]/15 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f62d1]/35 hover:shadow-sm"
                  >
                    <span
                      className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${item.shade}`}
                    >
                      <ItemIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-[14px] font-bold text-[#14123A]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-[#475569]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1f62d1] px-5 py-3 text-[14px] font-bold text-white shadow-sm transition-colors hover:bg-[#184fa9]"
              >
                <span>Compare Package Pricing</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-[#14123A] bg-white px-5 py-2.5 text-[14px] font-bold text-[#14123A] transition-colors hover:bg-[#14123A] hover:text-white"
              >
                Start Your Project
              </Link>
            </div>
          </div>

          {/* Right Framed Showcase Diagram + Bottom Highlights */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#1f62d1]/15 bg-white p-3 shadow-[0_18px_42px_rgba(20,18,58,0.08)] sm:p-4">
              <Art />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {stats.map((stat) => (
                <span
                  key={stat}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1f62d1]/20 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#14123A] shadow-2xs"
                >
                  <FiCheckCircle
                    className="h-3.5 w-3.5 text-[#1f62d1]"
                    aria-hidden="true"
                  />
                  <span>{stat}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
