'use client';
import { useState } from 'react';
import { API } from '../lib/api';

export default function ContactForm() {
  const [state, setState] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    setErrorMsg('');
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const firstErr = err.errors ? Object.values(err.errors).flat()[0] : null;
        throw new Error(firstErr || err.message || 'Gagal mengirim. Coba lagi.');
      }
      e.target.reset();
      setState('ok');
    } catch (err) {
      setErrorMsg(err?.message === 'Failed to fetch' ? 'API belum aktif. Pastikan server Laravel berjalan di port 8000.' : (err?.message || 'Gagal mengirim. Coba lagi.'));
      setState('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
      />
      <input name="name" placeholder="Nama" required maxLength={100} />
      <input name="email" type="email" placeholder="Email" required maxLength={150} />
      <textarea name="message" placeholder="Pesan" rows={5} required maxLength={3000} />
      <button disabled={state === 'sending'}>{state === 'sending' ? 'Mengirim…' : 'Kirim pesan'}</button>
      {state === 'ok' && <p className="ok">Terkirim, terima kasih!</p>}
      {state === 'error' && <p className="err">{errorMsg || 'Gagal mengirim. Coba lagi.'}</p>}
    </form>
  );
}
