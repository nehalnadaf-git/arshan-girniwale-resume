'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const logos = [
  {
    name: 'Python',
    svg: (
      <svg width="110" height="40" viewBox="0 0 110 40">
        <circle cx="16" cy="20" r="12" fill="#3572A5" />
        <text x="16" y="24" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">Py</text>
        <text x="36" y="26" fill="#2A2522" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif">Python</text>
      </svg>
    ),
  },
  {
    name: 'TensorFlow',
    svg: (
      <svg width="140" height="40" viewBox="0 0 140 40">
        <polygon points="16,8 28,15 28,29 16,36 4,29 4,15" fill="#FF6F00" />
        <text x="16" y="24" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">TF</text>
        <text x="38" y="26" fill="#2A2522" fontSize="14" fontWeight="600" fontFamily="Inter, sans-serif">TensorFlow</text>
      </svg>
    ),
  },
  {
    name: 'PyTorch',
    svg: (
      <svg width="120" height="40" viewBox="0 0 120 40">
        <circle cx="16" cy="20" r="11" fill="#EE4C2C" />
        <circle cx="16" cy="14" r="3" fill="white" />
        <text x="36" y="26" fill="#2A2522" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">PyTorch</text>
      </svg>
    ),
  },
  {
    name: 'Scikit-Learn',
    svg: (
      <svg width="150" height="40" viewBox="0 0 150 40">
        <ellipse cx="16" cy="20" rx="12" ry="10" fill="#F89939" />
        <ellipse cx="16" cy="20" rx="7" ry="6" fill="#3499CD" />
        <text x="36" y="26" fill="#2A2522" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">Scikit-Learn</text>
      </svg>
    ),
  },
  {
    name: 'XGBoost',
    svg: (
      <svg width="130" height="40" viewBox="0 0 130 40">
        <rect x="4" y="8" width="24" height="24" rx="4" fill="#189AB4" />
        <text x="16" y="24" textAnchor="middle" fill="white" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">XG</text>
        <text x="36" y="26" fill="#2A2522" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">XGBoost</text>
      </svg>
    ),
  },
  {
    name: 'Flask',
    svg: (
      <svg width="100" height="40" viewBox="0 0 100 40">
        <path d="M12 6 L16 20 Q16 30 10 34 Q20 36 22 30 L20 20 L24 6 Z" fill="#2A2522" />
        <text x="34" y="26" fill="#2A2522" fontSize="16" fontWeight="500" fontFamily="Inter, sans-serif">Flask</text>
      </svg>
    ),
  },
  {
    name: 'Streamlit',
    svg: (
      <svg width="135" height="40" viewBox="0 0 135 40">
        <polygon points="16,10 28,20 16,30 4,20" fill="#FF4B4B" />
        <text x="36" y="26" fill="#2A2522" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">Streamlit</text>
      </svg>
    ),
  },
  {
    name: 'Pandas',
    svg: (
      <svg width="110" height="40" viewBox="0 0 110 40">
        <rect x="6" y="10" width="8" height="20" rx="2" fill="#150458" />
        <rect x="18" y="10" width="8" height="20" rx="2" fill="#E70488" />
        <text x="34" y="26" fill="#2A2522" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">Pandas</text>
      </svg>
    ),
  },
  {
    name: 'YOLOv8',
    svg: (
      <svg width="120" height="40" viewBox="0 0 120 40">
        <rect x="4" y="8" width="24" height="24" rx="4" fill="#00BFAE" />
        <text x="16" y="24" textAnchor="middle" fill="white" fontSize="9" fontWeight="800" fontFamily="Inter, sans-serif">v8</text>
        <text x="36" y="26" fill="#2A2522" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">YOLOv8</text>
      </svg>
    ),
  },
];

export default function LogoMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      /* Section fades + slides up with scale */
      gsap.from(sectionRef.current!, {
        opacity: 0,
        y: 50,
        scale: 0.97,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: 'top 92%',
          toggleActions: 'play none none none',
        },
      });

      /* Logos stagger in with spring bounce */
      if (trackRef.current) {
        gsap.from(trackRef.current.children, {
          opacity: 0,
          y: 24,
          scale: 0.88,
          duration: 0.6,
          ease: 'back.out(1.6)',
          stagger: 0.03,
          scrollTrigger: {
            trigger: sectionRef.current!,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const allLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section ref={sectionRef} className="py-4 md:py-8 overflow-hidden">
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #F0EBE3, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #F0EBE3, transparent)' }} />

        <div ref={trackRef} className="flex animate-marquee">
          {allLogos.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex-shrink-0 mx-4 md:mx-10 opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-200 cursor-default"
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
