import {
  FiAward,
  FiGlobe,
  FiMapPin,
  FiMonitor,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi';

export const BUSINESS_SOLUTIONS = [
  {
    id: 'business-address',
    title: 'Professional Business Address in Downtown Vancouver',
    description:
      'Establish a credible Vancouver business location with a Downtown mailing address, mail and package handling, and company registration support without renting a physical office.',
    idealFor:
      'Startups, remote business owners, entrepreneurs, freelancers, consultants, and online businesses',
    price: 'Starting at $69/month (Vantage Business Address)',
    benefits: [
      'Professional Downtown Vancouver Business Address',
      'Mail and Package Handling',
      'Company Registration Support',
    ],
    cta: 'Get a Business Address',
    to: '/business-services/business-address',
    icon: FiMapPin,
  },
  {
    id: 'website-development',
    title: 'Professional Website Development Services in Vancouver',
    description:
      'Build a modern, responsive, fast-loading business website in Vancouver with an SEO-friendly structure—covering new site builds, landing pages, and scalable redesigns.',
    idealFor:
      'Startups, entrepreneurs, small businesses, consultants, agencies, and professional service firms',
    price: 'Contact Vantage for a consultation and project quotation',
    benefits: [
      'Responsive Website Design',
      'SEO-Friendly Website Structure',
      'Fast-Loading and Scalable Solutions',
    ],
    cta: 'Explore Website Development',
    to: '/business-services/website-development',
    icon: FiMonitor,
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Services in Vancouver',
    description:
      'Grow your online reach in Vancouver through search engine optimization (SEO), social media marketing, and targeted content strategy built to attract your ideal audience.',
    idealFor:
      'Startups, small businesses, entrepreneurs, service providers, agencies, and growing companies',
    price: 'Contact Vantage for a customized quotation',
    benefits: [
      'Search Engine Optimization (SEO)',
      'Social Media Marketing',
      'Content Strategy',
    ],
    cta: 'Explore Digital Marketing Services',
    to: '/business-services/digital-marketing',
    icon: FiTrendingUp,
  },
  {
    id: 'business-development',
    title: 'Business Development Solutions in Vancouver',
    description:
      'Unite web development, digital execution, and strategic guidance into cohesive business development solutions that strengthen market presence for Vancouver startups and firms.',
    idealFor:
      'Startups, entrepreneurs, small businesses, growing companies, and professional service providers',
    price: 'Contact Vantage for a customized quotation',
    benefits: [
      'Business Development Support',
      'Digital Business Solutions',
      'Growth-Focused Guidance',
    ],
    cta: 'Explore Business Development Solutions',
    to: '/business-services/business-development',
    icon: FiAward,
  },
  {
    id: 'business-growth-strategy',
    title: 'Business Growth Strategy Services in Vancouver',
    description:
      'Plan for long-term scalability in Vancouver with structured business planning, brand positioning, and market visibility roadmaps tailored to your expansion goals.',
    idealFor:
      'Startup founders, entrepreneurs, small business owners, and established companies planning expansion',
    price: 'Contact Vantage for a consultation and quotation',
    benefits: [
      'Business Planning',
      'Market Positioning',
      'Long-Term Growth Strategy',
    ],
    cta: 'Explore Business Growth Strategy',
    to: '/business-services/growth-strategy',
    icon: FiTarget,
  },
  {
    id: 'professional-services-network',
    title: 'Professional Services Network in Vancouver',
    description:
      'Connect with Vancouver entrepreneurs, consultants, and growing companies through curated business networking, professional referrals, and strategic partnerships.',
    idealFor:
      'Entrepreneurs, consultants, startups, agencies, small businesses, and service providers',
    price: 'Contact Vantage for network membership details',
    benefits: [
      'Professional Networking Opportunities',
      'Business Referrals and Partnerships',
      'Professional Business Community',
    ],
    cta: 'Connect With the Network',
    to: '/resources/community',
    icon: FiGlobe,
  },
];
