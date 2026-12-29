import React, { useRef, useState } from 'react';

const PROFESSIONS = {
  legal: {
    label: 'Lawyers',
    eyebrow: 'LAWYERS & LEGAL PROFESSIONALS',
    title: 'A confidential office for your legal practice',
    body: 'Clients speak more freely behind a closed door. A sole practitioner or small firm needs an enclosed office, a professional welcome, a room for signings and a reliable place to receive documents and couriers.',
    needs: [
      'Private, enclosed office',
      'Reception to greet clients',
      'Meeting room for signings',
      'Printing and scanning',
      'Mail and package handling',
      'Phone booths for calls',
    ],
    fit: 'Single Dedicated Studio',
    fitPkg: 'Signature',
    fitPrice: '$850',
    fitWhy: [
      'Private enclosed office for 1 person',
      '4 hours of meeting room access a month',
      'Reception: mail, packages and guest greeting',
      'Printing, scanning and phone booths',
    ],
    more: '#practices',
    moreLabel: 'More for professional practices →',
  },
  acct: {
    label: 'Accountants',
    eyebrow: 'ACCOUNTANTS & BOOKKEEPERS',
    title: 'An office that keeps up with tax season',
    body: 'Busy months mean early starts and late nights. You need access when you need it, secure handling of client paper, and help keeping track of filing dates, yours and your clients.',
    needs: [
      'Access after business hours',
      'Secure mail and document handling',
      'Space to meet clients',
      'Filing deadline reminders',
    ],
    fit: 'Single Flex Studio',
    fitPkg: 'Premium',
    fitPrice: '$675',
    fitWhy: [
      '24/7 access instead of business hours',
      'Mail shredding and 90-day storage',
      'Annual reminders: BC annual report, CRA deadlines',
      '4 hours of meeting room access a month',
    ],
    more: '#practices',
    moreLabel: 'More for professional practices →',
  },
  fin: {
    label: 'Financial advisors',
    eyebrow: 'FINANCIAL ADVISORS & PLANNERS',
    title: 'A private, client-ready office for your advisory practice',
    body: 'Conversations about money need privacy and a setting clients trust. A private office, a meeting room for reviews and calls answered in your business name keep your practice professional.',
    needs: [
      'A private office for client meetings',
      'Meeting rooms for reviews',
      'Calls answered in your name',
      'A professional downtown address',
    ],
    fit: 'Single Dedicated Studio',
    fitPkg: 'Premium',
    fitPrice: '$875',
    fitWhy: [
      '6 hours of meeting room access a month',
      'Call answering',
      '24/7 access',
      'Sit-stand desk',
    ],
    more: '#practices',
    moreLabel: 'More for professional practices →',
  },
  npo: {
    label: 'Non-profits & NGOs',
    eyebrow: 'NON-PROFITS, CHARITIES & NGOS',
    title: 'An affordable home for your society or NGO',
    body: 'A society needs a registered office in BC, a place for board meetings and an address funders trust, all on a budget that can change with each grant. A small private office covers all of that for one monthly price.',
    needs: [
      'A registered office address in BC',
      'Room for board meetings and AGMs',
      'Mail and donation handling',
      'One predictable monthly cost',
      'Flexible terms for funding cycles',
    ],
    fit: 'Team Dedicated Office',
    fitPkg: 'Essential',
    fitPrice: '$750',
    fitWhy: [
      'Private enclosed office for up to 2 people',
      '4 hours of meeting room access a month',
      'Premium Downtown Vancouver address',
      'Flexible office terms',
    ],
    more: '#nonprofits',
    moreLabel: 'Read more for non-profits →',
  },
  intl: {
    label: 'Non-resident companies',
    eyebrow: 'NON-RESIDENT & INTERNATIONAL COMPANIES',
    title: 'Your Canadian address, answered and staffed',
    body: 'When your head office is in another country, your Vancouver office has to work while you are asleep. Calls answered in your company name, mail scanned and forwarded, and a desk when your team visits.',
    needs: [
      'A real street address, not a PO box',
      'Calls answered in your company name',
      'Mail scanning and forwarding',
      'A desk when your team flies in',
    ],
    fit: 'Single Flex Studio',
    fitPkg: 'Premium',
    fitPrice: '$675',
    fitWhy: [
      'Live receptionist with message forwarding abroad',
      '2 coworking days a month',
      'Mail shredding and 90-day storage',
      'BC annual report and CRA reminders',
    ],
    more: '#international',
    moreLabel: 'Read more for international companies →',
  },
  mining: {
    label: 'Mining companies',
    eyebrow: 'MINING & EXPLORATION COMPANIES',
    title: 'A downtown head office for a lean corporate team',
    body: 'Your projects are far away, but your board, investors and advisors are in Vancouver. A team office near the financial district gives your corporate team a professional base with room to grow.',
    needs: [
      'A head office for a small team',
      'Board and investor meeting rooms',
      'Access across time zones',
      'Room to grow as projects advance',
    ],
    fit: 'Team Dedicated Office',
    fitPkg: 'Premium',
    fitPrice: '$1,500',
    fitWhy: [
      'Spacious private office for up to 4 people',
      '8 hours of meeting room access a month',
      '24/7 access',
      'Option to move to a larger office',
    ],
    more: '#mining',
    moreLabel: 'Read more for mining companies →',
  },
  consult: {
    label: 'Consultants',
    eyebrow: 'CONSULTANTS & SOLO PROFESSIONALS',
    title: 'A compact private office that looks the part',
    body: 'You need a quiet place to focus and a professional address for clients, without paying for space you do not use.',
    needs: [
      'A quiet private office',
      'A premium business address',
      'Mail receiving with alerts',
      'Monthly terms',
    ],
    fit: 'Single Flex Studio',
    fitPkg: 'Essential',
    fitPrice: '$550',
    fitWhy: [
      'Compact private office for 1–2 professionals',
      'Premium street address (not a PO box)',
      'Mail and parcel receiving with email alerts',
      'Flexible month-to-month terms',
    ],
    more: '#sizes',
    moreLabel: 'See all office sizes →',
  },
  therapy: {
    label: 'Therapists',
    eyebrow: 'THERAPISTS & COUNSELLORS',
    title: 'A quiet enclosed room for one-to-one sessions',
    body: 'Clients need to feel at ease from the moment they arrive. A private enclosed office in a secure building gives your sessions the calm they need.',
    needs: [
      'A private enclosed room',
      'A calm, secure building',
      'A lounge for clients to wait',
      'Predictable monthly cost',
    ],
    fit: 'Single Dedicated Studio',
    fitPkg: 'Essential',
    fitPrice: '$750',
    fitWhy: [
      'Private enclosed office for 1 person',
      '2 hours of meeting room access a month',
      'Lounge and common areas',
      'CCTV and building security',
    ],
    more: '#sizes',
    moreLabel: 'See all office sizes →',
  },
};

const ORDER = [
  'legal',
  'acct',
  'fin',
  'npo',
  'intl',
  'mining',
  'consult',
  'therapy',
];

function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 h-[18px] w-[18px] shrink-0 text-[#1E5FD8]"
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function WhoWorksHere({
  initial = 'legal',
  active: controlledActive,
  onChange,
}) {
  const [internalActive, setInternalActive] = useState(initial);
  const active = controlledActive ?? internalActive;
  const setActive = (nextId) => {
    if (onChange) {
      onChange(nextId);
    } else {
      setInternalActive(nextId);
    }
  };
  const tabRefs = useRef({});
  const current = PROFESSIONS[active] || PROFESSIONS.legal;

  const onKeyDown = (event) => {
    const i = ORDER.indexOf(active);
    const next = {
      ArrowRight: (i + 1) % ORDER.length,
      ArrowLeft: (i - 1 + ORDER.length) % ORDER.length,
      Home: 0,
      End: ORDER.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(ORDER[next]);
    tabRefs.current[ORDER[next]]?.focus();
  };

  return (
    <section
      id="who"
      className="scroll-mt-24 bg-white leading-normal text-[#0B1F3F]"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:pb-24">
        <div className="mx-auto mb-9 max-w-[780px] text-center">
          <p className="mb-3 text-[13px] font-extrabold tracking-[.14em] text-[#1E5FD8]">
            WHO WORKS HERE
          </p>
          <h2 className="font-instrument mb-3.5 text-3xl font-normal leading-[1.14] tracking-[-.01em] sm:text-[42px]">
            Find the private office that suits your work
          </h2>
          <p className="text-lg leading-relaxed text-[#45526A]">
            Pick your profession to see what people in your field usually need,
            and the office setup we suggest.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Profession"
          onKeyDown={onKeyDown}
          className="mb-8 flex flex-wrap justify-center gap-2.5"
        >
          {ORDER.map((id) => {
            const selected = id === active;
            return (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={selected}
                aria-controls="profession-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(id)}
                className={`min-h-[44px] cursor-pointer rounded-full border-[1.5px] border-solid px-[18px] py-2.5 text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5FD8] ${
                  selected
                    ? 'border-[#0B1F3F] bg-[#0B1F3F] text-white'
                    : 'border-[#D3DCEB] bg-white text-[#0B1F3F] hover:border-[#1E5FD8]'
                }`}
              >
                {PROFESSIONS[id].label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="profession-panel"
          aria-labelledby={`tab-${active}`}
          className="flex flex-col gap-10 rounded-[26px] bg-[#F4F7FC] p-6 sm:p-10 lg:flex-row lg:items-start"
        >
          <div className="min-w-0 flex-1">
            <p className="mb-3 text-[13px] font-extrabold tracking-[.14em] text-[#1E5FD8]">
              {current.eyebrow}
            </p>
            <h3 className="font-instrument mb-3.5 text-2xl font-normal leading-tight sm:text-[32px]">
              {current.title}
            </h3>
            <p className="mb-6 text-[17px] leading-relaxed text-[#45526A]">
              {current.body}
            </p>
            <p className="mb-3 text-sm font-extrabold tracking-[.1em] text-[#55627A]">
              WHAT YOU USUALLY NEED
            </p>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 sm:grid-cols-2">
              {current.needs.map((need) => (
                <li key={need} className="flex items-start gap-2.5 text-[15.5px]">
                  <Check />
                  <span>{need}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-[20px] border-[1.5px] border-solid border-[#1E5FD8] bg-white p-7 lg:w-[400px] lg:shrink-0">
            <p className="text-[13px] font-extrabold tracking-[.12em] text-[#1E5FD8]">
              OUR SUGGESTED SETUP
            </p>
            <p className="mb-0.5 mt-2 text-[23px] font-extrabold">
              {current.fit}
            </p>
            <p className="mb-5 text-[15px] text-[#45526A]">
              {current.fitPkg} package · from {current.fitPrice}/month
            </p>
            <ul className="mb-6 flex list-none flex-col gap-2.5 p-0">
              {current.fitWhy.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-[15px]">
                  <Check />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <a
              href="#enquire"
              className="block rounded-xl bg-[#1E5FD8] p-4 text-center font-extrabold text-white no-underline hover:bg-[#1449AE]"
            >
              Book This Setup
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
