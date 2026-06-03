'use client';

import { useCallback } from 'react';
import { useLenis } from '@/hooks/useLenis';
import Navbar from '@/components/Navbar';

import HeroSection from '@/sections/HeroSection';
import LogoMarquee from '@/sections/LogoMarquee';
import StatsSection from '@/sections/StatsSection';
import WorkFinderSection from '@/sections/WorkFinderSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import SocialSection from '@/sections/SocialSection';
import FooterSection from '@/sections/FooterSection';

function App() {
  const lenisRef = useLenis();

  const handleGoToTop = useCallback(() => {
    lenisRef.current?.scrollTo(0, { duration: 1.5 });
  }, [lenisRef]);

  return (
    <div className="dot-grid-bg min-h-screen">
      <Navbar />

      <main>
        <HeroSection />
        <LogoMarquee />
        <StatsSection />
        <WorkFinderSection />
        <TestimonialsSection />
        <SocialSection onGoToTop={handleGoToTop} />
      </main>

      <FooterSection />

    </div>
  );
}

export default App;
