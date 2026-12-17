import {
  FiBriefcase,
  FiCompass,
  FiCpu,
  FiGrid,
  FiUserCheck,
  FiVideo,
} from 'react-icons/fi';

export const FEATURED_WORKSPACES = [
  {
    id: 'coworking-space',
    title: 'Coworking Space in Downtown Vancouver',
    description:
      'Work in a professional coworking space in Downtown Vancouver, designed for freelancers, startups, entrepreneurs, and remote professionals with flexible seating or a reserved workstation.',
    idealFor:
      'Freelancers, startup founders, remote workers, consultants, and small business owners',
    price: 'Starting at $289/month',
    benefits: [
      'Flexible coworking and seating options',
      'High-speed internet access',
      'Access to common areas and meeting spaces',
    ],
    cta: 'Explore Coworking Options',
    to: '/coworking/coworking-space',
    icon: FiGrid,
  },
  {
    id: 'dedicated-desk',
    title: 'Dedicated Desk Space in Downtown Vancouver',
    description:
      'Get your own reserved workstation in a professional Downtown Vancouver workspace without committing to a traditional private office lease.',
    idealFor:
      'Freelancers, consultants, designers, developers, accountants, and remote employees',
    price: 'Starting at $375/month',
    benefits: [
      'Your own reserved workstation',
      'Consistent daily workspace access',
      'Flexible monthly membership terms',
    ],
    cta: 'Explore Dedicated Desk',
    to: '/coworking/resident-desk',
    icon: FiUserCheck,
  },
  {
    id: 'hot-desk',
    title: 'Hot Desk in Downtown Vancouver',
    description:
      'Enjoy flexible hot desk access in a modern coworking environment in Downtown Vancouver. Choose any available workspace and work productively without a permanently reserved desk.',
    idealFor:
      'Freelancers, remote workers, digital nomads, consultants, and hybrid professionals',
    price: 'Starting at $289/month',
    benefits: [
      'Flexible seating in available workspaces',
      'High-speed internet access',
      'Access to shared business areas and amenities',
    ],
    cta: 'Explore Hot Desk Membership',
    to: '/coworking/hot-desks',
    icon: FiCompass,
  },
  {
    id: 'flex-office',
    title: 'Flexible Private Office Space in Downtown Vancouver',
    description:
      'Access a quiet and professional private office in Downtown Vancouver with flexible monthly terms, privacy, and shared business facilities.',
    idealFor:
      'Consultants, therapists, entrepreneurs, hybrid teams, and small business owners',
    price: 'Starting at $550/month',
    benefits: [
      'Quiet and enclosed private office',
      'High-speed internet access',
      'Flexible monthly office terms',
    ],
    cta: 'Explore Flex Office Options',
    to: '/office-spaces/private-offices',
    icon: FiBriefcase,
  },
  {
    id: 'virtual-office',
    title: 'Virtual Office & Business Address in Downtown Vancouver',
    description:
      'Establish a professional business presence with a premium Downtown Vancouver business address, mail and package handling, and company registration support.',
    idealFor:
      'Startups, remote business owners, freelancers, online businesses, and expanding entrepreneurs',
    price: 'Starting at $69/month',
    benefits: [
      'Downtown Vancouver business address',
      'Mail and package receiving',
      'Company registration & CRA support',
    ],
    cta: 'Explore Virtual Office Plans',
    to: '/business-services/virtual-office',
    icon: FiCpu,
  },
  {
    id: 'meeting-rooms',
    title: 'Professional Meeting Rooms in Downtown Vancouver',
    description:
      'Book professional meeting rooms in Downtown Vancouver for client meetings, presentations, interviews, workshops, and team discussions.',
    idealFor:
      'Startups, consultants, corporate & remote teams, recruiters, and agencies',
    price: 'Contact for availability & rates',
    benefits: [
      'Professional presentation-friendly setup',
      'Flexible booking options',
      'High-speed internet & Downtown location',
    ],
    cta: 'Book a Meeting Room',
    to: '/business-services/meeting-rooms',
    icon: FiVideo,
  },
];
