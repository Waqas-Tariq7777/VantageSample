import {
  FiBriefcase,
  FiClock,
  FiCompass,
  FiGrid,
  FiHome,
  FiLayout,
  FiShield,
  FiUserCheck,
  FiUsers,
} from 'react-icons/fi';
import officeImgOne from '../assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import officeImgTwo from '../assets/abigail-j-skaar-HETxHGASLMc-unsplash.jpg';
import officeImgThree from '../assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';
import officeHeroImg from '../assets/hero.png';

export const FINDER_STEPS = [
  {
    id: 'workspaceType',
    title: 'What type of workspace are you looking for?',
    subtitle: 'Select the workspace style that best matches your daily needs.',
    multi: false,
    options: [
      { id: 'private-office', label: 'Private Office', category: 'office', icon: FiShield },
      { id: 'small-office', label: 'Small Office', category: 'office', icon: FiLayout },
      { id: 'team-office', label: 'Team Office', category: 'office', icon: FiUsers },
      { id: 'short-term-office', label: 'Short-Term Office', category: 'office', icon: FiClock },
      { id: 'coworking-space', label: 'Coworking Space', category: 'coworking', icon: FiGrid },
      { id: 'dedicated-desk', label: 'Dedicated Desk', category: 'coworking', icon: FiUserCheck },
      { id: 'hot-desk', label: 'Hot Desk', category: 'coworking', icon: FiCompass },
      { id: 'flex-desk', label: 'Flex Desk', category: 'coworking', icon: FiBriefcase },
      { id: 'resident-desk', label: 'Resident Desk', category: 'coworking', icon: FiHome },
    ],
  },
  {
    id: 'teamSize',
    title: 'How many people need workspace?',
    subtitle: 'Choose your current team size so we can match suitable spaces.',
    multi: false,
    options: [
      { id: '1', label: 'Just me' },
      { id: '2', label: '2 people' },
      { id: '3-5', label: '3–5 people' },
      { id: '6-10', label: '6–10 people' },
      { id: '10+', label: 'More than 10 people' },
    ],
  },
  {
    id: 'budget',
    title: 'What is your monthly budget?',
    subtitle: 'Select a monthly range aligned with Vantage workspace plans.',
    multi: false,
    options: [
      { id: 'under-350', label: 'Under $350 / month', max: 349 },
      { id: '350-549', label: '$350 – $549 / month', min: 350, max: 549 },
      { id: '550-799', label: '$550 – $799 / month', min: 550, max: 799 },
      { id: '800-plus', label: '$800 – $1,200+ / month', min: 800, max: 5000 },
      { id: 'flexible', label: 'Flexible / Not sure yet' },
    ],
  },
  {
    id: 'startDate',
    title: 'When do you need the workspace?',
    subtitle: 'Let us know your target move-in timeline.',
    multi: false,
    options: [
      { id: 'immediately', label: 'Immediately' },
      { id: 'within-1-month', label: 'Within 1 month' },
      { id: 'within-2-3-months', label: 'Within 2–3 months' },
      { id: 'exploring', label: 'Just exploring options' },
    ],
  },
];

export const VANTAGE_FINDER_SERVICES = [
  {
    id: 'private-office-space',
    matchType: 'private-office',
    category: 'office',
    name: 'Private Office Space',
    description:
      'Enjoy a private and professional office in Downtown Vancouver with flexible monthly options and a focused working environment without traditional leasing complexity.',
    priceText: 'Starting at $550/month',
    monthlyPrice: 550,
    image: officeImgOne,
    imageAlt: 'Private Office Space at Vantage Business Centre',
    to: '/office-spaces/private-offices',
    benefits: [
      'Private Office Environment',
      'Flexible Monthly Options',
      'High-Speed Internet and Shared Business Amenities',
    ],
    supportedSizes: ['1', '2', '3-5'],
    supportedDurations: ['monthly', '3-6-months', '6-12-months', '1-year-plus', 'not-sure'],
    tags: ['privacy', 'flexible-terms', 'professional', 'flexible-space'],
  },
  {
    id: 'small-office-space',
    matchType: 'small-office',
    category: 'office',
    name: 'Small Office Space',
    description:
      'Find a compact and fully enclosed office in Downtown Vancouver, designed for solo professionals and small businesses with shared business amenities.',
    priceText: 'Starting at $750/month',
    monthlyPrice: 750,
    image: officeImgTwo,
    imageAlt: 'Small Office Space in Downtown Vancouver',
    to: '/office-spaces/small-offices',
    benefits: [
      'Fully Enclosed Private Office',
      'Suitable for 1–2 Professionals',
      'Access to Shared Business Amenities',
    ],
    supportedSizes: ['1', '2'],
    supportedDurations: ['monthly', '3-6-months', '6-12-months', '1-year-plus', 'not-sure'],
    tags: ['privacy', 'professional', 'flexible-terms'],
  },
  {
    id: 'team-office-space',
    matchType: 'team-office',
    category: 'office',
    name: 'Team Office Space',
    description:
      'Give your growing business a dedicated private office in Downtown Vancouver designed for teams that need privacy, collaboration, and room to grow.',
    priceText: 'Starting at $1,150/month',
    monthlyPrice: 1150,
    image: officeImgThree,
    imageAlt: 'Team Office Space in Downtown Vancouver',
    to: '/office-spaces/team-offices',
    benefits: [
      'Dedicated Team Office Environment',
      'High-Speed Internet',
      'Access to Shared Meeting Facilities',
    ],
    supportedSizes: ['2', '3-5', '6-10', '10+'],
    supportedDurations: ['3-6-months', '6-12-months', '1-year-plus', 'monthly', 'not-sure'],
    tags: ['privacy', 'collaboration', 'professional'],
  },
  {
    id: 'short-term-office-space',
    matchType: 'short-term-office',
    category: 'office',
    name: 'Short-Term Office Space',
    description:
      'Rent a professional office in Downtown Vancouver for temporary business requirements, short-term projects, or changing workspace needs.',
    priceText: 'Starting at $550/month',
    monthlyPrice: 550,
    image: officeHeroImg,
    imageAlt: 'Short-Term Office Space in Downtown Vancouver',
    to: '/office-spaces/short-term-offices',
    benefits: [
      'Flexible Office Options',
      'Professional Working Environment',
      'Downtown Vancouver Location',
    ],
    supportedSizes: ['1', '2', '3-5', '6-10'],
    supportedDurations: ['daily', 'monthly', '3-6-months', 'not-sure'],
    tags: ['privacy', 'flexible-terms', 'flexible-space', 'professional'],
  },
  {
    id: 'coworking-space',
    matchType: 'coworking-space',
    category: 'coworking',
    name: 'Coworking Space',
    description:
      'Work in a professional coworking space in Downtown Vancouver, designed for freelancers, startups, entrepreneurs, and remote professionals.',
    priceText: 'Starting at $289/month',
    monthlyPrice: 289,
    image: officeImgOne,
    imageAlt: 'Coworking Space in Downtown Vancouver',
    to: '/coworking/coworking-space',
    benefits: [
      'Flexible coworking and seating options',
      'High-speed internet access',
      'Access to common areas and meeting spaces',
    ],
    supportedSizes: ['1', '2', '3-5'],
    supportedDurations: ['daily', 'monthly', '3-6-months', '6-12-months', 'not-sure'],
    tags: ['affordable', 'flexible-space', 'collaboration', 'flexible-terms', 'professional'],
  },
  {
    id: 'dedicated-desk',
    matchType: 'dedicated-desk',
    category: 'coworking',
    name: 'Dedicated Desk',
    description:
      'Get your own reserved workstation in a professional Downtown Vancouver workspace without committing to a traditional private office lease.',
    priceText: 'Starting at $375/month',
    monthlyPrice: 375,
    image: officeImgTwo,
    imageAlt: 'Dedicated Desk in Downtown Vancouver',
    to: '/coworking/resident-desk',
    benefits: [
      'Your own reserved workstation',
      'Consistent daily workspace access',
      'Flexible monthly membership terms',
    ],
    supportedSizes: ['1', '2'],
    supportedDurations: ['monthly', '3-6-months', '6-12-months', '1-year-plus', 'not-sure'],
    tags: ['professional', 'flexible-terms', 'affordable'],
  },
  {
    id: 'hot-desk',
    matchType: 'hot-desk',
    category: 'coworking',
    name: 'Hot Desk',
    description:
      'Enjoy flexible hot desk access in a modern coworking environment in Downtown Vancouver. Choose any available workspace without a permanently reserved desk.',
    priceText: 'Starting at $289/month',
    monthlyPrice: 289,
    image: officeImgThree,
    imageAlt: 'Hot Desk Workspace in Downtown Vancouver',
    to: '/coworking/hot-desks',
    benefits: [
      'Flexible seating in available workspaces',
      'High-speed internet access',
      'Access to shared business areas and amenities',
    ],
    supportedSizes: ['1', '2'],
    supportedDurations: ['daily', 'monthly', '3-6-months', 'not-sure'],
    tags: ['affordable', 'flexible-space', 'flexible-terms', 'collaboration'],
  },
  {
    id: 'flex-desk',
    matchType: 'flex-desk',
    category: 'coworking',
    name: 'Flex Desk',
    description:
      'Choose flexible coworking access in a professional Downtown Vancouver environment suited to your working schedule.',
    priceText: 'Starting at $289/month',
    monthlyPrice: 289,
    image: officeImgOne,
    imageAlt: 'Flex Desk Rental in Downtown Vancouver',
    to: '/coworking/flex-desk',
    benefits: [
      'Flexible desk rentals in Vancouver',
      'High-speed internet access',
      'Access to shared business amenities',
    ],
    supportedSizes: ['1', '2'],
    supportedDurations: ['daily', 'monthly', '3-6-months', 'not-sure'],
    tags: ['affordable', 'flexible-space', 'flexible-terms'],
  },
  {
    id: 'resident-desk',
    matchType: 'resident-desk',
    category: 'coworking',
    name: 'Resident Desk',
    description:
      'Dedicated workstation in a professional shared Downtown Vancouver office environment with consistent daily access.',
    priceText: 'Starting at $375/month',
    monthlyPrice: 375,
    image: officeImgTwo,
    imageAlt: 'Resident Desk Space in Downtown Vancouver',
    to: '/coworking/resident-desk',
    benefits: [
      'Dedicated desk space in Vancouver',
      'Consistent daily workspace access',
      'Flexible monthly membership terms',
    ],
    supportedSizes: ['1', '2'],
    supportedDurations: ['monthly', '3-6-months', '6-12-months', '1-year-plus', 'not-sure'],
    tags: ['professional', 'flexible-terms', 'affordable'],
  },
];

/**
 * Computes personalized Vantage workspace recommendations based on user answers.
 * Strictly separates private office seekers from coworking desks unless no exact
 * category match exists (in which case closest alternatives are clearly flagged).
 */
export function getRecommendedWorkspaces(answers) {
  const { workspaceType, teamSize, budget, duration, priorities = [] } = answers;
  const selectedOption = FINDER_STEPS[0].options.find(
    (opt) => opt.id === workspaceType
  );
  const wantsOffice =
    selectedOption?.category === 'office' || priorities.includes('privacy');
  const wantsCoworking = selectedOption?.category === 'coworking';

  const budgetOption = FINDER_STEPS[2].options.find((opt) => opt.id === budget);

  const scoreService = (service) => {
    let score = 0;

    if (service.matchType === workspaceType) {
      score += 50;
    } else if (selectedOption && service.category === selectedOption.category) {
      score += 20;
    }

    if (teamSize && service.supportedSizes.includes(teamSize)) {
      score += 20;
    }

    if (budgetOption && budgetOption.id !== 'flexible') {
      const withinMax =
        budgetOption.max === undefined || service.monthlyPrice <= budgetOption.max;
      const aboveMin =
        budgetOption.min === undefined || service.monthlyPrice >= budgetOption.min;
      if (withinMax && aboveMin) {
        score += 20;
      } else if (withinMax) {
        score += 10;
      } else {
        score -= 25;
      }
    }

    if (duration && service.supportedDurations.includes(duration)) {
      score += 10;
    }

    priorities.forEach((priority) => {
      if (service.tags.includes(priority)) {
        score += 8;
      }
    });

    return score;
  };

  // Filter out unsuitable category cross-overs
  let pool = VANTAGE_FINDER_SERVICES.filter((service) => {
    if (wantsOffice && service.category !== 'office') return false;
    if (wantsCoworking && !priorities.includes('privacy') && service.category !== 'coworking') {
      return false;
    }
    return true;
  });

  // Also check team size compatibility for strict matches
  const strictMatches = pool
    .filter((service) => {
      const sizeOk = !teamSize || service.supportedSizes.includes(teamSize);
      const budgetOk =
        !budgetOption ||
        budgetOption.id === 'flexible' ||
        budgetOption.max === undefined ||
        service.monthlyPrice <= budgetOption.max;
      return sizeOk && budgetOk;
    })
    .map((service) => ({ ...service, score: scoreService(service) }))
    .sort((a, b) => b.score - a.score);

  if (strictMatches.length > 0) {
    return {
      matches: strictMatches.slice(0, 3),
      isFallback: false,
    };
  }

  // Fallback: closest suitable services in the user's preferred category (or overall)
  const fallbackPool = (pool.length > 0 ? pool : VANTAGE_FINDER_SERVICES)
    .map((service) => ({ ...service, score: scoreService(service) }))
    .sort((a, b) => b.score - a.score);

  return {
    matches: fallbackPool.slice(0, 3),
    isFallback: true,
  };
}
