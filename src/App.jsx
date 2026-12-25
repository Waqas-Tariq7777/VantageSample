import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import FindOfficeModal from './components/FindOfficeModal';
import Hero from './components/Hero';
import SmallOfficeHero from './components/SmallOfficeHero';
import SmallOfficeIntro from './components/SmallOfficeIntro';
import SmallOfficePlansPricing from './components/SmallOfficePlansPricing';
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
      <SmallOfficePlansPricing />
      <StudioOfficeTiers />
      <TeamSizePricing />
      <OfficeCostBreakdown />
      <FAQ />
      <WorkspaceCtaBanner />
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
