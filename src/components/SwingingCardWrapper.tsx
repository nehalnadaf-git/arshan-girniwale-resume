'use client';

import { useEffect, useRef, useCallback, type ReactNode } from 'react';
import gsap from 'gsap';

/* ═══════════════════════════════════════════════════════════════
 *  SwingingCardWrapper
 *  ─────────────────────────────────────────────────────────────
 *  Wraps any child and applies a physically realistic
 *  3D hanging-lanyard hover effect using GSAP.
 *
 *  ▸ Pivot at "50% -100px" — swings from an invisible clip above
 *  ▸ rotationX / rotationY for 3D tilt  (max ±15°)
 *  ▸ rotationZ for lateral lanyard sway  (max ±5°)
 *  ▸ Elastic pendulum release on mouse/touch leave
 *  ▸ Full touch support via onTouchMove / onTouchEnd
 * ═══════════════════════════════════════════════════════════════ */

interface SwingingCardWrapperProps {
  children: ReactNode;
  /** Extra classes on the outer hover-zone */
  className?: string;
  /** Maximum tilt in degrees (default 15) */
  maxTilt?: number;
  /** Maximum Z-rotation / lateral sway in degrees (default 5) */
  maxSway?: number;
  /** Perspective depth in px (default 1200) */
  perspective?: number;
}

export default function SwingingCardWrapper({
  children,
  className = '',
  maxTilt = 15,
  maxSway = 5,
  perspective = 1200,
}: SwingingCardWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  /* ── Stamp permanent 3D properties directly (no ctx so no revert) ── */
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.set(cardRef.current, {
      transformPerspective: perspective,
      transformOrigin: '50% -100px',
    });
  }, [perspective]);

  /* ── Shared tilt logic (used by both mouse and touch) ── */
  const applyTilt = useCallback(
    (clientX: number, clientY: number) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Normalise to [-1, 1]
      const nx = Math.max(-1, Math.min(1, (clientX - cx) / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (clientY - cy) / (rect.height / 2)));

      gsap.to(cardRef.current, {
        rotationY: nx * maxTilt,
        rotationX: -ny * maxTilt,
        rotationZ: nx * maxSway,
        duration: 0.6,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    },
    [maxTilt, maxSway],
  );

  /* ── Shared release logic ── */
  const applyRelease = useCallback(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotationX: 0,
      rotationY: 0,
      rotationZ: 0,
      duration: 1.5,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto',
    });
  }, []);

  /* ── Mouse handlers ── */
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => applyTilt(e.clientX, e.clientY),
    [applyTilt],
  );
  const handleMouseLeave = useCallback(() => applyRelease(), [applyRelease]);

  /* ── Touch handlers ── */
  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];
      if (!touch) return;
      applyTilt(touch.clientX, touch.clientY);
    },
    [applyTilt],
  );
  const handleTouchEnd = useCallback(() => applyRelease(), [applyRelease]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div ref={cardRef}>
        {children}
      </div>
    </div>
  );
}
