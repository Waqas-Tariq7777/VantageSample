import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import FindOfficeModal from './components/FindOfficeModal';
import Hero from './components/Hero';
import SmallOfficeHero from './components/SmallOfficeHero';
import SmallOfficeIntro from './components/SmallOfficeIntro';
import SmallOfficePlansPricing from './components/SmallOfficePlansPricing';
import PrivateOfficePlansPricing from './components/PrivateOfficePlansPricing';
import OfficeCostBreakdown from './components/OfficeCostBreakdown';
import TeamSizePricing from './components/TeamSizePricing';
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
import privateOfficePhoto from './assets/alesia-kazantceva-VWcPlbHglYc-unsplash.jpg';
import privateOfficeRoomPhoto from './assets/unknown-wong-bXmfBgobSMI-unsplash.jpg';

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
      <OfficeCostBreakdown />
      <TeamSizePricing />
      <WhySmallOffices />
      <SmallOfficeLocation />
      <MoveInGrowthPlan />
      <Testimonials />
      <FAQ />
      <WorkspaceCtaBanner />
    </main>
  );
}

function PrivateOfficePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Private Office Space for Rent in Vancouver | Vantage BC';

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
      'Explore private office space for rent in Downtown Vancouver. Flexible monthly private offices at Vantage Business Centre starting at $550/month.'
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
      <SmallOfficeHero
        eyebrow="PRIVATE OFFICE SOLUTIONS"
        headingPrefix="Private Office Space for Rent in"
        headingHighlight="Downtown Vancouver"
        description="Enjoy a private and professional office in Downtown Vancouver with flexible monthly options. Vantage provides a focused working environment for professionals and businesses that need privacy without the complexity of traditional office leasing."
        image={privateOfficePhoto}
        imageAlt="Modern private office space with natural light at Vantage Business Centre in Downtown Vancouver"
      />
      <ConnectFocusGrow />
      <SmallOfficeIntro
        eyebrow="MODERN OFFICE SOLUTIONS"
        heading="Flexible Private Offices Designed for Business Growth"
        paragraphs={[
          'Traditional office leasing can be expensive, restrictive, and difficult to scale. At Vantage Business Centre, we provide flexible private office solutions that help businesses operate professionally without long-term commitments or unnecessary overhead costs.',
          'Whether you need a compact office for focused work or a larger office for your growing team, our private office solutions are designed around flexibility, professionalism, and productivity.',
        ]}
        image={privateOfficeRoomPhoto}
        imageAlt="Private office suite interior at Vantage Business Centre"
      />
      <PrivateOfficePlansPricing />
      <OfficeCostBreakdown />
      <TeamSizePricing />
      <WhySmallOffices
        eyebrow="Why Private Offices"
        heading="A Quiet, Professional Office Built Around Your Business"
        description="Our private offices combine the confidentiality and credibility of a dedicated office suite with the convenience and flexibility modern businesses expect in Downtown Vancouver."
        points={[
          'Dedicated private office environment',
          'Flexible monthly membership terms',
          'High-speed internet & business amenities',
          'Access to bookable meeting rooms',
          'Prestigious 515 West Pender St address',
          'Near Waterfront Station & transit',
          'Professional reception & mail handling',
          'Room to scale into larger team suites',
        ]}
        image={privateOfficeRoomPhoto}
        imageAlt="Private office workstation at Vantage Business Centre in Downtown Vancouver"
      />
      <SmallOfficeLocation
        headingPrefix="Private Offices in the Heart of"
        description="Give your business a private office with a prestigious Downtown Vancouver address. Enjoy convenient access to transit, restaurants, cafés, and key business destinations."
      />
      <MoveInGrowthPlan />
      <Testimonials />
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
          path="/office-spaces/private-offices"
          element={<PrivateOfficePage />}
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
