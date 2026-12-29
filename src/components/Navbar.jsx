import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
import { FiChevronDown, FiChevronRight, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import { NAV_ITEMS, TOP_BAR_INFO } from '../data/navigation';
import VantageLogo from './VantageLogo';

const SOCIAL_ICONS = {
  facebook: FaFacebookF,
  twitter: FaTwitter,
  youtube: FaYoutube,
  instagram: FaInstagram,
};

/**
 * Responsive navigation bar for Vantage Business Centre.
 * Includes the top utility bar, overhanging brand badge, desktop hover mega-menus,
 * and a click/tap accordion drawer for mobile and tablet viewports.
 */
export default function Navbar({ onOpenFindOffice }) {
  const { pathname } = useLocation();
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const closeTimeoutRef = useRef(null);
  const navRef = useRef(null);

  const closeAllMenus = () => {
    setOpenDesktopMenu(null);
    setMobileMenuOpen(false);
  };

  // Close menus on Escape key or outside click
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDesktopMenu(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDesktopEnter = (id) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setOpenDesktopMenu(id);
  };

  const handleDesktopLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 120);
  };

  const toggleMobileGroup = (id) => {
    setOpenMobileGroup((prev) => (prev === id ? null : id));
  };

  const isNavItemActive = (item) => {
    if (item.to) {
      return pathname === item.to;
    }
    return item.items?.some((sub) => pathname === sub.to);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#1d5ec4] text-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-2 text-[12px] sm:px-6 lg:px-8">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${TOP_BAR_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-white"
            >
              <FaEnvelope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{TOP_BAR_INFO.email}</span>
            </a>
            <a
              href={TOP_BAR_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-white"
            >
              <FaPhoneAlt className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{TOP_BAR_INFO.phone}</span>
            </a>
            <span className="hidden items-center gap-1.5 text-white/95 md:inline-flex">
              <FaMapMarkerAlt className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{TOP_BAR_INFO.address}</span>
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {TOP_BAR_INFO.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.key];
              return (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-[#0f172a] transition-colors hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="relative bg-white shadow-[0_2px_10px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex h-[62px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="Vantage Business Centre Home"
            className="flex items-center py-1 transition-opacity hover:opacity-90"
          >
            <VantageLogo />
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-7">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.items?.length);
                const isOpen = openDesktopMenu === item.id;
                const isActive = isNavItemActive(item);

                if (!hasDropdown) {
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        className={`inline-flex items-center py-2 text-[14.5px] font-medium transition-colors ${
                          isActive
                            ? 'text-[#1d5ec4]'
                            : 'text-[#111827] hover:text-[#1d5ec4]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                const isMega = item.layout === 'mega-2';

                return (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleDesktopEnter(item.id)}
                    onMouseLeave={handleDesktopLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDesktopMenu((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      onFocus={() => handleDesktopEnter(item.id)}
                      className={`inline-flex items-center gap-1 py-2 text-[14.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d5ec4] focus-visible:ring-offset-2 rounded ${
                        isActive || isOpen
                          ? 'text-[#1d5ec4]'
                          : 'text-[#111827] hover:text-[#1d5ec4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <FiChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1d5ec4]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Hover Bridge & Dropdown Panel */}
                    <div
                      className={`absolute left-1/2 top-full z-30 -translate-x-1/2 pt-3 transition-all duration-200 ease-out ${
                        isOpen
                          ? 'visible translate-y-0 opacity-100'
                          : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
                      }`}
                    >
                      <div
                        className={`rounded-xl border border-slate-200/90 bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.12)] ${
                          isMega ? 'w-[540px]' : 'w-[320px]'
                        }`}
                      >
                        <div
                          className={`grid gap-1.5 ${
                            isMega ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {item.items.map((subItem, subIndex) => {
                            const SubIcon = subItem.icon;
                            const isSubActive = pathname === subItem.to;
                            const isOddLastMegaItem =
                              isMega &&
                              item.items.length % 2 === 1 &&
                              subIndex === item.items.length - 1;
                            return (
                              <Link
                                key={subItem.to}
                                to={subItem.to}
                                onClick={closeAllMenus}
                                className={`group flex items-start gap-3 rounded-lg p-2.5 transition-colors ${
                                  isOddLastMegaItem ? 'col-span-2' : ''
                                } ${
                                  isSubActive
                                    ? 'bg-[#eff6ff]'
                                    : 'hover:bg-slate-50'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${
                                    isSubActive
                                      ? 'bg-[#1d5ec4] text-white'
                                      : 'bg-[#eff6ff] text-[#1d5ec4] group-hover:bg-[#1d5ec4] group-hover:text-white'
                                  }`}
                                >
                                  <SubIcon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <div
                                    className={`text-[13.5px] font-semibold leading-tight transition-colors ${
                                      isSubActive
                                        ? 'text-[#1d5ec4]'
                                        : 'text-slate-900 group-hover:text-[#1d5ec4]'
                                    }`}
                                  >
                                    {subItem.title}
                                  </div>
                                  <p className="mt-1 text-[12px] leading-snug text-slate-500">
                                    {subItem.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTAs & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                onOpenFindOffice?.();
              }}
              className="hidden items-center gap-1.5 rounded-md border border-[#1f62d1] bg-[#eff6ff] px-4 py-2.5 text-[13.5px] font-semibold text-[#1d5ec4] transition-colors hover:bg-[#dbeafe] sm:inline-flex"
            >
              <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Find Office</span>
            </button>

            <Link
              to="/book-a-tour"
              className="hidden items-center gap-2 rounded-md bg-[#1f62d1] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#184fa9] sm:inline-flex"
            >
              <span>Book a Tour</span>
              <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#1d5ec4] lg:hidden"
            >
              {mobileMenuOpen ? (
                <FiX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FiMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        <div
          className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
            mobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="max-h-[80vh] overflow-y-auto px-4 py-4 sm:px-6"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.items?.length);
                const isExpanded = openMobileGroup === item.id;
                const isActive = isNavItemActive(item);

                if (!hasDropdown) {
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={closeAllMenus}
                        className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#eff6ff] text-[#1d5ec4]'
                            : 'text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className="rounded-lg">
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(item.id)}
                      aria-expanded={isExpanded}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                        isActive || isExpanded
                          ? 'bg-[#eff6ff]/70 text-[#1d5ec4]'
                          : 'text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      <FiChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#1d5ec4]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-200 ease-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="mt-1 space-y-1 border-l-2 border-[#1d5ec4]/20 pl-3 ml-3">
                          {item.items.map((subItem) => {
                            const SubIcon = subItem.icon;
                            const isSubActive = pathname === subItem.to;
                            return (
                              <li key={subItem.to}>
                                <Link
                                  to={subItem.to}
                                  onClick={closeAllMenus}
                                  className={`flex items-start gap-2.5 rounded-lg p-2 transition-colors ${
                                    isSubActive
                                      ? 'bg-[#eff6ff]'
                                      : 'hover:bg-slate-50'
                                  }`}
                                >
                                  <SubIcon
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1d5ec4]"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <div
                                      className={`text-[14px] font-semibold ${
                                        isSubActive
                                          ? 'text-[#1d5ec4]'
                                          : 'text-slate-900'
                                      }`}
                                    >
                                      {subItem.title}
                                    </div>
                                    <p className="text-[12px] leading-snug text-slate-500">
                                      {subItem.description}
                                    </p>
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Mobile Primary CTAs & Location */}
            <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  closeAllMenus();
                  onOpenFindOffice?.();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-[#1f62d1] bg-[#eff6ff] px-5 py-3 text-[14.5px] font-semibold text-[#1d5ec4] transition-colors hover:bg-[#dbeafe]"
              >
                <FiSearch className="h-4 w-4" aria-hidden="true" />
                <span>Find Office</span>
              </button>

              <Link
                to="/book-a-tour"
                onClick={closeAllMenus}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1f62d1] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#184fa9]"
              >
                <span>Book a Tour</span>
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-slate-500">
                <FaMapMarkerAlt className="h-3.5 w-3.5 shrink-0 text-[#1d5ec4]" aria-hidden="true" />
                <span>{TOP_BAR_INFO.address}</span>
              </p>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
