'use client';
import { useEffect, useState } from 'react';

export default function Effects() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups = [];
    const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };

    // Scroll reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.05 });
    document.querySelectorAll('.section-head, .bento-card, .card, .timeline li, .terminal-card, .post-list, .faq details, .contact-box').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 55}ms`;
      io.observe(el);
    });
    cleanups.push(() => io.disconnect());

    // Sticky header state + back to top
    const nav = document.querySelector('.nav');
    on(window, 'scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 10);
      setShowTop(window.scrollY > 500);
    }, { passive: true });

    if (fine) {
      // Subtle custom cursor
      const dot = document.getElementById('cursor-dot');
      const ring = document.getElementById('cursor-ring');
      if (dot && ring) {
        document.body.classList.add('has-cursor');
        let tx = 0, ty = 0, rx = 0, ry = 0, raf;
        on(window, 'mousemove', (e) => {
          tx = e.clientX; ty = e.clientY;
          dot.style.transform = `translate(${tx}px, ${ty}px)`;
          const el = e.target instanceof Element ? e.target : null;
          ring.classList.toggle('hover', !!el?.closest('a, button, input, textarea, summary, .card'));
        });
        const loop = () => { rx += (tx - rx) * 0.16; ry += (ty - ry) * 0.16; ring.style.transform = `translate(${rx}px, ${ry}px)`; raf = requestAnimationFrame(loop); };
        loop();
        cleanups.push(() => { cancelAnimationFrame(raf); document.body.classList.remove('has-cursor'); });
      }
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div id="cursor-ring" className="cursor-ring" />
      <div id="cursor-dot" className="cursor-dot" />
      <button
        aria-label="Kembali ke atas"
        className={`to-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >↑</button>
    </>
  );
}
