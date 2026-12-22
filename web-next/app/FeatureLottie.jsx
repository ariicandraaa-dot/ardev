'use client';
import { useEffect, useRef } from 'react';
import { Lottie } from 'lottie-react';
import orbitData from './lottie/feature-orbit.json';

export default function FeatureLottie() {
  const lottieRef = useRef(null);

  useEffect(() => {
    const inst = lottieRef.current;
    if (!inst) return;
    inst.setSpeed(0.42);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inst.pause();
    }
  }, []);

  return (
    <div className="feature-lottie" aria-hidden="true">
      <Lottie
        lottieRef={lottieRef}
        animationData={orbitData}
        loop
        autoplay
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
