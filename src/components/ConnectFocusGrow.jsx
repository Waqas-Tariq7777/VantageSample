import React from 'react';

const BRAND_LOGOS = [
  {
    name: 'Amazon',
    render: () => (
      <svg viewBox="0 0 132 40" className="h-8 w-auto" aria-label="Amazon">
        <text
          x="8"
          y="23"
          fill="#111827"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="-0.5"
        >
          amazon
        </text>
        <path
          d="M16 28.5c19 9 47 9.5 68 1.5"
          fill="none"
          stroke="#FF9900"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M78 27l7.5 1.8-3.8 6.5"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'WeWork',
    render: () => (
      <svg viewBox="0 0 130 36" className="h-7 w-auto" aria-label="WeWork">
        <text
          x="6"
          y="25"
          fill="#111827"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="-0.4"
        >
          wework
        </text>
      </svg>
    ),
  },
  {
    name: 'Google',
    render: () => (
      <svg viewBox="0 0 120 38" className="h-7 w-auto" aria-label="Google">
        <text
          x="6"
          y="26"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="700"
          fontSize="23"
          letterSpacing="-0.5"
        >
          <tspan fill="#4285F4">G</tspan>
          <tspan fill="#EA4335">o</tspan>
          <tspan fill="#FBBC05">o</tspan>
          <tspan fill="#4285F4">g</tspan>
          <tspan fill="#34A853">l</tspan>
          <tspan fill="#EA4335">e</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Microsoft',
    render: () => (
      <svg viewBox="0 0 148 36" className="h-7 w-auto" aria-label="Microsoft">
        <rect x="4" y="6" width="10" height="10" fill="#F25022" />
        <rect x="16" y="6" width="10" height="10" fill="#7FBA00" />
        <rect x="4" y="18" width="10" height="10" fill="#00A4EF" />
        <rect x="16" y="18" width="10" height="10" fill="#FFB900" />
        <text
          x="33"
          y="23"
          fill="#5E5E5E"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="600"
          fontSize="18"
        >
          Microsoft
        </text>
      </svg>
    ),
  },
  {
    name: 'Shopify',
    render: () => (
      <svg viewBox="0 0 132 38" className="h-7 w-auto" aria-label="Shopify">
        <path
          d="M22 9.5c-.2-.5-.7-.8-1.2-.8h-2c-.3-2.3-1.8-4.2-4-4.2s-3.7 1.9-4 4.2h-2c-.5 0-1 .3-1.2.8L5 29.2c-.1.8.5 1.5 1.3 1.5h17c.8 0 1.4-.7 1.3-1.5L22 9.5z"
          fill="#95BF47"
        />
        <path
          d="M14.8 6.5c1.1 0 1.9 1 2.1 2.2h-4.2c.2-1.2 1-2.2 2.1-2.2z"
          fill="#5E8E3E"
        />
        <text
          x="32"
          y="24"
          fill="#111827"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="700"
          fontSize="19"
          letterSpacing="-0.3"
        >
          shopify
        </text>
      </svg>
    ),
  },
  {
    name: 'Slack',
    render: () => (
      <svg viewBox="0 0 118 36" className="h-7 w-auto" aria-label="Slack">
        <rect x="6" y="14" width="6" height="6" rx="3" fill="#E01E5A" />
        <rect x="14" y="14" width="12" height="6" rx="3" fill="#E01E5A" />
        <rect x="14" y="6" width="6" height="6" rx="3" fill="#36C5F0" />
        <rect x="14" y="14" width="6" height="12" rx="3" fill="#36C5F0" />
        <rect x="22" y="14" width="6" height="6" rx="3" fill="#2EB67D" />
        <rect x="10" y="22" width="12" height="6" rx="3" fill="#2EB67D" />
        <rect x="22" y="22" width="6" height="6" rx="3" fill="#ECB22E" />
        <text
          x="36"
          y="23"
          fill="#111827"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="700"
          fontSize="19"
        >
          slack
        </text>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    render: () => (
      <svg viewBox="0 0 105 36" className="h-7 w-auto" aria-label="Stripe">
        <text
          x="8"
          y="24"
          fill="#635BFF"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="-0.6"
        >
          stripe
        </text>
      </svg>
    ),
  },
  {
    name: 'Spotify',
    render: () => (
      <svg viewBox="0 0 128 36" className="h-7 w-auto" aria-label="Spotify">
        <circle cx="16" cy="18" r="11" fill="#1DB954" />
        <path
          d="M10.5 14.5c3.8-1.1 8.2-.9 11.4.8M11.3 18.2c3.1-.9 6.6-.7 9.2.7M12.1 21.7c2.4-.7 5.1-.5 7.1.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <text
          x="33"
          y="23"
          fill="#111827"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="-0.3"
        >
          Spotify
        </text>
      </svg>
    ),
  },
  {
    name: 'Partner Brand 1',
    render: () => (
      <svg
        viewBox="0 0 64 42"
        className="h-8 w-auto text-slate-500"
        aria-label="Partner brand mark 1"
      >
        <rect
          x="6"
          y="4"
          width="52"
          height="34"
          rx="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <rect
          x="13"
          y="10"
          width="38"
          height="22"
          rx="11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <rect
          x="20"
          y="16"
          width="24"
          height="10"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
        />
      </svg>
    ),
  },
  {
    name: 'Partner Brand 2',
    render: () => (
      <svg
        viewBox="0 0 44 40"
        className="h-7 w-auto text-slate-500"
        aria-label="Partner brand mark 2"
      >
        <path
          d="M6 34V6h8l16 18V6h8v28h-8L14 16v18H6z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Partner Brand 3',
    render: () => (
      <svg
        viewBox="0 0 84 36"
        className="h-6 w-auto text-slate-500"
        aria-label="Partner brand mark 3"
      >
        <path
          d="M16 28c-6 0-10-4-10-10s4-10 10-10h14c6 0 10 4 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M68 8c6 0 10 4 10 10s-4 10-10 10H54c-6 0-10-4-10-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M32 28h20"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Partner Brand 4',
    render: () => (
      <svg
        viewBox="0 0 76 36"
        className="h-6 w-auto text-slate-500"
        aria-label="Partner brand mark 4"
      >
        <polygon points="8,32 20,4 30,4 18,32" fill="currentColor" opacity="0.4" />
        <polygon points="24,32 36,4 46,4 34,32" fill="currentColor" opacity="0.7" />
        <polygon points="40,32 52,4 66,4 54,32" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Partner Brand 5',
    render: () => (
      <svg
        viewBox="0 0 112 32"
        className="h-5 w-auto text-slate-500"
        aria-label="Partner brand mark 5"
      >
        <rect
          x="2"
          y="4"
          width="24"
          height="24"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path d="M10 10v10h10" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="44" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="4" />
        <path
          d="M78 16h8v6a10 10 0 1 1-2-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="100" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
    ),
  },
  {
    name: 'Partner Brand 6',
    render: () => (
      <svg
        viewBox="0 0 48 42"
        className="h-7 w-auto text-slate-500"
        aria-label="Partner brand mark 6"
      >
        <polygon points="24,4 42,14 24,24 6,14" fill="currentColor" />
        <polyline
          points="6,21 24,31 42,21"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polyline
          points="6,28 24,38 42,28"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

/**
 * Overlapping "Connect. Focus. Grow." partner/member logo bar positioned over
 * the bottom edge of the full-screen Hero section with a smooth horizontal
 * carousel of colorful original brand logos.
 */
export default function ConnectFocusGrow({
  overlapClass = '-mt-16 sm:-mt-20',
}) {
  return (
    <section
      aria-labelledby="connect-focus-grow-heading"
      className={`relative z-20 ${overlapClass} pb-14 sm:pb-16`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-100 bg-white px-6 py-8 shadow-[0_18px_45px_rgba(15,23,42,0.10)] sm:px-10 sm:py-10">
          {/* Centered Heading & Subtitle */}
          <div className="text-center">
            <h2
              id="connect-focus-grow-heading"
              className="font-instrument text-3xl font-normal tracking-tight text-[#1f62d1] sm:text-[36px]"
            >
              Connect. Focus. Grow.
            </h2>
            <p className="mt-1.5 text-[13.5px] text-slate-600 sm:text-[14px]">
              Let us facilitate growing your business idea.
            </p>
          </div>

          {/* Horizontally Scrolling Brand Logo Carousel */}
          <div className="relative mt-8 overflow-hidden">
            {/* Soft left & right edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16"
            />

            <div className="animate-logo-marquee items-center">
              {/* Primary Track */}
              <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
                {BRAND_LOGOS.map((brand) => (
                  <div
                    key={brand.name}
                    className="flex shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105"
                  >
                    {brand.render()}
                  </div>
                ))}
              </div>

              {/* Seamless Duplicate Track for Infinite Scroll */}
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
              >
                {BRAND_LOGOS.map((brand) => (
                  <div
                    key={`${brand.name}-dup`}
                    className="flex shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105"
                  >
                    {brand.render()}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
