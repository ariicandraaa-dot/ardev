'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { API } from '../../lib/api';
import './admin.css';

const tags = (r) => (Array.isArray(r.tags) ? r.tags : []);
const TABS = {
  dashboard: { label: 'Dashboard', kind: 'dashboard', icon: '⌂' },
  profile: { label: 'Profil & Hero', kind: 'object', icon: '☺', fields: [
    ['brand', 'Nama brand (logo)'], ['name', 'Nama lengkap'], ['title', 'Judul utama (H1)'], ['badge', 'Badge hero'],
    ['subtitle', 'Subjudul (hitam)'], ['subtitle_em', 'Subjudul (biru)'], ['tagline', 'Tagline', 'area'],
    ['about', 'Tentang', 'area'], ['email', 'Email'], ['whatsapp', 'WhatsApp (62812…)'], ['location', 'Lokasi'], ['hero_image', 'URL Foto Hero (/images/hero.jpg)'],
  ] },
  poster: { label: 'Poin Poster', kind: 'strings', icon: '▤' },
  posts: { label: 'Artikel & Wawasan', single: 'Artikel', kind: 'crud', icon: '✎', title: 'title', sub: 'excerpt',
    fields: [['title', 'Judul'], ['excerpt', 'Ringkasan', 'area'], ['body', 'Isi', 'area'], ['published_at', 'Tanggal terbit (kosong = draft)', 'date']],
    cols: [['Tanggal', (r) => (r.published_at ? String(r.published_at).slice(0, 10) : '—')],
      ['Status', (r) => <span className={`tag ${r.published_at ? 'ok' : 'draft'}`}>{r.published_at ? 'Aktif' : 'Draft'}</span>]] },
  projects: { label: 'Galeri Proyek', single: 'Proyek', kind: 'crud', icon: '▣', title: 'title', sub: 'description',
    fields: [['title', 'Judul'], ['description', 'Deskripsi', 'area'], ['url', 'URL'], ['image', 'URL Gambar (/images/project-1.jpg)'], ['tags', 'Tag (pisah koma)', 'tags'], ['sort', 'Urutan', 'number']],
    cols: [['Tag', (r) => tags(r).map((t) => <span key={t} className="tag blue">{t}</span>)], ['Urutan', (r) => r.sort]] },
  services: { label: 'Layanan', kind: 'list', icon: '☰', blank: { i: '✨', t: '', d: '' },
    fields: [['i', 'Ikon (emoji)'], ['t', 'Judul'], ['d', 'Deskripsi', 'area']] },
  steps: { label: 'Alur Kerja', kind: 'strings', icon: '⇢' },
  faqs: { label: 'FAQ', kind: 'list', icon: '?', blank: { q: '', a: '' }, fields: [['q', 'Pertanyaan'], ['a', 'Jawaban', 'area']] },
  skills: { label: 'Skill', single: 'Skill', kind: 'crud', icon: '◆', title: 'name',
    fields: [['name', 'Nama'], ['group', 'Grup'], ['sort', 'Urutan', 'number']],
    cols: [['Grup', (r) => <span className="tag blue">{r.group}</span>], ['Urutan', (r) => r.sort]] },
  experiences: { label: 'Pengalaman', single: 'Pengalaman', kind: 'crud', icon: '⏱', title: 'role', sub: 'company',
    fields: [['role', 'Posisi'], ['company', 'Perusahaan'], ['period', 'Periode'], ['summary', 'Ringkasan', 'area'], ['sort', 'Urutan', 'number']],
    cols: [['Periode', (r) => r.period], ['Urutan', (r) => r.sort]] },
  messages: { label: 'Kontak / Inbox', kind: 'messages', icon: '✉' },
};
const NAV = [
  [null, ['dashboard']],
  ['Konten & Media', ['profile', 'posts', 'projects', 'poster']],
  ['Layanan & Program', ['services', 'steps', 'faqs']],
  ['Profil & Komunikasi', ['skills', 'experiences', 'messages']],
];

export default function Admin() {
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('dashboard');
  const [shut, setShut] = useState({});
  const [toast, setToast] = useState('');

  useEffect(() => { setToken(localStorage.getItem('admin_token')); setReady(true); }, []);
  const notify = (m) => { setToast(m); setTimeout(() => setToast(''), 2500); };
  const logout = useCallback(() => { localStorage.removeItem('admin_token'); setToken(null); }, []);

  const api = useCallback(async (path, method = 'GET', body) => {
    const res = await fetch(`${API}/api/admin/${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) { logout(); throw new Error('Sesi berakhir'); }
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const firstErr = err.errors ? Object.values(err.errors).flat()[0] : null;
      throw new Error(firstErr || err.message || 'Gagal');
    }
    return res.json();
  }, [token, logout]);

  const today = useMemo(() => new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }), []);

  if (!ready) return null;
  if (!token) return <Login onLogin={(t) => { localStorage.setItem('admin_token', t); setToken(t); }} />;

  const cur = TABS[tab];
  return (
    <div className="adm">
      <aside>
        <div className="brand"><span className="mark">A</span><b>Ar Dev</b></div>
        <nav>
          {NAV.map(([group, ids]) => (
            <div key={group || 'top'} className="grp">
              {group && (
                <button className="gh" onClick={() => setShut((s) => ({ ...s, [group]: !s[group] }))}>
                  {group.toUpperCase()}<i>{shut[group] ? '⌄' : '⌃'}</i>
                </button>
              )}
              {!shut[group] && ids.map((id) => (
                <button key={id} className={`ni ${id === tab ? 'on' : ''}`} onClick={() => setTab(id)}>
                  <i>{TABS[id].icon}</i>{TABS[id].label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="me">
          <span className="av sm">SA</span>
          <div><b>Super Admin</b><small>admin</small></div>
          <button title="Keluar" onClick={() => api('logout', 'POST').catch(() => {}).finally(logout)}>⎋</button>
        </div>
      </aside>

      <div className="main">
        <header className="top">
          <span className="date">▦ {today}</span>
          <span className="grow" />
          <a className="site" href="/" target="_blank" rel="noreferrer">Lihat Website ↗</a>
          <span className="av">AD</span>
        </header>
        <div className="content">
          {cur.kind === 'dashboard' ? <Dashboard api={api} go={setTab} />
            : cur.kind === 'crud' ? <Crud key={tab} id={tab} tab={cur} api={api} notify={notify} />
            : cur.kind === 'messages' ? <Messages api={api} notify={notify} tab={cur} />
            : <Settings key={tab} id={tab} tab={cur} api={api} notify={notify} />}
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Head({ crumb, title, action }) {
  return (
    <div className="head">
      <div>
        <div className="crumb">{crumb} <span>›</span> <em>{title.sub}</em></div>
        <h1>{title.main}</h1>
      </div>
      {action}
    </div>
  );
}

function Login({ onLogin }) {
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    setErr('');
    const res = await fetch(`${API}/api/admin/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    }).catch(() => null);
    if (!res) return setErr('API tidak dapat dihubungi');
    const j = await res.json().catch(() => ({}));
    res.ok ? onLogin(j.token) : setErr(j.message || 'Login gagal');
  }
  return (
    <div className="login">
      <form onSubmit={submit}>
        <div className="brand dark"><span className="mark">A</span><b>Ar Dev</b></div>
        <h1>Masuk ke Admin</h1>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button>Masuk</button>
        {err && <p className="err">{err}</p>}
      </form>
    </div>
  );
}

function Field({ def, value, onChange }) {
  const [, label, type] = def;
  const v = value ?? '';
  return (
    <label>
      <span>{label}</span>
      {type === 'area'
        ? <textarea rows={4} value={v} onChange={(e) => onChange(e.target.value)} />
        : <input type={type === 'number' ? 'number' : type === 'date' ? 'date' : 'text'} value={v} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

function Dashboard({ api, go }) {
  const [n, setN] = useState({});
  useEffect(() => {
    Promise.all(['posts', 'projects', 'skills', 'experiences', 'messages'].map((r) => api(r).then((x) => [r, x.length])))
      .then((e) => setN(Object.fromEntries(e))).catch(() => {});
  }, [api]);
  const cards = [['posts', 'Artikel'], ['projects', 'Proyek'], ['skills', 'Skill'], ['experiences', 'Pengalaman'], ['messages', 'Pesan masuk']];
  return (
    <>
      <Head crumb="Admin" title={{ main: 'Dashboard', sub: 'Ringkasan' }} />
      <div className="stats">
        {cards.map(([k, l]) => (
          <button key={k} className="stat" onClick={() => go(k)}><span>{l}</span><b>{n[k] ?? '…'}</b></button>
        ))}
      </div>
    </>
  );
}

/** Editor pengaturan (object / daftar teks / daftar objek) */
function Settings({ id, tab, api, notify }) {
  const [data, setData] = useState(null);
  useEffect(() => { api('settings').then((s) => setData(s[id])).catch((e) => notify(e.message)); }, [api, id]); // eslint-disable-line
  if (data === null) return <p>Memuat…</p>;
  const save = () => api('settings', 'PUT', { [id]: data }).then(() => notify('Tersimpan ✓')).catch((e) => notify(e.message));
  const set = (fn) => setData((d) => fn(structuredClone(d)));

  return (
    <>
      <Head crumb={tab.label} title={{ main: tab.label, sub: 'Edit' }} action={<button className="primary" onClick={save}>Simpan perubahan</button>} />
      <div className="card form">
        {tab.kind === 'object' && tab.fields.map((f) => (
          <Field key={f[0]} def={f} value={data[f[0]]} onChange={(v) => set((d) => { d[f[0]] = v; return d; })} />
        ))}
        {tab.kind === 'strings' && (
          <>
            {data.map((s, i) => (
              <div key={i} className="row">
                <input value={s} onChange={(e) => set((d) => { d[i] = e.target.value; return d; })} />
                <button className="del" onClick={() => set((d) => { d.splice(i, 1); return d; })}>Delete</button>
              </div>
            ))}
            <button className="ghost" onClick={() => set((d) => { d.push(''); return d; })}>+ Tambah</button>
          </>
        )}
        {tab.kind === 'list' && (
          <>
            {data.map((item, i) => (
              <div key={i} className="item">
                {tab.fields.map((f) => (
                  <Field key={f[0]} def={f} value={item[f[0]]} onChange={(v) => set((d) => { d[i][f[0]] = v; return d; })} />
                ))}
                <button className="del" onClick={() => set((d) => { d.splice(i, 1); return d; })}>Delete</button>
              </div>
            ))}
            <button className="ghost" onClick={() => set((d) => { d.push({ ...tab.blank }); return d; })}>+ Tambah</button>
          </>
        )}
      </div>
    </>
  );
}

function Table({ cols, rows, empty, children }) {
  return (
    <div className="card tbl">
      {children}
      <table>
        <thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows}{!rows.length && <tr><td colSpan={cols.length} className="muted">{empty}</td></tr>}</tbody>
      </table>
    </div>
  );
}

/** CRUD tabel database, gaya tabel Filament */
function Crud({ id, tab, api, notify }) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(null);
  const [q, setQ] = useState('');
  const [desc, setDesc] = useState(false);
  const [sel, setSel] = useState([]);
  const load = useCallback(() => api(id).then(setRows).catch((e) => notify(e.message)), [api, id]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const shown = useMemo(() => {
    const f = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
    return desc ? [...f].reverse() : f;
  }, [rows, q, desc]);

  const edit = (row) => setForm({ ...row, tags: Array.isArray(row.tags) ? row.tags.join(', ') : row.tags, published_at: row.published_at ? String(row.published_at).slice(0, 10) : '' });
  const save = async () => {
    try {
      await api(form.id ? `${id}/${form.id}` : id, form.id ? 'PUT' : 'POST', form);
      setForm(null); notify('Tersimpan ✓'); load();
    } catch (e) { notify(e.message); }
  };
  const visibleIds = shown.map((r) => r.id);
  const selectedVisible = visibleIds.filter((i) => sel.includes(i));
  const allSelected = shown.length > 0 && selectedVisible.length === shown.length;
  const del = async (ids) => {
    if (!ids.length || !confirm(`Hapus ${ids.length} item?`)) return;
    const results = await Promise.allSettled(ids.map((i) => api(`${id}/${i}`, 'DELETE')));
    const succeeded = ids.filter((_, idx) => results[idx].status === 'fulfilled');
    const failed = results.length - succeeded.length;
    setSel((s) => s.filter((x) => !succeeded.includes(x)));
    notify(failed ? `${succeeded.length} dihapus, ${failed} gagal` : 'Terhapus ✓');
    load();
  };
  const toggleAll = (c) => setSel((s) => (c ? [...new Set([...s, ...visibleIds])] : s.filter((x) => !visibleIds.includes(x))));

  return (
    <>
      <Head crumb={tab.label} title={{ main: tab.label, sub: 'List' }} action={<button className="primary" onClick={() => setForm({})}>New {tab.single}</button>} />
      <Table cols={['', 'Judul', ...tab.cols.map((c) => c[0]), '']} empty="Belum ada data." rows={shown.map((r) => (
        <tr key={r.id}>
          <td><input type="checkbox" checked={sel.includes(r.id)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, r.id] : s.filter((x) => x !== r.id)))} /></td>
          <td><b className="t">{r[tab.title]}</b>{tab.sub && <div className="sub">{r[tab.sub]}</div>}</td>
          {tab.cols.map((c) => <td key={c[0]}>{c[1](r)}</td>)}
          <td className="act"><button className="lnk" onClick={() => edit(r)}>✎ Edit</button><button className="lnk red" onClick={() => del([r.id])}>🗑 Delete</button></td>
        </tr>
      ))}>
        <div className="bar">
          <button className="sort" title="Urutkan terbalik" onClick={() => setDesc((d) => !d)}>⇅</button>
          {selectedVisible.length > 0 && <button className="del" onClick={() => del(selectedVisible)}>Hapus {selectedVisible.length} terpilih</button>}
          <span className="grow" />
          <div className="search"><i>⌕</i><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        </div>
      </Table>
      {shown.length > 0 && <label className="all"><input type="checkbox" checked={allSelected} onChange={(e) => toggleAll(e.target.checked)} /> Pilih semua</label>}
      {form && (
        <div className="modal" onClick={() => setForm(null)}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            <h3>{form.id ? 'Edit' : 'Tambah'} {tab.single}</h3>
            {tab.fields.map((f) => (
              <Field key={f[0]} def={f} value={form[f[0]]} onChange={(v) => setForm((s) => ({ ...s, [f[0]]: v }))} />
            ))}
            <div className="row">
              <button className="primary" onClick={save}>Simpan</button>
              <button className="ghost" onClick={() => setForm(null)}>Batal</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Messages({ api, notify, tab }) {
  const [rows, setRows] = useState([]);
  const load = useCallback(() => api('messages').then(setRows).catch((e) => notify(e.message)), [api]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  const remove = async (id) => {
    if (!confirm('Hapus pesan ini?')) return;
    try {
      await api(`messages/${id}`, 'DELETE');
      notify('Pesan dihapus ✓');
      load();
    } catch (e) { notify(e.message); }
  };
  return (
    <>
      <Head crumb={tab.label} title={{ main: tab.label, sub: 'List' }} />
      <Table cols={['Pengirim', 'Pesan', 'Diterima', '']} empty="Belum ada pesan." rows={rows.map((m) => (
        <tr key={m.id}>
          <td><b className="t">{m.name}</b><div className="sub"><a href={`mailto:${m.email}`}>{m.email}</a></div></td>
          <td>{m.message}</td>
          <td>{m.created_at ? String(m.created_at).slice(0, 16).replace('T', ' ') : '—'}</td>
          <td className="act"><button className="lnk red" onClick={() => remove(m.id)}>🗑 Delete</button></td>
        </tr>
      ))} />
    </>
  );
}
