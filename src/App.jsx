import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import FindOfficeModal from './components/FindOfficeModal';
import Hero from './components/Hero';
import PricingHero from './components/PricingHero';
import PrivateOfficeHero from './components/PrivateOfficeHero';
import WhoWorksHere from './components/WhoWorksHere';
import NonProfitsSection from './components/NonProfitsSection';
import InternationalOfficeSection from './components/InternationalOfficeSection';
import MiningOfficeSection from './components/MiningOfficeSection';
import ClientFacingPracticesSection from './components/ClientFacingPracticesSection';
import OtherProfessionalsSection from './components/OtherProfessionalsSection';
import PrivateOfficeSizesSection from './components/PrivateOfficeSizesSection';
import IncludedWithPrivateOffice from './components/IncludedWithPrivateOffice';
import PrivateOfficeEnquirySection from './components/PrivateOfficeEnquirySection';
import KnowledgeHero from './components/KnowledgeHero';
import InsightsArticlesSection from './components/InsightsArticlesSection';
import InsightsArticlePage from './components/InsightsArticlePage';
import ContactHero from './components/ContactHero';
import ContactInquirySection from './components/ContactInquirySection';
import ContactMapSection from './components/ContactMapSection';
import WebsiteDevHero from './components/WebsiteDevHero';
import WebsiteDevHighlightsBar from './components/WebsiteDevHighlightsBar';
import WebsiteDevIntroSection from './components/WebsiteDevIntroSection';
import WhatWeBuild from './components/WhatWeBuild';
import WebsiteProblems from './components/WebsiteProblems';
import WebsiteDevWhyVantage from './components/WebsiteDevWhyVantage';
import WebsiteDevProcess from './components/WebsiteDevProcess';
import WebsiteDevPackages from './components/WebsiteDevPackages';
import WebsitePlatformChoice from './components/WebsitePlatformChoice';
import WebsiteDevCompareTable from './components/WebsiteDevCompareTable';
import WebsiteOwnership from './components/WebsiteOwnership';
import WebsiteDevIndustries from './components/WebsiteDevIndustries';
import WebsiteDevSeoSection from './components/WebsiteDevSeoSection';
import WebsiteDevConsultationSection from './components/WebsiteDevConsultationSection';
import { INSIGHT_SECTIONS } from './data/insightsArticles';
import SmallOfficeHero from './components/SmallOfficeHero';
import SmallOfficeIntro from './components/SmallOfficeIntro';
import SmallOfficePlansPricing from './components/SmallOfficePlansPricing';
import PricesAtAGlance from './components/PricesAtAGlance';
import FindYourPlan from './components/FindYourPlan';
import DetailedPricingPackages from './components/DetailedPricingPackages';
import IncludedWithEveryPlan from './components/IncludedWithEveryPlan';
import ComparePlansMatrix from './components/ComparePlansMatrix';
import WhyFlexiblePricing from './components/WhyFlexiblePricing';
import GrowWithVantage from './components/GrowWithVantage';
import PricingRequestSection from './components/PricingRequestSection';
import StudioOfficeTiers from './components/StudioOfficeTiers';
import OfficeCostBreakdown from './components/OfficeCostBreakdown';
import TeamSizePricing from './components/TeamSizePricing';
import ExploreMoreWorkspaces from './components/ExploreMoreWorkspaces';
import WhySmallOffices from './components/WhySmallOffices';
import SmallOfficeLocation from './components/SmallOfficeLocation';
import ConnectFocusGrow from './components/ConnectFocusGrow';
import WhatWeOffer from './components/WhatWeOffer';
import FeaturedWorkspaces from './components/FeaturedWorkspaces';
import OfficeSpaces from './components/OfficeSpaces';
import BusinessSolutions from './components/BusinessSolutions';
import MoveInGrowthPlan from './components/MoveInGrowthPlan';
import PromotionalSection from './components/PromotionalSection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import WorkspaceCtaBanner from './components/WorkspaceCtaBanner';
import Footer from './components/Footer';
import pricingIntroImg from './assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import privateOfficeIntroImg from './assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

function HomePage({ onOpenFindOffice }) {
  return (
    <main className="bg-slate-50">
      <Hero />
      <ConnectFocusGrow />
      <WhatWeOffer onOpenFindOffice={onOpenFindOffice} />
      <FeaturedWorkspaces />
      <OfficeSpaces />
      <BusinessSolutions />
      <MoveInGrowthPlan />
      <PromotionalSection />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
    </main>
  );
}

function SmallOfficePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Small Office Space for Rent in Vancouver | Vantage BC';

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Explore small office space for rent in Downtown Vancouver. Find a professional workspace for your business at Vantage Business Centre.'
    );

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, []);

  return (
    <main className="bg-[#f7f5f0]">
      <SmallOfficeHero />
      <ConnectFocusGrow />
      <SmallOfficeIntro />
      <SmallOfficePlansPricing />
      <StudioOfficeTiers />
      <OfficeCostBreakdown />
      <TeamSizePricing />
      <ExploreMoreWorkspaces />
      <WhySmallOffices />
      <SmallOfficeLocation />
      <MoveInGrowthPlan />
      <Testimonials />
      <FAQ />
      <WorkspaceCtaBanner />
    </main>
  );
}

function OfficePricingPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Office Space Pricing in Downtown Vancouver | Vantage BC';

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Compare transparent monthly office space and studio office pricing at Vantage Business Centre in Downtown Vancouver.'
    );

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, []);

  return (
    <main className="bg-[#f8faff]">
      <PricingHero />
      <ConnectFocusGrow overlapClass="-mt-6 sm:-mt-8" />
      <SmallOfficeIntro
        eyebrow="SIMPLE & FLEXIBLE PRICING"
        heading="Office Space & Coworking Solutions for Every Business Stage"
        paragraphs={[
          'At Vantage Business Centre, we provide flexible office spaces and coworking solutions designed to support businesses of all sizes without the limitations of traditional office leasing.',
          'Whether you need a professional business address, flexible coworking access, a dedicated coworking desk, or a fully private office for your team, our pricing plans are built around flexibility, scalability, and affordability.',
        ]}
        image={pricingIntroImg}
        imageAlt="Flexible office spaces and coworking environment at Vantage Business Centre"
      />
      <PricesAtAGlance />
      <FindYourPlan />
      <DetailedPricingPackages />
      <IncludedWithEveryPlan />
      <ComparePlansMatrix />
      <WhyFlexiblePricing />
      <GrowWithVantage />
      <Testimonials />
      <FAQ
        heading={
          <>
            Common Questions About Office Space{' '}
            <span className="italic text-[#1d5ec4]">Pricing</span>
          </>
        }
        items={[
          {
            question: 'Are memberships flexible?',
            answer:
              'Yes, all workspace solutions are designed with flexible monthly options.',
          },
          {
            question: 'Is high-speed internet included?',
            answer:
              'Yes, high-speed internet is included with our coworking, dedicated desk, and private office plans.',
          },
          {
            question: 'Can I upgrade my workspace later?',
            answer:
              'Yes, you can switch or upgrade your plan as your business grows without long-term lease commitments.',
          },
          {
            question: 'Are utilities and amenities included?',
            answer:
              'Yes, utilities, shared kitchen and lounge access, and front desk support are included in your monthly plan.',
          },
          {
            question: 'Is the office located in Downtown Vancouver?',
            answer:
              'Yes, Vantage Business Centre is located on West Pender Street in Downtown Vancouver, steps from Waterfront Station.',
          },
        ]}
      />
      <PricingRequestSection />
    </main>
  );
}

function PrivateOfficePage({ onOpenFindOffice }) {
  const [activeProfession, setActiveProfession] = useState('legal');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Private Office Space in Downtown Vancouver | Vantage BC';

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Private office space in Downtown Vancouver, built around the work you do. Explore flexible private offices on West Pender Street near Waterfront Station.'
    );

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, []);

  return (
    <main className="bg-white">
      <PrivateOfficeHero
        onOpenFindOffice={onOpenFindOffice}
        selectedProfession={activeProfession}
        onSelectProfession={setActiveProfession}
      />
      <ConnectFocusGrow />
      <SmallOfficeIntro
        eyebrow="WHY A PRIVATE OFFICE AT VANTAGE"
        heading="A professional office should fit your profession, not the other way round"
        paragraphs={[
          'A lawyer needs a room where a client can speak freely. An accountant needs more hours in March and April. A non-profit needs a registered office and a board room it can afford. A company based in London, Perth or Houston needs a Vancouver address that is real, staffed and answers the phone.',
          'Vantage Business Centre gives each of them a furnished, enclosed private office in Downtown Vancouver, with high-speed internet, meeting rooms, mail handling and reception support. Everything runs on flexible monthly terms, so you can start small and move to a larger office as you grow.',
        ]}
        image={privateOfficeIntroImg}
        imageAlt="Private office space at Vantage Business Centre in Downtown Vancouver"
      />
      <WhoWorksHere
        active={activeProfession}
        onChange={setActiveProfession}
      />
      <NonProfitsSection />
      <InternationalOfficeSection />
      <MiningOfficeSection />
      <ClientFacingPracticesSection />
      <OtherProfessionalsSection />
      <PrivateOfficeSizesSection />
      <IncludedWithPrivateOffice />
      <SmallOfficeLocation />
      <MoveInGrowthPlan />
      <Testimonials />
      <FAQ
        heading={
          <>
            Common Questions About Private{' '}
            <span className="italic text-[#1d5ec4]">Offices</span>
          </>
        }
        items={[
          {
            question: 'Which private office is right for my profession?',
            answer:
              'Most solo professionals choose a Single Flex Studio or Single Dedicated Studio. Small teams, non-profits and mining head offices usually choose a Team Dedicated Office. Tell us what you do and we will suggest a setup.',
          },
          {
            question:
              'Can I use the office as my BC registered and records office?',
            answer:
              'Single Flex Studio Signature and Premium include a BC registered and records office address, and Single Dedicated Studio Premium offers it as an option, subject to BC Registries rules.',
          },
          {
            question:
              'Is the office suitable for confidential client meetings?',
            answer:
              'Yes. Every studio and team office is a private, enclosed office, and you also get meeting room hours each month on most packages.',
          },
          {
            question: 'Do you work with non-profits, charities and NGOs?',
            answer:
              'Yes. Societies and NGOs use our offices for their registered address, staff and board meetings, on flexible terms that suit funding cycles.',
          },
          {
            question: 'Can a company based outside Canada rent an office?',
            answer:
              'Yes. Non-resident companies use our offices and virtual offices for a Vancouver street address, call answering with messages forwarded abroad, and mail scanning and forwarding.',
          },
          {
            question: 'Is the address a PO box?',
            answer:
              'No. It is a premium Downtown Vancouver street address on West Pender Street.',
          },
          {
            question: 'What are the access hours?',
            answer:
              'Essential and Signature packages include business-hour access. Premium packages include 24/7 access.',
          },
          {
            question: 'How much does a private office cost?',
            answer:
              'Single Flex Studio from $550, Single Dedicated Studio from $750 and Team Dedicated Office from $750 a month, depending on the package.',
          },
          {
            question: 'Are the terms month to month?',
            answer:
              'Yes. Private offices run on flexible monthly terms, so you can upgrade or move to a larger office as you grow.',
          },
          {
            question: 'Can I meet clients if I only have a virtual office?',
            answer:
              'Yes. The Virtual Office Visit plan includes meeting room access by booking and lounge access during business hours.',
          },
        ]}
      />
      <PrivateOfficeEnquirySection />
    </main>
  );
}

const INSIGHTS_PAGES = {
  knowledgeHub: {
    sectionKey: 'knowledgeHub',
    title: 'Knowledge Hub | Vantage BC',
    metaDescription:
      'Plain-language guides on offices, business addresses and setting up in Downtown Vancouver.',
    eyebrow: 'VANTAGE KNOWLEDGE HUB',
    headlineStart: 'Ideas for',
    headlineVerb: 'build',
    headlineMiddle: 'their business',
    headlineLocationStart: 'in Downtown',
    headlineLocationEnd: 'Vancouver',
    description:
      'Plain-language guides, practical tutorials, and workspace checklists written for professionals, non-profits, mining companies, and international businesses.',
    searchPlaceholder: 'Search guides, e.g. registered office',
  },
  businessNews: {
    sectionKey: 'businessNews',
    title: 'Business News | Vantage BC',
    metaDescription:
      'Vancouver business news, workspace market trends, and regulatory updates from Vantage Business Centre.',
    eyebrow: 'VANTAGE BUSINESS NEWS',
    headlineStart: 'News for',
    headlineVerb: 'grow',
    headlineMiddle: 'their business',
    headlineLocationStart: 'in Downtown',
    headlineLocationEnd: 'Vancouver',
    description:
      'Market trends, commercial real estate shifts, local economy updates, and BC filing developments shaping Vancouver businesses.',
    searchPlaceholder: 'Search news, e.g. West Pender corridor',
  },
  community: {
    sectionKey: 'community',
    title: 'Community | Vantage BC',
    metaDescription:
      'Explore the Vantage Business Centre professional community, member spotlights, networking events, and shared stories in Downtown Vancouver.',
    eyebrow: 'VANTAGE COMMUNITY',
    headlineStart: 'Stories for',
    headlineVerb: 'connect',
    headlineMiddle: 'and thrive',
    headlineLocationStart: 'in Downtown',
    headlineLocationEnd: 'Vancouver',
    description:
      'Member spotlights, founder journeys, networking events, and shared knowledge from the professionals working at Vantage Business Centre.',
    searchPlaceholder: 'Search stories, e.g. member spotlight',
  },
};

function InsightsPage({ config }) {
  const [searchQuery, setSearchQuery] = useState('');
  const sectionData = INSIGHT_SECTIONS[config.sectionKey];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = config.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', config.metaDescription);

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, [config]);

  return (
    <main className="bg-white">
      <KnowledgeHero
        eyebrow={config.eyebrow}
        headlineStart={config.headlineStart}
        headlineVerb={config.headlineVerb}
        headlineMiddle={config.headlineMiddle}
        headlineLocationStart={config.headlineLocationStart}
        headlineLocationEnd={config.headlineLocationEnd}
        description={config.description}
        searchPlaceholder={config.searchPlaceholder}
        bgImage={sectionData.heroBgImage}
        onSearch={setSearchQuery}
      />
      <InsightsArticlesSection
        sectionData={sectionData}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery('')}
      />
    </main>
  );
}

function ContactUsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Contact Us | Vantage BC';

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Contact Vantage Business Centre in Downtown Vancouver for coworking spaces, private offices, virtual offices, and meeting rooms.'
    );

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, []);

  return (
    <main className="bg-white">
      <ContactHero />
      <ContactInquirySection />
      <ContactMapSection />
    </main>
  );
}

function WebsiteDevelopmentPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Website Development Services in Vancouver | Vantage BC';

    let metaDesc = document.querySelector('meta[name="description"]');
    const hadMeta = Boolean(metaDesc);
    const previousDesc = metaDesc?.getAttribute('content') || '';

    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Modern, high-performing, and professionally designed websites built in Vancouver by Vantage Business Centre.'
    );

    return () => {
      document.title = previousTitle;
      if (hadMeta) {
        metaDesc.setAttribute('content', previousDesc);
      } else {
        metaDesc.remove();
      }
    };
  }, []);

  return (
    <main className="bg-white">
      <WebsiteDevHero />
      <WebsiteDevHighlightsBar />
      <WebsiteDevIntroSection />
      <WhatWeBuild />
      <WebsiteProblems />
      <WebsiteDevPackages />
      <WebsitePlatformChoice />
      <WebsiteDevProcess />
      <WebsiteDevCompareTable />
      <WebsiteOwnership />
      <WebsiteDevIndustries />
      <WebsiteDevSeoSection />
      <WebsiteDevWhyVantage />
      <Testimonials />
      <FAQ
        heading={
          <>
            Common Questions About Website{' '}
            <span className="italic text-[#1d5ec4]">Development</span>
          </>
        }
        items={[
          {
            question: 'What types of websites do you build?',
            answer:
              'We build landing pages, starter websites, CMS-backed business websites, website redesigns, online stores, and custom web applications with admin panels.',
          },
          {
            question: 'Are all websites mobile-friendly and SEO-ready?',
            answer:
              'Yes. Every website is built with responsive layouts for phones, tablets, and desktops, alongside clean on-page SEO structure and fast-loading performance.',
          },
          {
            question: 'Can I update text and images myself after launch?',
            answer:
              'Yes. Our Business Website, Website Redesign, Online Store, and Web App packages include a content editor or admin panel plus a walkthrough on making edits.',
          },
          {
            question: 'Can my website grow as my business expands?',
            answer:
              'Yes. Every site is structured so you can add new service pages, blog posts, booking forms, or custom features over time without rebuilding from scratch.',
          },
          {
            question: 'What is excluded from the listed package prices?',
            answer:
              'Package prices cover design and development. Domain registration, web hosting, paid third-party plugins, and applicable taxes are billed separately.',
          },
        ]}
      />
      <WebsiteDevConsultationSection />
    </main>
  );
}

export default function App() {
  const [findOfficeOpen, setFindOfficeOpen] = useState(false);

  return (
    <BrowserRouter>
      <Navbar onOpenFindOffice={() => setFindOfficeOpen(true)} />
      <Routes>
        <Route
          path="/office-spaces/private-offices"
          element={
            <PrivateOfficePage
              onOpenFindOffice={() => setFindOfficeOpen(true)}
            />
          }
        />
        <Route
          path="/office-spaces/small-offices"
          element={<SmallOfficePage />}
        />
        <Route
          path="/office-spaces/pricing"
          element={<OfficePricingPage />}
        />
        <Route
          path="/insights/knowledge-hub"
          element={
            <InsightsPage
              key="knowledgeHub"
              config={INSIGHTS_PAGES.knowledgeHub}
            />
          }
        />
        <Route
          path="/insights/business-news"
          element={
            <InsightsPage
              key="businessNews"
              config={INSIGHTS_PAGES.businessNews}
            />
          }
        />
        <Route
          path="/insights/community"
          element={
            <InsightsPage key="community" config={INSIGHTS_PAGES.community} />
          }
        />
        <Route
          path="/insights/article/:slug"
          element={<InsightsArticlePage />}
        />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route
          path="/business-services/website-development"
          element={<WebsiteDevelopmentPage />}
        />
        <Route
          path="/resources/knowledge-hub"
          element={<InsightsPage config={INSIGHTS_PAGES.knowledgeHub} />}
        />
        <Route
          path="/resources/business-news"
          element={<InsightsPage config={INSIGHTS_PAGES.businessNews} />}
        />
        <Route
          path="/resources/community"
          element={<InsightsPage config={INSIGHTS_PAGES.community} />}
        />
        <Route
          path="*"
          element={<HomePage onOpenFindOffice={() => setFindOfficeOpen(true)} />}
        />
      </Routes>
      <Footer />
      <FindOfficeModal
        isOpen={findOfficeOpen}
        onClose={() => setFindOfficeOpen(false)}
      />
    </BrowserRouter>
  );
}
