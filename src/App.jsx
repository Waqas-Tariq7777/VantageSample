import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import FindOfficeModal from './components/FindOfficeModal';
import Hero from './components/Hero';
import PricingHero from './components/PricingHero';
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

export default function App() {
  const [findOfficeOpen, setFindOfficeOpen] = useState(false);

  return (
    <BrowserRouter>
      <Navbar onOpenFindOffice={() => setFindOfficeOpen(true)} />
      <Routes>
        <Route
          path="/office-spaces/small-offices"
          element={<SmallOfficePage />}
        />
        <Route
          path="/office-spaces/pricing"
          element={<OfficePricingPage />}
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
