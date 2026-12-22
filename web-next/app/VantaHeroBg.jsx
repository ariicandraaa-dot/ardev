'use client';
import { useEffect, useRef } from 'react';

export default function VantaHeroBg() {
  const hostRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let effect = null;
    let cancelled = false;

    Promise.all([import('three'), import('vanta/dist/vanta.net.min')])
      .then(([THREE, VantaNet]) => {
        if (cancelled || !hostRef.current) return;
        const NET = VantaNet.default || VantaNet;
        effect = NET({
          el: hostRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0xb38d38,
          backgroundColor: 0xfdfaf2,
          points: 9.0,
          maxDistance: 21.0,
          spacing: 19.0,
          showDots: true,
        });
      })
      .catch(() => {
        // Fallback diam-diam ke gradient CSS jika WebGL tidak tersedia
      });

    return () => {
      cancelled = true;
      try {
        effect?.destroy?.();
      } catch {
        // abaikan error cleanup
      }
    };
  }, []);

  return <div ref={hostRef} className="vanta-hero-bg" aria-hidden="true" />;
}
