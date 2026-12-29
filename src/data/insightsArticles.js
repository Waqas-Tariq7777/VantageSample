import photoOne from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import photoTwo from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import photoThree from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

export const KNOWLEDGE_HUB_CATEGORIES = [
  { id: 'all', label: 'All guides' },
  { id: 'npo', label: 'Non-Profits & NGOs' },
  { id: 'intl', label: 'International' },
  { id: 'mining', label: 'Mining' },
  { id: 'legal', label: 'Legal' },
  { id: 'finance', label: 'Accounting & Finance' },
  { id: 'small', label: 'Startups & Consultants' },
  { id: 'workspace', label: 'Workspace Guides' },
];

export const KNOWLEDGE_HUB_ARTICLES = [
  {
    slug: 'coworking-vs-private-office-which-workspace-is-right',
    sectionKey: 'knowledgeHub',
    title:
      'Coworking vs Private Office: Which Workspace Is Right for Your Business?',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Compare privacy, cost, focus and flexibility before you choose where to work.',
    date: 'May 30, 2026',
    readTime: '5 min read',
    image: photoOne,
    sections: [
      {
        heading: 'How to weigh privacy against flexibility',
        paragraphs: [
          'Choosing between a coworking desk and a private enclosed office comes down to how you spend your workday. If you thrive in a shared lounge and mostly take occasional calls, a Flex Desk or Resident Desk keeps your monthly cost low while giving you a Downtown Vancouver base.',
          'Once client confidentiality, frequent video calls, or a growing team enter the picture, a private office quickly pays for itself in focus and professionalism.',
        ],
      },
      {
        heading: 'Key differences at a glance',
        paragraphs: [
          'At Vantage Business Centre, both options run on flexible monthly terms with high-speed internet, kitchen access, and West Pender Street amenities included.',
        ],
        bullets: [
          'Coworking Desks: Ideal for solo professionals who want community and lower monthly overhead.',
          'Private Studios: Best for confidential client meetings, document security, and uninterrupted focus.',
          'Upgrade Path: Start with a desk and transition into a private or team office without changing your address.',
        ],
      },
    ],
  },
  {
    slug: 'registered-office-for-a-bc-society-what-non-profits-need',
    sectionKey: 'knowledgeHub',
    title:
      'Registered Office for a BC Society: What Non-Profits Need to Know',
    category: 'npo',
    categoryLabel: 'Non-Profits & NGOs',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'The address your society must keep, and the records that live there.',
    date: 'New guide',
    readTime: '6 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Why a staffed street address matters for BC societies',
        paragraphs: [
          'Every society incorporated in British Columbia must maintain a registered office with a physical BC delivery address where official notices and records can be delivered to a society representative.',
          'Using a residential address exposes directors’ personal information and complicates mail handling when board members rotate. A staffed downtown office keeps your society’s records accessible and compliant.',
        ],
      },
      {
        heading: 'What to look for in a non-profit office',
        paragraphs: [
          'Beyond compliance, non-profits benefit from predictable monthly budgeting and on-site meeting rooms for board meetings and AGMs.',
        ],
        bullets: [
          'Physical street address on West Pender Street (not a PO box).',
          'Reception staff available during business hours to receive couriers and notices.',
          'Included meeting room hours for board, committee, and volunteer sessions.',
        ],
      },
    ],
  },
  {
    slug: 'expanding-to-canada-setting-up-vancouver-presence',
    sectionKey: 'knowledgeHub',
    title: 'Expanding to Canada: Setting Up a Vancouver Presence From Abroad',
    category: 'intl',
    categoryLabel: 'International',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'Address, registration, mail and phone: what to plan before you arrive.',
    date: 'New guide',
    readTime: '7 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Establishing a real Canadian footprint before hiring locally',
        paragraphs: [
          'Foreign companies entering British Columbia often need an extraprovincial registration, a local street address, and someone answering calls during Pacific business hours long before a full team relocates.',
          'A virtual or flex studio setup gives your international entity an immediate, credible presence near Vancouver’s financial core.',
        ],
      },
      {
        heading: 'Essential checklist for non-resident companies',
        paragraphs: [
          'Coordinate your address, mail forwarding, and local phone answering in one place so filings and client inquiries never slip between time zones.',
        ],
        bullets: [
          'Local Vancouver street address for registration and banking correspondence.',
          'Live call answering in your company name with messages forwarded abroad.',
          'Mail scanning, forwarding, and short-term desk access when executives visit.',
        ],
      },
    ],
  },
  {
    slug: 'why-junior-mining-companies-keep-head-office-in-vancouver',
    sectionKey: 'knowledgeHub',
    title: 'Why Junior Mining Companies Keep a Head Office in Vancouver',
    category: 'mining',
    categoryLabel: 'Mining',
    badgeClass: 'bg-[#f4ebe1] text-[#8a5220]',
    excerpt:
      'Investors, advisors and boards: what a downtown base does for a lean team.',
    date: 'New guide',
    readTime: '5 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Staying close to capital markets while operations run remotely',
        paragraphs: [
          'More than 1,000 exploration and mining companies are headquartered in Vancouver alongside geologists, securities lawyers, auditors, and institutional investors.',
          'Even when project sites are thousands of kilometres away, having a lean downtown office near the financial district keeps board meetings, investor briefings, and regulatory filings effortless.',
        ],
      },
      {
        heading: 'Why flexible team offices fit exploration cycles',
        paragraphs: [
          'Resource companies scale up and down around drilling seasons and financing rounds. Flexible monthly terms avoid locking capital into oversized long-term leases.',
        ],
        bullets: [
          '24/7 access for calls with international project sites across time zones.',
          'Boardroom hours for AGM prep, investor presentations, and auditor reviews.',
          'Room to expand from 2 to 4+ seats as projects advance.',
        ],
      },
    ],
  },
  {
    slug: 'confidential-client-meetings-office-checklist-for-lawyers',
    sectionKey: 'knowledgeHub',
    title: 'Confidential Client Meetings: An Office Checklist for Lawyers',
    category: 'legal',
    categoryLabel: 'Legal',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Privacy, reception and document handling for a small legal practice.',
    date: 'New guide',
    readTime: '5 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Protecting client privilege in a flexible office',
        paragraphs: [
          'Solo practitioners, notaries, and boutique law firms need more than a quiet desk. Clients expect a closed door for sensitive conversations, a polished reception welcome, and reliable courier handling for original documents.',
        ],
      },
      {
        heading: 'What every legal workspace should include',
        paragraphs: [
          'Look for an enclosed private studio paired with bookable meeting rooms for signings, discoveries, and mediations.',
        ],
        bullets: [
          'Lockable, enclosed private office for confidential client calls and files.',
          'Staffed reception to greet clients and sign for legal couriers.',
          'On-site printing, scanning, and private meeting rooms for document signings.',
        ],
      },
    ],
  },
  {
    slug: 'tax-season-office-setup-for-accountants-and-advisors',
    sectionKey: 'knowledgeHub',
    title: 'Tax Season Office Setup for Accountants and Advisors',
    category: 'finance',
    categoryLabel: 'Accounting & Finance',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Access hours, client rooms and secure mail when the busy months arrive.',
    date: 'New guide',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Built for early mornings and late evenings in March and April',
        paragraphs: [
          'Accounting practices and financial advisors experience sharp seasonal peaks. Having 24/7 building access, secure mail handling, and extra meeting room capacity ensures client reviews stay smooth during tax season.',
        ],
      },
      {
        heading: 'Operational details that save time',
        paragraphs: [
          'Centralizing client drop-offs and document security lets you focus on advisory work rather than office logistics.',
        ],
        bullets: [
          '24/7 access on Premium plans for late-night tax preparation.',
          'Secure mail storage and shredding options for sensitive financial records.',
          'Private meeting rooms for annual reviews and client onboarding.',
        ],
      },
    ],
  },
  {
    slug: 'how-a-virtual-office-helps-build-professional-presence',
    sectionKey: 'knowledgeHub',
    title:
      'How a Virtual Office Can Help Your Business Build a Professional Presence',
    category: 'small',
    categoryLabel: 'Startups & Consultants',
    badgeClass: 'bg-[#fde9ee] text-[#b42348]',
    excerpt: 'A downtown address and mail handling without renting a room.',
    date: 'May 30, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Establish credibility from day one',
        paragraphs: [
          'For remote consultants, freelancers, and early-stage startups, renting a full-time office before you need one can drain cash. A Virtual Office gives you a Downtown Vancouver street address on West Pender Street for your website, invoices, and corporate filings.',
        ],
      },
      {
        heading: 'When to add meeting room access',
        paragraphs: [
          'Whenever you need to host a client in person, you can book a professional meeting room by the hour without paying for unused square footage.',
        ],
      },
    ],
  },
  {
    slug: '7-benefits-of-choosing-a-downtown-vancouver-office-location',
    sectionKey: 'knowledgeHub',
    title: '7 Benefits of Choosing a Downtown Vancouver Office Location',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Transit, client access and the neighbours that come with a central address.',
    date: 'May 30, 2026',
    readTime: '5 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Why West Pender Street near Waterfront Station works',
        paragraphs: [
          'Location shapes how easily clients visit and how smoothly your team commutes. Being steps from SkyTrain, SeaBus, and West Coast Express connects your office to every corner of Metro Vancouver.',
        ],
      },
      {
        heading: 'Proximity to banking, legal, and dining amenities',
        paragraphs: [
          'Working in the downtown core puts major banks, registries, coffee shops, and client lunch spots within a five-minute walk.',
        ],
      },
    ],
  },
  {
    slug: 'why-flexible-office-space-is-the-future-of-business-in-vancouver',
    sectionKey: 'knowledgeHub',
    title: 'Why Flexible Office Space Is the Future of Business in Vancouver',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Why more teams choose monthly terms over long commercial leases.',
    date: 'May 30, 2026',
    readTime: '5 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Moving past multi-year commercial lease lock-in',
        paragraphs: [
          'Traditional commercial leases demand five-year commitments, legal reviews, furniture purchases, and separate utility contracts. Flexible office space bundles everything into one transparent monthly rate.',
        ],
      },
      {
        heading: 'Scale up or down as your business evolves',
        paragraphs: [
          'Start with a Virtual Office or Flex Desk, move into a Single Studio, and upgrade to a Team Office as you hire—all at the same Downtown Vancouver address.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-between-flex-desk-and-resident-desk-in-vancouver',
    sectionKey: 'knowledgeHub',
    title: 'Choosing Between a Flex Desk and a Resident Desk in Vancouver',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'How many days you work on site determines which coworking plan fits best.',
    date: 'May 24, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Matching your desk plan to your weekly schedule',
        paragraphs: [
          'If you split your week between home and downtown 1–3 days a week, a Flex Desk ($289/month) keeps your costs lean. If you come in 4–5 days a week and want your own dedicated desk, Resident Desk ($375/month) gives you a consistent setup every day.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-included-in-a-serviced-private-office-at-vantage',
    sectionKey: 'knowledgeHub',
    title: 'What Is Included in a Serviced Private Office at Vantage?',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Furniture, internet, kitchen, mail handling and front desk support explained.',
    date: 'May 20, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Everything ready from day one',
        paragraphs: [
          'Every serviced office at Vantage Business Centre comes furnished with ergonomic seating, high-speed internet, shared kitchen and lounge access, and friendly front desk support—with no hidden utility bills.',
        ],
      },
    ],
  },
  {
    slug: 'mail-forwarding-and-parcel-handling-for-remote-teams',
    sectionKey: 'knowledgeHub',
    title: 'Mail Forwarding and Parcel Handling for Remote Teams in BC',
    category: 'intl',
    categoryLabel: 'International',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'How email alerts, mail scanning, and 90-day storage keep remote companies connected.',
    date: 'May 18, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Never miss an important courier or government notice',
        paragraphs: [
          'Whether your team works across Canada or overseas, our front desk receives mail and packages, sends prompt email notifications, and supports scanning or forwarding on eligible plans.',
        ],
      },
    ],
  },
  {
    slug: 'budgeting-office-space-for-grant-funded-non-profits',
    sectionKey: 'knowledgeHub',
    title: 'Budgeting Office Space for Grant-Funded Non-Profits',
    category: 'npo',
    categoryLabel: 'Non-Profits & NGOs',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'Predictable monthly pricing without multi-year lease risk between grant cycles.',
    date: 'May 15, 2026',
    readTime: '5 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Aligning workspace commitments with grant timelines',
        paragraphs: [
          'Non-profits often manage multi-month or annual funding cycles. Month-to-month office plans let your organization stay nimble while maintaining a trusted downtown address for funders and community partners.',
        ],
      },
    ],
  },
  {
    slug: 'hosting-board-and-investor-meetings-downtown-vancouver',
    sectionKey: 'knowledgeHub',
    title: 'Hosting Board and Investor Meetings in Downtown Vancouver',
    category: 'mining',
    categoryLabel: 'Mining',
    badgeClass: 'bg-[#f4ebe1] text-[#8a5220]',
    excerpt:
      'Why proximity to Waterfront Station and equipped meeting rooms matters on presentation day.',
    date: 'May 12, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Make investor visits effortless',
        paragraphs: [
          'Having bookable meeting rooms right inside your office building means analysts, board members, and legal counsel can step off the SkyTrain and walk straight into a prepared room.',
        ],
      },
    ],
  },
  {
    slug: 'how-solo-consultants-upgrade-from-home-office-to-studio',
    sectionKey: 'knowledgeHub',
    title: 'How Solo Consultants Upgrade From a Home Office to a Studio',
    category: 'small',
    categoryLabel: 'Startups & Consultants',
    badgeClass: 'bg-[#fde9ee] text-[#b42348]',
    excerpt:
      'Knowing when distractions at home cost more than a compact private office.',
    date: 'May 10, 2026',
    readTime: '5 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Separating client work from home life',
        paragraphs: [
          'When back-to-back client calls and household distractions eat into billable hours, a Single Flex Studio ($550/month) or Single Dedicated Studio ($750/month) restores deep focus and work-life boundaries.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-your-first-office-tour-on-west-pender',
    sectionKey: 'knowledgeHub',
    title: 'Preparing for Your First Office Tour on West Pender Street',
    category: 'workspace',
    categoryLabel: 'Workspace Guides',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Five quick questions to bring to your tour so you pick the right room on the spot.',
    date: 'May 8, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'What to check during your walkthrough',
        paragraphs: [
          'Think about how many days a week you will be on site, how often you host clients in person, and whether you need 24/7 access or extra meeting room hours.',
        ],
      },
    ],
  },
  {
    slug: 'why-financial-advisors-need-a-closed-door-office',
    sectionKey: 'knowledgeHub',
    title:
      'Why Financial Advisors Need a Closed-Door Office for Client Reviews',
    category: 'finance',
    categoryLabel: 'Accounting & Finance',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Privacy, acoustic comfort, and a downtown address that reinforces client trust.',
    date: 'May 5, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Trust begins with the room you meet in',
        paragraphs: [
          'Clients discussing retirement, estate planning, or corporate wealth expect privacy. An enclosed office paired with reception greeting creates a calm, trustworthy experience.',
        ],
      },
    ],
  },
  {
    slug: 'notaries-and-paralegals-setting-up-a-downtown-base',
    sectionKey: 'knowledgeHub',
    title: 'Notaries and Paralegals: Setting Up a Downtown Signing Base',
    category: 'legal',
    categoryLabel: 'Legal',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Accessible transit, reception support, and private rooms for document signings.',
    date: 'May 2, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Convenience for clients coming from across Metro Vancouver',
        paragraphs: [
          'Located steps from Waterfront Station, Vantage Business Centre makes it easy for clients to stop by for notarizations, affidavits, and closing signings.',
        ],
      },
    ],
  },
];

export const BUSINESS_NEWS_CATEGORIES = [
  { id: 'all', label: 'All news' },
  { id: 'market', label: 'Market Trends' },
  { id: 'realestate', label: 'Commercial Real Estate' },
  { id: 'economy', label: 'Local Economy' },
  { id: 'policy', label: 'Policy & Filings' },
  { id: 'expansion', label: 'Expansion & Trade' },
];

export const BUSINESS_NEWS_ARTICLES = [
  {
    slug: 'vancouver-hybrid-office-demand-rises-west-pender',
    sectionKey: 'businessNews',
    title:
      'Flexible Private Office Demand Climbs Along West Pender Street Corridor',
    category: 'market',
    categoryLabel: 'Market Trends',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Boutique firms and regional teams continue shifting away from 5-year commercial leases toward monthly serviced suites.',
    date: 'June 12, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Why downtown businesses are prioritizing term flexibility',
        paragraphs: [
          'Across Downtown Vancouver, advisory firms, tech teams, and non-profits are opting for turnkey monthly offices near Waterfront Station rather than committing capital to multi-year build-outs.',
          'Shorter commitments allow leadership teams to expand headcount gradually while keeping a prestigious central business address.',
        ],
      },
    ],
  },
  {
    slug: 'waterfront-transit-hub-boosts-downtown-commute-appeal',
    sectionKey: 'businessNews',
    title:
      'Waterfront Station Connectivity Drives Downtown Workspace Leasing Activity',
    category: 'realestate',
    categoryLabel: 'Commercial Real Estate',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Employers choosing transit-adjacent offices report stronger in-person attendance and easier client meetings.',
    date: 'June 9, 2026',
    readTime: '5 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Transit access remains the top site-selection factor',
        paragraphs: [
          'With SkyTrain, SeaBus, and West Coast Express converging at Waterfront Station, West Pender Street offices remain among the most accessible addresses in Metro Vancouver.',
        ],
      },
    ],
  },
  {
    slug: 'bc-registry-digital-filing-updates-for-societies',
    sectionKey: 'businessNews',
    title:
      'BC Registry Updates: What Incorporated Companies and Societies Should Watch',
    category: 'policy',
    categoryLabel: 'Policy & Filings',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Key reminders on maintaining an accurate BC registered office address and timely annual report filings.',
    date: 'June 5, 2026',
    readTime: '5 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Keeping corporate records current in British Columbia',
        paragraphs: [
          'BC corporations and societies must maintain an up-to-date physical delivery address for official correspondence and annual filings. Missed notices can lead to administrative penalties or dissolution.',
        ],
      },
    ],
  },
  {
    slug: 'international-firms-opening-pacific-rim-offices-in-vancouver',
    sectionKey: 'businessNews',
    title:
      'Pacific Rim & European Firms Expand Canadian Desks in Downtown Vancouver',
    category: 'expansion',
    categoryLabel: 'Expansion & Trade',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'Cross-border companies are starting with virtual offices and small team suites to test the Canadian market.',
    date: 'June 2, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Low-risk market entry for overseas teams',
        paragraphs: [
          'Companies based in the UK, Australia, and the US increasingly establish a Vancouver foothold with live call answering and a West Pender street address before hiring full-time local staff.',
        ],
      },
    ],
  },
  {
    slug: 'vancouver-mining-investment-forum-brings-boards-downtown',
    sectionKey: 'businessNews',
    title:
      'Resource Sector Meetings Surge Ahead of Summer Exploration Season',
    category: 'economy',
    categoryLabel: 'Local Economy',
    badgeClass: 'bg-[#f4ebe1] text-[#8a5220]',
    excerpt:
      'Junior mining executives and institutional investors pack downtown boardrooms for financing and project reviews.',
    date: 'May 29, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Vancouver’s role as a global mining finance hub',
        paragraphs: [
          'Ahead of summer field programs, exploration teams rely on private downtown offices and bookable boardrooms near the financial district to host geologists, legal counsel, and investors.',
        ],
      },
    ],
  },
  {
    slug: 'small-business-overhead-report-serviced-vs-traditional',
    sectionKey: 'businessNews',
    title:
      '2026 Small Business Cost Watch: Bundled Offices Beat Separate Utility Bills',
    category: 'market',
    categoryLabel: 'Market Trends',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Predictable all-in monthly pricing helps founders avoid surprise fit-out, internet, and maintenance expenses.',
    date: 'May 25, 2026',
    readTime: '5 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Eliminating hidden commercial lease add-ons',
        paragraphs: [
          'When comparing base rent to total occupancy cost, furniture, high-speed internet, reception, and cleaning can add 30–40% to a traditional lease—making bundled serviced offices far easier to forecast.',
        ],
      },
    ],
  },
  {
    slug: 'downtown-vancouver-tech-consultancies-adopt-flex-studios',
    sectionKey: 'businessNews',
    title:
      'Boutique Tech & AI Consultancies Choose Enclosed Studios for Client Sprints',
    category: 'market',
    categoryLabel: 'Market Trends',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Small engineering and product teams trade open-plan noise for quiet 2–4 person offices.',
    date: 'May 22, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Focused collaboration without full-floor overhead',
        paragraphs: [
          'Compact team suites give 2–4 person product teams a dedicated room for architecture reviews and client demos while retaining access to shared lounges and meeting rooms.',
        ],
      },
    ],
  },
  {
    slug: 'vancouver-non-profit-sector-seeks-cost-predictability',
    sectionKey: 'businessNews',
    title:
      'BC Non-Profits Prioritize Flexible Space Amid Shifting Grant Cycles',
    category: 'economy',
    categoryLabel: 'Local Economy',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'Charities and NGOs avoid long-term real estate risk while keeping a central public-facing address.',
    date: 'May 19, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Stretching donor dollars further',
        paragraphs: [
          'Month-to-month private offices and virtual address plans allow non-profits to direct more funding toward community programs while maintaining compliant BC registered offices.',
        ],
      },
    ],
  },
  {
    slug: 'legal-and-tax-firms-expand-downtown-client-meeting-capacity',
    sectionKey: 'businessNews',
    title:
      'Independent Legal & Tax Practices Add Hourly Meeting Rooms for Peak Months',
    category: 'market',
    categoryLabel: 'Market Trends',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'On-demand boardrooms let solo practitioners host multi-party signings without paying for idle space year-round.',
    date: 'May 16, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Paying only for the meeting space you use',
        paragraphs: [
          'Pairing a single private studio with $35/hour meeting room access lets practitioners scale client capacity effortlessly during busy filing or closing weeks.',
        ],
      },
    ],
  },
  {
    slug: 'west-pender-business-corridor-dining-and-client-amenities',
    sectionKey: 'businessNews',
    title:
      'West Pender Corridor Continues Attracting Professional Services Tenants',
    category: 'realestate',
    categoryLabel: 'Commercial Real Estate',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Walkability to banks, courts, cafés, and transit keeps West Pender a top downtown address.',
    date: 'May 13, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'A central address that works for clients and staff',
        paragraphs: [
          'West Pender Street sits at the crossroads of Vancouver’s financial, legal, and Gastown creative districts, making it effortless to host clients throughout the day.',
        ],
      },
    ],
  },
  {
    slug: 'cross-border-remote-hiring-trends-in-british-columbia',
    sectionKey: 'businessNews',
    title:
      'Cross-Border Companies Turn to Vancouver Hubs for Local Hybrid Staff',
    category: 'expansion',
    categoryLabel: 'Expansion & Trade',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'US and international employers rent single private offices so remote hires have a productive downtown base.',
    date: 'May 10, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Supporting remote employees with a real local office',
        paragraphs: [
          'Providing a dedicated desk or studio in Downtown Vancouver improves retention and gives distributed employees a professional place to collaborate.',
        ],
      },
    ],
  },
  {
    slug: 'cra-and-bc-annual-filing-calendar-reminders-for-founders',
    sectionKey: 'businessNews',
    title:
      'Mid-Year Compliance Check: CRA & BC Annual Filing Milestones for Businesses',
    category: 'policy',
    categoryLabel: 'Policy & Filings',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Why timely mail handling and annual reminder services help growing companies stay ahead of deadlines.',
    date: 'May 7, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Stay ahead of corporate and tax correspondence',
        paragraphs: [
          'Reliable mail alerts and structured deadline reminders ensure founders never miss time-sensitive notices from BC Registries or the CRA.',
        ],
      },
    ],
  },
  {
    slug: 'green-commuting-and-bike-friendly-offices-downtown',
    sectionKey: 'businessNews',
    title:
      'Transit-First Office Choices Cut Commute Times for Metro Vancouver Teams',
    category: 'economy',
    categoryLabel: 'Local Economy',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'Proximity to SkyTrain and SeaBus helps teams commute from North Shore, Burnaby, and Richmond in under 30 minutes.',
    date: 'May 4, 2026',
    readTime: '3 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Connecting every corner of Metro Vancouver',
        paragraphs: [
          'Choosing an office near Waterfront Station removes parking headaches and makes in-person team days practical for staff across the region.',
        ],
      },
    ],
  },
  {
    slug: 'turnkey-offices-accelerate-new-practice-launches',
    sectionKey: 'businessNews',
    title:
      'New Practices Launch Faster With Furnished, Move-In-Ready Downtown Suites',
    category: 'realestate',
    categoryLabel: 'Commercial Real Estate',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Consultants and advisors skip months of build-out delays by moving directly into equipped studios.',
    date: 'May 1, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'From inquiry to your first client meeting in days',
        paragraphs: [
          'Instead of waiting months for furniture, cabling, and internet installation, turnkey offices let new practices open their doors immediately.',
        ],
      },
    ],
  },
  {
    slug: 'vancouver-advisory-sector-leans-into-private-call-booths',
    sectionKey: 'businessNews',
    title:
      'Acoustic Privacy Ranks #1 for Downtown Coworking & Studio Members',
    category: 'market',
    categoryLabel: 'Market Trends',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Surveyed professionals cite enclosed rooms and phone booths as the biggest productivity upgrade over coffee shops.',
    date: 'April 28, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Why quiet focus drives member retention',
        paragraphs: [
          'Back-to-back video calls require dependable acoustics and fast internet—two essentials built into Vantage’s studio and coworking floors.',
        ],
      },
    ],
  },
  {
    slug: 'foreign-direct-investment-west-coast-hub-report',
    sectionKey: 'businessNews',
    title:
      'Why Overseas Founders Pick Vancouver as Their North American Launchpad',
    category: 'expansion',
    categoryLabel: 'Expansion & Trade',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'Time-zone alignment, talent access, and flexible office infrastructure attract international subsidiaries.',
    date: 'April 24, 2026',
    readTime: '5 min read',
    image: photoThree,
    sections: [
      {
        heading: 'A practical gateway to North American markets',
        paragraphs: [
          'With strong ties to Asia-Pacific and European markets, Vancouver continues to attract subsidiaries seeking an agile, cost-effective Canadian headquarters.',
        ],
      },
    ],
  },
];

export const COMMUNITY_CATEGORIES = [
  { id: 'all', label: 'All stories' },
  { id: 'spotlights', label: 'Member Spotlights' },
  { id: 'events', label: 'Networking & Events' },
  { id: 'founders', label: 'Founder Journeys' },
  { id: 'nonprofit', label: 'Non-Profit Impact' },
  { id: 'shared', label: 'Shared Knowledge' },
];

export const COMMUNITY_ARTICLES = [
  {
    slug: 'member-spotlight-how-boutique-law-practice-grew-at-vantage',
    sectionKey: 'community',
    title:
      'Member Spotlight: How a Solo Immigration Practice Grew Into a Team Suite',
    category: 'spotlights',
    categoryLabel: 'Member Spotlights',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Starting with a Single Flex Studio and scaling into a 3-person office without changing client address.',
    date: 'June 11, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Growing without disrupting client trust',
        paragraphs: [
          'When an independent immigration practice joined Vantage on West Pender Street, keeping the exact same street address as the team grew from one to three was essential for ongoing client files.',
          'Transitioning from a studio into a Team Dedicated Office happened over a single weekend.',
        ],
      },
    ],
  },
  {
    slug: 'monthly-founders-coffee-morning-on-west-pender',
    sectionKey: 'community',
    title: 'Inside Our Monthly Founders Coffee Morning on West Pender Street',
    category: 'events',
    categoryLabel: 'Networking & Events',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'How informal kitchen conversations turn into client referrals and cross-industry collaborations.',
    date: 'June 8, 2026',
    readTime: '3 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Low-pressure connections between neighbours',
        paragraphs: [
          'Every month, Vantage members gather in the shared lounge for fresh coffee, quick introductions, and candid conversations about building a business in Vancouver.',
        ],
      },
    ],
  },
  {
    slug: 'from-kitchen-table-to-downtown-studio-founder-story',
    sectionKey: 'community',
    title:
      'From Kitchen Table to Downtown Studio: One Consultant’s First 90 Days',
    category: 'founders',
    categoryLabel: 'Founder Journeys',
    badgeClass: 'bg-[#fde9ee] text-[#b42348]',
    excerpt:
      'How separating home life from client work doubled deep-focus hours and made client meetings effortless.',
    date: 'June 4, 2026',
    readTime: '5 min read',
    image: photoThree,
    sections: [
      {
        heading: 'The productivity shift of having a real door to close',
        paragraphs: [
          'After two years working from a condo dining table, moving into a Single Dedicated Studio created an immediate boundary between work and personal time—and gave clients a polished place to visit.',
        ],
      },
    ],
  },
  {
    slug: 'how-local-non-profit-uses-vantage-for-board-agms',
    sectionKey: 'community',
    title:
      'Community Impact: How a BC Education Charity Runs Its Board Meetings Here',
    category: 'nonprofit',
    categoryLabel: 'Non-Profit Impact',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'Combining a registered downtown address with monthly boardroom hours keeps administrative costs low.',
    date: 'May 31, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'More budget for community programs',
        paragraphs: [
          'By keeping a lean Team Dedicated Office at Vantage, the charity hosts quarterly board meetings steps from SkyTrain while directing grant funding straight to student programs.',
        ],
      },
    ],
  },
  {
    slug: 'member-roundtable-navigating-bc-corporate-filings',
    sectionKey: 'community',
    title:
      'Shared Knowledge: Member Roundtable on BC Annual Filings & Tax Readiness',
    category: 'shared',
    categoryLabel: 'Shared Knowledge',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Accounting and legal members share practical tips for international founders setting up in BC.',
    date: 'May 27, 2026',
    readTime: '5 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Learning directly from fellow Vantage professionals',
        paragraphs: [
          'One of the biggest perks of working alongside accountants, lawyers, and advisors is swapping practical advice over lunch or at member roundtables.',
        ],
      },
    ],
  },
  {
    slug: 'welcoming-international-teams-visiting-vancouver',
    sectionKey: 'community',
    title:
      'Welcoming Visiting Teams From London, Perth, and Houston to West Pender',
    category: 'spotlights',
    categoryLabel: 'Member Spotlights',
    badgeClass: 'bg-[#fef3d6] text-[#9a6700]',
    excerpt:
      'What happens when overseas virtual office members fly in for quarterly investor and client weeks.',
    date: 'May 23, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'A home base ready whenever your flight lands',
        paragraphs: [
          'Our front desk team greets visiting executives by name, has their mail waiting, and prepares a quiet desk or meeting room for full-day client sessions.',
        ],
      },
    ],
  },
  {
    slug: 'cross-referral-stories-between-vantage-members',
    sectionKey: 'community',
    title:
      'When Your Neighbour Becomes Your Go-To Advisor: Member Referral Stories',
    category: 'events',
    categoryLabel: 'Networking & Events',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'How accountants, financial planners, and legal practitioners naturally support each other’s clients.',
    date: 'May 20, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Trust built through everyday proximity',
        paragraphs: [
          'Working in the same building fosters genuine professional relationships that turn into trusted referrals for complex client needs.',
        ],
      },
    ],
  },
  {
    slug: 'quiet-focus-hours-and-lounge-etiquette-at-vantage',
    sectionKey: 'community',
    title:
      'Inside Our Shared Kitchen & Lounge: Balancing Focus With Connection',
    category: 'shared',
    categoryLabel: 'Shared Knowledge',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'How thoughtful floor design keeps private studios whisper-quiet while lounges stay welcoming.',
    date: 'May 17, 2026',
    readTime: '3 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Designed for both deep work and warm hospitality',
        paragraphs: [
          'Members enjoy calm, enclosed studios for calls and client meetings, then step into the bright shared kitchen for coffee, lunch, and friendly conversation.',
        ],
      },
    ],
  },
  {
    slug: 'therapist-and-counsellor-community-perspective',
    sectionKey: 'community',
    title:
      'Why Wellness & Counselling Professionals Value a Calm Downtown Setting',
    category: 'spotlights',
    categoryLabel: 'Member Spotlights',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'Creating a welcoming, confidential atmosphere for one-to-one client sessions near transit.',
    date: 'May 14, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Privacy and accessibility for every client',
        paragraphs: [
          'Secure building entry, comfortable waiting areas, and enclosed private rooms make one-to-one sessions smooth for both practitioners and clients.',
        ],
      },
    ],
  },
  {
    slug: 'startup-demo-lunch-and-learn-highlights',
    sectionKey: 'community',
    title:
      'Lunch & Learn Recap: Building a Lean Service Business in Downtown Vancouver',
    category: 'events',
    categoryLabel: 'Networking & Events',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'Key takeaways from our latest member-led Lunch & Learn on pricing, client onboarding, and retention.',
    date: 'May 11, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Practical lessons from peers in the room',
        paragraphs: [
          'Members shared candid playbooks on winning first enterprise clients, structuring retainers, and keeping overhead lean during year one.',
        ],
      },
    ],
  },
  {
    slug: 'mining-team-hq-story-scaling-from-two-to-four',
    sectionKey: 'community',
    title:
      'How a Lean Exploration Team Built Its Vancouver Investor Base at Vantage',
    category: 'founders',
    categoryLabel: 'Founder Journeys',
    badgeClass: 'bg-[#f4ebe1] text-[#8a5220]',
    excerpt:
      'Keeping corporate operations agile while hosting geologists and investors on West Pender Street.',
    date: 'May 8, 2026',
    readTime: '4 min read',
    image: photoOne,
    sections: [
      {
        heading: 'A corporate headquarters without wasted space',
        paragraphs: [
          'With 24/7 access and 8 monthly boardroom hours, the team stays connected to global field sites while welcoming analysts downtown.',
        ],
      },
    ],
  },
  {
    slug: 'supporting-volunteer-led-societies-with-virtual-visits',
    sectionKey: 'community',
    title:
      'How Volunteer-Run Societies Stay Organized Without a Full-Time Office',
    category: 'nonprofit',
    categoryLabel: 'Non-Profit Impact',
    badgeClass: 'bg-[#e6f6ef] text-[#146c43]',
    excerpt:
      'Using Virtual Office Visit plans for mail pickup, local phone numbers, and occasional boardrooms.',
    date: 'May 5, 2026',
    readTime: '4 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Professional continuity even when boards rotate',
        paragraphs: [
          'Keeping a permanent street address at Vantage ensures incoming mail and government notices never get lost between volunteer terms.',
        ],
      },
    ],
  },
  {
    slug: 'first-year-lessons-from-independent-financial-planners',
    sectionKey: 'community',
    title:
      'First-Year Lessons From Independent Financial Planners on West Pender',
    category: 'founders',
    categoryLabel: 'Founder Journeys',
    badgeClass: 'bg-[#fde9ee] text-[#b42348]',
    excerpt:
      'Why live call answering and a private meeting room build instant confidence with new clients.',
    date: 'May 2, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'First impressions matter in wealth advisory',
        paragraphs: [
          'Clients visiting for portfolio reviews appreciate a warm front-desk greeting and a quiet, private office setting.',
        ],
      },
    ],
  },
  {
    slug: 'member-book-and-podcast-picks-for-growing-teams',
    sectionKey: 'community',
    title:
      'Community Picks: Top Books & Podcasts Recommended by Vantage Members',
    category: 'shared',
    categoryLabel: 'Shared Knowledge',
    badgeClass: 'bg-[#e3f1f8] text-[#11698e]',
    excerpt:
      'Leadership, operations, and Canadian business reads shared on our community board this quarter.',
    date: 'April 29, 2026',
    readTime: '3 min read',
    image: photoOne,
    sections: [
      {
        heading: 'Curated by founders, lawyers, and advisors',
        paragraphs: [
          'From negotiation classics to practical Canadian tax guides, see what members are reading between meetings.',
        ],
      },
    ],
  },
  {
    slug: 'quarterly-networking-mixer-highlights-spring-2026',
    sectionKey: 'community',
    title:
      'Spring Networking Mixer Highlights: Connecting Across 20+ Industries',
    category: 'events',
    categoryLabel: 'Networking & Events',
    badgeClass: 'bg-[#e8efff] text-[#1d5ec4]',
    excerpt:
      'An evening of conversation bringing together solo consultants, non-profit leaders, and international teams.',
    date: 'April 25, 2026',
    readTime: '3 min read',
    image: photoThree,
    sections: [
      {
        heading: 'Building a stronger local business network',
        paragraphs: [
          'Members from across our coworking and private office floors connected over refreshments and shared ideas for summer collaborations.',
        ],
      },
    ],
  },
  {
    slug: 'front-desk-team-behind-vantage-hospitality',
    sectionKey: 'community',
    title:
      'Meet the Front Desk Team Keeping Every Member’s Workday Running Smoothly',
    category: 'spotlights',
    categoryLabel: 'Member Spotlights',
    badgeClass: 'bg-[#eee8fa] text-[#5b3cc4]',
    excerpt:
      'From greeting guests to handling urgent couriers, meet the people behind Vantage’s daily hospitality.',
    date: 'April 20, 2026',
    readTime: '4 min read',
    image: photoTwo,
    sections: [
      {
        heading: 'Real people ready to help every business day',
        paragraphs: [
          'Whether preparing a meeting room before a client arrives or alerting you the moment a courier lands, our on-site team is part of your extended office.',
        ],
      },
    ],
  },
];

export const INSIGHT_SECTIONS = {
  knowledgeHub: {
    key: 'knowledgeHub',
    backLabel: 'Knowledge Hub',
    backTo: '/insights/knowledge-hub',
    sectionHeading: 'Latest Guides & Tutorials',
    heroBgImage: photoOne,
    categories: KNOWLEDGE_HUB_CATEGORIES,
    articles: KNOWLEDGE_HUB_ARTICLES,
  },
  businessNews: {
    key: 'businessNews',
    backLabel: 'Business News',
    backTo: '/insights/business-news',
    sectionHeading: 'Latest Vancouver Business News',
    heroBgImage: photoThree,
    categories: BUSINESS_NEWS_CATEGORIES,
    articles: BUSINESS_NEWS_ARTICLES,
  },
  community: {
    key: 'community',
    backLabel: 'Community',
    backTo: '/insights/community',
    sectionHeading: 'Member Stories & Community Events',
    heroBgImage: photoTwo,
    categories: COMMUNITY_CATEGORIES,
    articles: COMMUNITY_ARTICLES,
  },
};

export const ALL_INSIGHT_ARTICLES = [
  ...KNOWLEDGE_HUB_ARTICLES,
  ...BUSINESS_NEWS_ARTICLES,
  ...COMMUNITY_ARTICLES,
];
