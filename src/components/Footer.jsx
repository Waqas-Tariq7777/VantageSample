import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationArrow,
  FaPhoneAlt,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';

const FOOTER_COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Knowledge Hub', to: '/resources/knowledge-hub' },
      { label: 'Business News & Ideas', to: '/resources/business-news' },
      { label: 'Location', to: '/contact' },
    ],
  },
  {
    title: 'Office Spaces',
    links: [
      { label: 'Small Office', to: '/office-spaces/small-offices' },
      { label: 'Private Office', to: '/office-spaces/private-offices' },
      { label: 'Team Office', to: '/office-spaces/team-offices' },
      { label: 'Short-Term Offices', to: '/office-spaces/short-term-offices' },
      { label: 'Office Pricing', to: '/office-spaces/office-space' },
    ],
  },
  {
    title: 'Workspace',
    links: [
      { label: 'Coworking Space', to: '/coworking/coworking-space' },
      { label: 'Dedicated Desk', to: '/coworking/resident-desk' },
      { label: 'Hot Desk', to: '/coworking/hot-desks' },
      { label: 'Flex Office', to: '/office-spaces/private-offices' },
      { label: 'Virtual Office', to: '/business-services/virtual-office' },
      { label: 'Meeting Rooms', to: '/business-services/meeting-rooms' },
    ],
  },
  {
    title: 'Business Solutions',
    links: [
      {
        label: 'Website Development',
        to: '/business-services/website-development',
      },
      { label: 'Digital Marketing', to: '/business-services/digital-marketing' },
      {
        label: 'Business Development Solution',
        to: '/business-services/business-development',
      },
      {
        label: 'Business Growth Strategy',
        to: '/business-services/growth-strategy',
      },
      {
        label: 'Professional Services Network',
        to: '/resources/community',
      },
    ],
  },
];

const FOOTER_SOCIALS = [
  { name: 'Facebook', href: 'https://facebook.com', icon: FaFacebookF },
  { name: 'Twitter', href: 'https://twitter.com', icon: FaTwitter },
  { name: 'YouTube', href: 'https://youtube.com', icon: FaYoutube },
  { name: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
];

/**
 * Curved black footer matching the reference layout:
 * Sweeping top-left arch, bottom-left diagonal grid texture,
 * 5-column layout (Vantage Business Centre info + 4 link columns),
 * and centered copyright bar.
 */
export default function Footer() {
  return (
    <footer className="relative bg-white pt-10 text-white">
      {/* Sweeping Top Curve into Black Footer */}
      <div className="relative overflow-hidden bg-black pt-16 pb-10 sm:pt-20">
        {/* White Top Arch Mask creating the smooth sweeping left-to-right curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-0 h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            d="M0,0 L1440,0 L1440,22 C1020,0 520,0 260,34 C110,54 40,86 0,120 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Subtle diagonal grid lines in bottom-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-64 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            transform: 'skewX(-16deg) translateX(-30px)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand Info, Contact & Socials */}
            <div className="lg:col-span-4">
              <h2 className="font-instrument text-[22px] font-normal tracking-wide text-white">
                Vantage Business Centre
              </h2>
              <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-slate-300">
                Professional coworking, private offices, dedicated desks, and
                virtual office solutions designed for entrepreneurs, startups,
                remote teams, and growing businesses.
              </p>

              <ul className="mt-6 space-y-3 text-[13px] text-slate-200">
                <li>
                  <a
                    href="tel:+12364687865"
                    className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <FaPhoneAlt className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
                    <span>(236) 468 7865</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@vantagebc.ca"
                    className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <FaEnvelope className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
                    <span>info@vantagebc.ca</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <FaLocationArrow className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
                  <span>515 West Pender St. Vancouver</span>
                </li>
              </ul>

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-5">
                {FOOTER_SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="text-white/90 transition-colors hover:text-[#60a5fa]"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Columns 2-5: Navigation Links */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <h3 className="font-instrument text-[20px] font-normal tracking-wide text-white">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="text-[12.5px] text-slate-300 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Divider & Copyright */}
          <div className="mt-12 border-t border-white/15 pt-6 text-center text-[12px] text-slate-300">
            &copy; 2026 Vantage BC. All right reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
