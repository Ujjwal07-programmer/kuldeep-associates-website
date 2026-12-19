import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ServiceItem } from './data/firmData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { ServicesBento } from './components/ServicesBento';
import { ServiceDrawer } from './components/ServiceDrawer';
import { AboutTimeline } from './components/AboutTimeline';
import { FounderProfile } from './components/FounderProfile';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { FaqAccordion } from './components/FaqAccordion';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-ink">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#services"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian"
        >
          Skip to services
        </a>

        <Navbar />

        <main>
          <Hero />
          <StatsBar />
          <ServicesBento onSelectService={setSelectedService} />
          <AboutTimeline />
          <FounderProfile />
          <ProcessSection />
          <Testimonials />
          <FaqAccordion />
          <ContactSection />
        </main>

        <Footer onSelectService={setSelectedService} />

        {/* Interactive Service Detail Slide-Over Drawer */}
        <ServiceDrawer
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />

        {/* Persistent Pulsing WhatsApp Quick-Chat Button */}
        <WhatsAppFab />
      </div>
    </MotionConfig>
  );
};

export default App;
