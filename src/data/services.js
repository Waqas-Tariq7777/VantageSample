import {
  FiAward,
  FiBriefcase,
  FiClock,
  FiCompass,
  FiCpu,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiLayout,
  FiMapPin,
  FiMonitor,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiUserCheck,
  FiUsers,
  FiVideo,
} from 'react-icons/fi';

export const SERVICE_CATEGORIES = [
  {
    id: 'top-picks',
    label: 'Top Picks',
    services: [
      {
        title: 'Coworking Space',
        description:
          'Access a professional coworking space in Downtown Vancouver designed for collaboration and productivity.',
        highlights: [
          'Most popular flexible choice',
          'Move-in ready workspaces',
          'Vibrant business community',
        ],
        cta: 'Explore Coworking',
        to: '/coworking/coworking-space',
        icon: FiGrid,
      },
      {
        title: 'Hot Desk',
        description:
          'Enjoy flexible hot desk access in a shared workspace without needing a permanently assigned desk.',
        highlights: [
          'Top selling daily & monthly plan',
          'Best value for solo professionals',
          'No long-term commitment',
        ],
        cta: 'Explore Hot Desks',
        to: '/coworking/hot-desks',
        icon: FiCompass,
      },
      {
        title: 'Flex Desk',
        description:
          'Choose flexible coworking access in a professional environment suited to your working schedule.',
        highlights: [
          'Highly rated for hybrid schedules',
          'High-speed internet included',
          'Instant workspace access',
        ],
        cta: 'View Flex Desk',
        to: '/coworking/flex-desk',
        icon: FiBriefcase,
      },
      {
        title: 'Virtual Office',
        description:
          'Establish a professional Vancouver business presence with virtual office and mail-handling services.',
        highlights: [
          'Top selling remote business plan',
          'Prestigious Downtown address',
          'Mail & package handling',
        ],
        cta: 'Explore Virtual Office',
        to: '/business-services/virtual-office',
        icon: FiCpu,
      },
    ],
  },
  {
    id: 'office-spaces',
    label: 'Office Spaces',
    services: [
      {
        title: 'Private Office Space',
        description:
          'Enjoy a secure, professional private office in Downtown Vancouver with flexible workspace options.',
        cta: 'Explore Private Offices',
        to: '/office-spaces/private-offices',
        icon: FiShield,
      },
      {
        title: 'Small Office Space',
        description:
          'Find a comfortable small office in Vancouver, ideal for entrepreneurs, consultants and independent professionals.',
        cta: 'Explore Small Offices',
        to: '/office-spaces/small-offices',
        icon: FiLayout,
      },
      {
        title: 'Team Office Space',
        description:
          'Give your growing team a dedicated office environment with room to collaborate and work productively.',
        cta: 'Explore Team Offices',
        to: '/office-spaces/team-offices',
        icon: FiUsers,
      },
      {
        title: 'Short-Term Office Rentals',
        description:
          'Rent flexible office space in Vancouver for temporary business needs without a long-term commitment.',
        cta: 'Explore Short-Term Offices',
        to: '/office-spaces/short-term-offices',
        icon: FiClock,
      },
      {
        title: 'Studio Offices',
        description:
          'Work from a private, fully enclosed studio office designed for individuals and small businesses.',
        cta: 'Explore Studio Offices',
        to: '/office-spaces/studio-offices',
        icon: FiLayers,
      },
    ],
  },
  {
    id: 'coworking-workspaces',
    label: 'Coworking',
    services: [
      {
        title: 'Coworking Space',
        description:
          'Access a professional coworking space in Downtown Vancouver designed for collaboration and productivity.',
        cta: 'Explore Coworking',
        to: '/coworking/coworking-space',
        icon: FiGrid,
      },
      {
        title: 'Hot Desks',
        description:
          'Enjoy flexible hot desk access in a shared workspace without needing a permanently assigned desk.',
        cta: 'Explore Hot Desks',
        to: '/coworking/hot-desks',
        icon: FiCompass,
      },
      {
        title: 'Flex Desk',
        description:
          'Choose flexible coworking access in a professional environment suited to your working schedule.',
        cta: 'View Flex Desk',
        to: '/coworking/flex-desk',
        icon: FiBriefcase,
      },
      {
        title: 'Dedicated Desk',
        description:
          'Get your own dedicated workstation in a professional shared office environment.',
        cta: 'View Dedicated Desk',
        to: '/coworking/resident-desk',
        icon: FiUserCheck,
      },
      {
        title: 'Virtual Office',
        description:
          'Establish a professional Vancouver business presence with virtual office and mail-handling services.',
        cta: 'Explore Virtual Office',
        to: '/business-services/virtual-office',
        icon: FiCpu,
      },
      {
        title: 'Meeting Rooms',
        description:
          'Host professional meetings, presentations and client discussions in Downtown Vancouver.',
        cta: 'Book a Meeting Room',
        to: '/business-services/meeting-rooms',
        icon: FiVideo,
      },
    ],
  },
  {
    id: 'business-solutions',
    label: 'Business Solutions',
    services: [
      {
        title: 'Business Address',
        description:
          'Establish a professional business address in Downtown Vancouver with mail and package handling.',
        cta: 'Get a Business Address',
        to: '/business-services/business-address',
        icon: FiMapPin,
      },
      {
        title: 'Website Development',
        description:
          'Build a professional, responsive business website designed to strengthen your online presence.',
        cta: 'Explore Website Development',
        to: '/business-services/website-development',
        icon: FiMonitor,
      },
      {
        title: 'Digital Marketing',
        description:
          'Improve your online visibility through SEO, social media marketing and digital growth strategies.',
        cta: 'Explore Digital Marketing',
        to: '/business-services/digital-marketing',
        icon: FiTrendingUp,
      },
      {
        title: 'Business Development Solutions',
        description:
          'Access professional business development solutions designed to strengthen your market presence and support growth.',
        cta: 'Explore Business Solutions',
        to: '/business-services/business-development',
        icon: FiAward,
      },
      {
        title: 'Business Growth Strategy',
        description:
          'Develop a growth-focused business strategy to improve positioning, visibility and long-term scalability.',
        cta: 'Explore Growth Strategy',
        to: '/business-services/growth-strategy',
        icon: FiTarget,
      },
      {
        title: 'Professional Services Network',
        description:
          'Build valuable business connections through professional networking, referrals and collaboration opportunities.',
        cta: 'Join the Network',
        to: '/resources/community',
        icon: FiGlobe,
      },
    ],
  },
];
