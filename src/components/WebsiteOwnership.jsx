import React from 'react';

const TAGS = [
  {
    title: 'Domain name',
    text: 'Registered to your business, with renewal notices sent to your own email.',
    color: 'bg-[#14123A] text-white',
    string: 'sm:h-14',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
  },
  {
    title: 'Hosting account',
    text: 'Opened in your name. We work inside it with access that you can remove.',
    color: 'bg-white text-[#14123A] shadow-sm',
    string: 'sm:h-28',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </>
    ),
  },
  {
    title: 'Design and code',
    text: 'The finished files transfer to you once the project is paid in full.',
    color: 'bg-[#1f62d1] text-white',
    string: 'sm:h-[78px]',
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  },
  {
    title: 'Logins and data',
    text: 'Admin access to every account we set up, including analytics and enquiries.',
    color: 'bg-white text-[#14123A] shadow-sm',
    string: 'sm:h-[136px]',
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="M11 12l9-9M16 7l3 3" />
      </>
    ),
  },
];

const SWAY = `
@media (prefers-reduced-motion: no-preference) {
  .key-tag { transform-origin: 50% 0; }
  .key-tag:hover { animation: key-tag-sway 0.9s ease-in-out; }
  @keyframes key-tag-sway { 25% { transform: rotate(2deg); } 60% { transform: rotate(-1.4deg); } }
}`;

export default function WebsiteOwnership() {
  return (
    <section
      id="website-ownership"
      aria-labelledby="website-ownership-title"
      className="bg-[#eef4ff] leading-[1.6] text-[#14123A]"
    >
      <style>{SWAY}</style>
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
        {/* Heading */}
        <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1f62d1]">
              WEBSITE OWNERSHIP
            </p>
            <h2
              id="website-ownership-title"
              className="font-instrument text-[clamp(36px,4.6vw,56px)] font-normal leading-[1.06] tracking-tight text-[#14123A]"
            >
              You paid for the website. You should hold the keys.
            </h2>
          </div>
          <div>
            <p className="text-[16.5px] leading-relaxed text-[#475569]">
              Before you hire any web developer, ask whose name goes on each
              account. At handover, these four are yours.
            </p>
          </div>
        </div>

        {/* Rail and tags */}
        <ul className="m-0 grid list-none grid-cols-1 gap-4 rounded-[5px] border-[#14123A] p-0 sm:grid-cols-2 sm:gap-[26px] sm:border-t-[10px] lg:grid-cols-4">
          {TAGS.map((tag) => (
            <li key={tag.title} className="key-tag flex flex-col items-center">
              <div
                aria-hidden="true"
                className={`hidden w-[3px] shrink-0 bg-[#14123A] sm:block ${tag.string}`}
              />
              <div
                className={`flex w-full flex-col px-[26px] pb-[26px] pt-6 [clip-path:polygon(22%_0,78%_0,100%_56px,100%_100%,0_100%,0_56px)] sm:-mt-3.5 sm:min-h-[270px] lg:min-h-[330px] ${tag.color}`}
              >
                <div
                  aria-hidden="true"
                  className="mx-auto mb-[18px] h-[22px] w-[22px] shrink-0 rounded-full bg-[#eef4ff] sm:mb-[30px]"
                />
                <svg
                  aria-hidden="true"
                  width="38"
                  height="38"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  {tag.icon}
                </svg>
                <h3 className="font-instrument mb-1.5 mt-3.5 text-[27px] font-normal leading-[1.1]">
                  {tag.title}
                </h3>
                <p className="mb-[22px] text-[15px] opacity-90">{tag.text}</p>
                <p className="mt-auto border-t-[1.5px] border-dashed border-current/35 pt-3.5 text-sm font-bold">
                  Held by: your business
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="font-instrument mt-12 max-w-[900px] text-[clamp(26px,3vw,38px)] font-normal leading-[1.2] text-[#14123A] lg:mt-16">
          If you ever change developers, your website moves with you.
        </p>
      </div>
    </section>
  );
}
