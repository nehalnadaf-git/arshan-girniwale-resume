'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation<T extends HTMLElement>(
  options?: gsap.TweenVars & { trigger?: string; stagger?: number }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const { stagger, trigger, ...gsapOptions } = options || {};

    const ctx = gsap.context(() => {
      gsap.from(ref.current!, {
        opacity: 0,
        y: 20,           // reduced from 30 — snappier on mobile
        duration: 0.5,   // reduced from 0.6
        ease: 'power2.out',
        stagger: stagger || 0,
        scrollTrigger: {
          trigger: trigger || ref.current!,
          start: 'top 88%', // fires slightly earlier than before
          toggleActions: 'play none none none',
        },
        ...gsapOptions,
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}
