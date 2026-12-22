'use client';
import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './Icons';

export default function NavMenu({ waHref }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1000) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="menu-btn"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '✕' : '☰'}
      </button>
      {open && (
        <div className="mobile-drawer" role="dialog" aria-label="Menu navigasi">
          <a href="#top" onClick={close}>Beranda</a>
          <a href="#about" onClick={close}>Tentang &amp; Alur Kerja</a>
          <a href="#services" onClick={close}>Layanan</a>
          <a href="#projects" onClick={close}>Proyek</a>
          <a href="#experience" onClick={close}>Pengalaman</a>
          <a href="#blog" onClick={close}>Artikel</a>
          <a href="#faq" onClick={close}>FAQ</a>
          <a href="#contact" onClick={close}>Konsultasi</a>
          <a
            href={waHref || '#contact'}
            className="mobile-cta"
            {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            onClick={close}
          >
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
