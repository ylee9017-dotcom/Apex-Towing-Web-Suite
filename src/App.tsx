/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileStickyBar } from './components/layout/MobileStickyBar';
import { EmergencyRequestModal } from './components/dispatch/EmergencyRequestModal';
import { SafetyChecklistModal } from './components/dispatch/SafetyChecklistModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import {
  ServiceDetailPage,
  EmergencyTowingPage,
  JumpStartPage,
  FlatTirePage,
  LockoutPage,
  FuelDeliveryPage,
  WinchRecoveryPage,
  HeavyDutyPage,
  MotorcyclePage,
  LongDistancePage
} from './pages/ServiceDetailPage';
import { ServiceAreasHubPage } from './pages/ServiceAreasHubPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { CommercialFleetPage } from './pages/CommercialFleetPage';
import { PricingPage } from './pages/PricingPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BlogHubPage } from './pages/BlogHubPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function PageRouter() {
  const { currentPath } = useNavigation();
  const path = currentPath.replace(/\/+$/, '') || '/';

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesHubPage />;
  if (path === '/services/emergency-towing') return <EmergencyTowingPage />;
  if (path === '/services/jump-start') return <JumpStartPage />;
  if (path === '/services/flat-tire') return <FlatTirePage />;
  if (path === '/services/lockout') return <LockoutPage />;
  if (path === '/services/fuel-delivery') return <FuelDeliveryPage />;
  if (path === '/services/winch-recovery') return <WinchRecoveryPage />;
  if (path === '/services/heavy-duty') return <HeavyDutyPage />;
  if (path === '/services/motorcycle-specialty') return <MotorcyclePage />;
  if (path === '/services/long-distance') return <LongDistancePage />;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    return <ServiceDetailPage slug={slug} />;
  }

  if (path === '/locations') return <ServiceAreasHubPage />;
  if (path.startsWith('/locations/')) {
    const slug = path.replace('/locations/', '');
    return <LocationDetailPage slug={slug} />;
  }

  if (path === '/commercial-fleet') return <CommercialFleetPage />;
  if (path === '/pricing') return <PricingPage />;
  if (path === '/reviews') return <ReviewsPage />;
  if (path === '/blog') return <BlogHubPage />;
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    return <BlogPostPage slug={slug} />;
  }

  if (path === '/faq') return <FAQPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/privacy-policy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <NavigationProvider>
      <div className="min-h-screen flex flex-col bg-[#0D0F12] text-slate-100">
        <Header />
        <main id="main-content" className="flex-1 pb-16 lg:pb-0">
          <PageRouter />
        </main>
        <Footer />
        <MobileStickyBar />
        <EmergencyRequestModal />
        <SafetyChecklistModal />
      </div>
    </NavigationProvider>
  );
}
