/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SalonBookingModal } from './components/SalonBookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ToastContainer } from './components/ToastContainer';
import { IntroSplash } from './components/IntroSplash';

import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { StoreView } from './views/StoreView';
import { SalonView } from './views/SalonView';
import { GalleryView } from './views/GalleryView';
import { ContactView } from './views/ContactView';
import { AdminView } from './views/AdminView';
import { RegistrationView } from './views/RegistrationView';

const MainLayout: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [isHeaderLogoHidden, setIsHeaderLogoHidden] = useState<boolean>(true);

  // Modals & Registration Preselection
  const [selectedCourseForReg, setSelectedCourseForReg] = useState<string | undefined>(undefined);

  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);

  const handleNavigate = (view: string) => {
    if (view === 'courses') {
      const scrollToFormations = () => {
        const el = document.getElementById('home-formations-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      if (currentView !== 'home') {
        setCurrentView('home');
        window.setTimeout(scrollToFormations, 120);
      } else {
        scrollToFormations();
      }
      return;
    }
    setCurrentView(view);
  };

  const handleOpenRegistration = (courseId?: string) => {
    setSelectedCourseForReg(courseId);
    setCurrentView('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceForBooking(serviceId);
    setIsBookingModalOpen(true);
  };

  const handleSplashFlightStart = () => {
    // Keep header logo hidden during logo's flight animation
    setIsHeaderLogoHidden(true);
  };

  const handleSplashComplete = () => {
    // Reveal static header logo in navbar & unmount splash screen
    setIsHeaderLogoHidden(false);
    setShowSplash(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFFFFF] text-[#10241E]">
      {/* Intro Splash Overlay with smooth logo flight to top-left header */}
      {showSplash && (
        <IntroSplash
          onStartFlight={handleSplashFlightStart}
          onComplete={handleSplashComplete}
        />
      )}

      {/* Navbar with 3-zone contract */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenRegistration={() => handleOpenRegistration()}
        isLogoHidden={isHeaderLogoHidden}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenRegistration={handleOpenRegistration}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenRegistration={() => handleOpenRegistration()}
          />
        )}

        {currentView === 'store' && <StoreView />}

        {currentView === 'salon' && (
          <SalonView onOpenBooking={handleOpenBooking} />
        )}

        {currentView === 'gallery' && <GalleryView />}

        {currentView === 'contact' && <ContactView />}

        {currentView === 'register' && (
          <RegistrationView
            preselectedCourseId={selectedCourseForReg}
            onNavigateHome={() => setCurrentView('home')}
          />
        )}

        {currentView === 'admin' && <AdminView />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenRegistration={() => handleOpenRegistration()}
      />

      {/* Cart Drawer */}
      <CartDrawer onOpenCheckout={() => setIsCheckoutModalOpen(true)} />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
      />

      {/* Salon Booking Modal */}
      <SalonBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        preselectedServiceId={selectedServiceForBooking}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Toast Notification Stack */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
