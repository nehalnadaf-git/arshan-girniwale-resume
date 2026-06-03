'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Slide-down entrance on load */
  useEffect(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 0.7,
      ease: 'back.out(1.4)',
      delay: 0.1,
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navItems = ['Work', 'Resume', 'About', 'Contact'];

  return (
    <>
      {/* Floating glassmorphism navbar */}
      <div ref={navRef} className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pt-3 md:pt-4">
        <nav
          className={`w-full max-w-[860px] flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'shadow-lg' : 'shadow-sm'
          }`}
          style={{
            height: '52px',
            borderRadius: '14px',
            backgroundColor: 'rgba(245, 241, 235, 0.15)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(200, 192, 182, 0.2)',
            padding: '0 20px',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            className="text-lg md:text-xl font-extrabold tracking-tight"
            style={{ color: '#E8732E', fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            ANG
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <span
                key={item}
                className="text-[13px] font-medium cursor-pointer transition-colors duration-200 hover:text-[#E8732E]"
                style={{ color: '#5A5550', fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ color: '#2A2522' }}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile fullscreen menu overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'rgba(240, 235, 227, 0.97)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, i) => (
            <span
              key={item}
              className="text-2xl font-bold uppercase tracking-wider cursor-default transition-all duration-300"
              style={{
                color: '#2A2522',
                fontFamily: "'Inter', system-ui, sans-serif",
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: menuOpen ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
              }}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </span>
          ))}
          <div
            className="mt-4 w-12 h-0.5 rounded-full"
            style={{ backgroundColor: '#E8732E' }}
          />
        </div>
      </div>
    </>
  );
}
