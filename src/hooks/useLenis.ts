'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      duration: 1.4,
    });

    lenisRef.current = lenis;
    // Expose for Navbar scroll-to
    (window as unknown as Record<string, unknown>).__lenis = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      (window as unknown as Record<string, unknown>).__lenis = undefined;
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return lenisRef;
}
