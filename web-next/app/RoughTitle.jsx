'use client';
import { useEffect, useRef } from 'react';
import { annotate } from 'rough-notation';

export default function RoughTitle({ children, type = 'highlight', color = 'rgba(232, 208, 143, 0.55)', strokeWidth = 2 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const annotation = annotate(el, {
      type,
      color,
      strokeWidth,
      animationDuration: 750,
      multiline: true,
      padding: [2, 6],
    });

    const show = () => annotation.show();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      annotation.animate = false;
      show();
      return () => annotation.remove();
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setTimeout(show, 220);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      annotation.remove();
    };
  }, [type, color, strokeWidth]);

  return (
    <em ref={ref} className="rough-word">
      {children}
    </em>
  );
}
