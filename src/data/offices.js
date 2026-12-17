import officeImgOne from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import officeImgTwo from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import officeImgThree from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';
import officeHeroImg from '../assets/hero.png';

export const OFFICE_SPACES = [
  {
    id: 'private-office-space',
    tierLabel: 'Flex · Studio · Team Tiers',
    title: 'Private Office Space in Downtown Vancouver',
    description:
      'Enjoy a private and professional office in Downtown Vancouver with flexible monthly options and a focused working environment without traditional leasing complexity.',
    idealFor:
      'Consultants, entrepreneurs, startup founders, remote professionals, small businesses, and hybrid teams',
    price: 'Starting at $550/month',
    pricingNote: 'Flex $550/mo · Studio $750/mo · Team $1,150/mo',
    benefits: [
      'Private Office Environment',
      'Flexible Monthly Options',
      'High-Speed Internet and Shared Business Amenities',
    ],
    cta: 'Explore Private Office Options',
    to: '/office-spaces/private-offices',
    image: officeImgOne,
    imageAlt: 'Private office space in Downtown Vancouver',
  },
  {
    id: 'small-office-space',
    tierLabel: 'Vantage Studio Office',
    title: 'Small Office Space in Downtown Vancouver',
    description:
      'Find a compact and fully enclosed office in Downtown Vancouver, designed for solo professionals and small businesses with shared business amenities.',
    idealFor:
      'Solo professionals, accountants, consultants, entrepreneurs, small business owners, and legal professionals',
    price: 'Starting at $750/month',
    pricingNote: 'Vantage Studio Office — $750/month',
    benefits: [
      'Fully Enclosed Private Office',
      'Suitable for 1–2 Professionals',
      'Access to Shared Business Amenities',
    ],
    cta: 'Explore Small Office Space',
    to: '/office-spaces/small-offices',
    image: officeImgTwo,
    imageAlt: 'Compact enclosed small office space in Downtown Vancouver',
  },
  {
    id: 'team-office-space',
    tierLabel: 'Vantage Team Office',
    title: 'Team Office Space in Downtown Vancouver',
    description:
      'Give your growing business a dedicated private office in Downtown Vancouver designed for teams that need privacy, collaboration, and room to grow.',
    idealFor:
      'Startups, growing businesses, small and medium-sized teams, agencies, and hybrid teams',
    price: 'Starting at $1,150/month',
    pricingNote: 'Vantage Team Office — $1,150/month',
    benefits: [
      'Dedicated Team Office Environment',
      'High-Speed Internet',
      'Access to Shared Meeting Facilities',
    ],
    cta: 'Explore Team Office',
    to: '/office-spaces/team-offices',
    image: officeImgThree,
    imageAlt: 'Dedicated team office space in Downtown Vancouver',
  },
  {
    id: 'short-term-office-rentals',
    tierLabel: 'Vantage Flex Office',
    title: 'Short-Term Office Rentals in Downtown Vancouver',
    description:
      'Rent a professional office in Downtown Vancouver for temporary business requirements, short-term projects, or changing workspace needs.',
    idealFor:
      'Businesses needing temporary space, project-based teams, consultants, and startups',
    price: 'Starting at $550/month',
    pricingNote: 'Flex $550/mo · Studio $750/mo · Team $1,150/mo',
    benefits: [
      'Flexible Office Options',
      'Professional Working Environment',
      'Downtown Vancouver Location',
    ],
    cta: 'Explore Short-Term Office Rentals',
    to: '/office-spaces/short-term-offices',
    image: officeHeroImg,
    imageAlt: 'Flexible short-term office rental in Downtown Vancouver',
  },
  {
    id: 'studio-offices',
    tierLabel: 'Vantage Studio Office',
    title: 'Private Studio Offices in Downtown Vancouver',
    description:
      'Choose a fully enclosed studio office in Downtown Vancouver, designed for solo professionals and small businesses seeking a private, secure workspace.',
    idealFor:
      'Accountants, consultants, legal professionals, entrepreneurs, and small businesses',
    price: 'Starting at $750/month',
    pricingNote: 'Vantage Studio Office — $750/month',
    benefits: [
      'Fully Enclosed Office',
      'Suitable for 1–2 Professionals',
      'Secure Professional Workspace',
    ],
    cta: 'Explore Studio Offices',
    to: '/office-spaces/studio-offices',
    image: officeImgTwo,
    imageAlt: 'Private studio office in Downtown Vancouver',
  },
];
