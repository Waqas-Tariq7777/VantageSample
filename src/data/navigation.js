import {
  FiBriefcase,
  FiCompass,
  FiDollarSign,
  FiFileText,
  FiGlobe,
  FiGrid,
  FiLayout,
  FiMail,
  FiMapPin,
  FiMonitor,
  FiShield,
  FiTrendingUp,
  FiUserCheck,
  FiUsers,
  FiVideo,
  FiBookOpen,
  FiClock,
  FiCpu,
} from 'react-icons/fi';

export const TOP_BAR_INFO = {
  email: 'info@vantagebc.ca',
  phone: '(236) 468 7865',
  phoneHref: 'tel:+12364687865',
  address: '254-515 West Pender Street, Vancouver BC V6B 6H5',
  socials: [
    { name: 'Facebook', href: 'https://facebook.com', key: 'facebook' },
    { name: 'Twitter', href: 'https://twitter.com', key: 'twitter' },
    { name: 'YouTube', href: 'https://youtube.com', key: 'youtube' },
    { name: 'Instagram', href: 'https://instagram.com', key: 'instagram' },
  ],
};

export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    to: '/',
  },
  {
    id: 'office-spaces',
    label: 'Office Spaces',
    layout: 'mega-2',
    items: [
      {
        title: 'Private Offices',
        description: 'Private office rentals in Vancouver.',
        to: '/office-spaces/private-offices',
        icon: FiShield,
      },
      {
        title: 'Small Offices',
        description: 'Small office space for rent in Vancouver.',
        to: '/office-spaces/small-offices',
        icon: FiLayout,
      },
      {
        title: 'Team Offices',
        description: 'Team office space in Downtown Vancouver.',
        to: '/office-spaces/team-offices',
        icon: FiUsers,
      },
      {
        title: 'Short-Term Offices',
        description: 'Flexible short-term office rentals in Vancouver.',
        to: '/office-spaces/short-term-offices',
        icon: FiClock,
      },
      {
        title: 'Pricing',
        description: 'Transparent office space pricing in Vancouver.',
        to: '/office-spaces/pricing',
        icon: FiDollarSign,
      },
    ],
  },
  {
    id: 'coworking-desks',
    label: 'Coworking & Desks',
    layout: 'mega-2',
    items: [
      {
        title: 'Coworking Space',
        description: 'Coworking space in Downtown Vancouver.',
        to: '/coworking/coworking-space',
        icon: FiGrid,
      },
      {
        title: 'Dedicated Desk',
        description: 'Dedicated desk space in Vancouver.',
        to: '/coworking/resident-desk',
        icon: FiUserCheck,
      },
      {
        title: 'Hot Desk',
        description: 'Flexible hot desk workspace in Vancouver.',
        to: '/coworking/hot-desks',
        icon: FiCompass,
      },
      {
        title: 'Flex Office Space',
        description: 'Flexible private office space in Vancouver.',
        to: '/coworking/flex-office',
        icon: FiBriefcase,
      },
      {
        title: 'Virtual Office',
        description: 'Virtual office services in Vancouver.',
        to: '/business-services/virtual-office',
        icon: FiCpu,
      },
      {
        title: 'Meeting Rooms',
        description: 'Meeting room rentals in Downtown Vancouver.',
        to: '/business-services/meeting-rooms',
        icon: FiVideo,
      },
    ],
  },
  {
    id: 'business-services',
    label: 'Business Solutions',
    layout: 'mega-2',
    items: [
      {
        title: 'Virtual Office',
        description: 'Virtual office services in Vancouver.',
        to: '/business-services/virtual-office',
        icon: FiCpu,
      },
      {
        title: 'Business Address',
        description: 'Professional business address in Vancouver.',
        to: '/business-services/business-address',
        icon: FiMapPin,
      },
      {
        title: 'Meeting Rooms',
        description: 'Meeting room rentals in Downtown Vancouver.',
        to: '/business-services/meeting-rooms',
        icon: FiVideo,
      },
      {
        title: 'Website Development',
        description: 'Website development services in Vancouver.',
        to: '/business-services/website-development',
        icon: FiMonitor,
      },
      {
        title: 'Digital Marketing',
        description: 'Digital marketing services for Vancouver businesses.',
        to: '/business-services/digital-marketing',
        icon: FiTrendingUp,
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    layout: 'single',
    items: [
      {
        title: 'Knowledge Hub',
        description: 'Office space and coworking resources.',
        to: '/resources/knowledge-hub',
        icon: FiBookOpen,
      },
      {
        title: 'Business News',
        description: 'Vancouver business news and insights.',
        to: '/resources/business-news',
        icon: FiFileText,
      },
      {
        title: 'Community',
        description: 'Vancouver business networking community.',
        to: '/resources/community',
        icon: FiGlobe,
      },
    ],
  },
  {
    id: 'connect',
    label: 'Connect',
    layout: 'single',
    items: [
      {
        title: 'Contact',
        description: 'Contact Vantage Business Centre in Vancouver.',
        to: '/contact',
        icon: FiMail,
      },
    ],
  },
];
