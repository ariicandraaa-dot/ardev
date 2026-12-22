import Link from 'next/link';
import { defaultProjectImages, getWhatsappUrl } from '../lib/api';
import { getPortfolio } from '../lib/server-api';
import ContactForm from './ContactForm';
import Effects from './Effects';
import FeatureLottie from './FeatureLottie';
import { WhatsAppIcon } from './Icons';
import NavMenu from './NavMenu';
import RoughTitle from './RoughTitle';
import SafeImage from './SafeImage';
import VantaHeroBg from './VantaHeroBg';

export default async function Home() {
  const { profile, poster, services, steps, faqs, experiences, projects, skills, posts } = await getPortfolio();
  const waHref = getWhatsappUrl(profile);
  const contactHref = waHref || '#contact';
  const brandInitial = (profile.brand || 'A')[0];
  const rawWa = String(profile.whatsapp || '6285334958963').replace(/\D/g, '');
  const waDisplay = rawWa.startsWith('62') ? `0${rawWa.slice(2)}` : rawWa;

  return (
    <>
      <Effects />
      <header className="nav">
        <div className="nav-inner">
          <a href="#top" className="logo"><i>{brandInitial}</i>{profile.brand}</a>
          <nav className="links">
            <a href="#top" className="active">Beranda</a>
            <div className="dropdown">
              <button type="button" className="dd-btn" aria-haspopup="true">Profil ▾</button>
              <div className="dd-menu">
                <a href="#about">Tentang &amp; Keahlian</a>
                <a href="#experience">Pengalaman</a>
              </div>
            </div>
            <div className="dropdown">
              <button type="button" className="dd-btn" aria-haspopup="true">Layanan ▾</button>
              <div className="dd-menu">
                <a href="#services">Semua layanan</a>
                <a href="#about">Alur kerja</a>
                <a href="#faq">FAQ</a>
              </div>
            </div>
            <a href="#projects">Proyek</a>
            <a href="#blog">Artikel</a>
          </nav>
          <div className="right">
            <a className="consult" href="#contact">Konsultasi</a>
            <a
              className="hire"
              href={contactHref}
              {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            ><WhatsAppIcon size={17} />Hubungi</a>
            <NavMenu waHref={waHref} />
          </div>
        </div>
      </header>

      <div id="top" className="hero-wrap">
        <VantaHeroBg />
        <section className="hero">
          <span className="badge">{profile.badge}</span>
          <h1>
            {profile.subtitle || profile.title}
            <RoughTitle>{profile.subtitle_em || 'Rapi, dan Scalable'}</RoughTitle>
          </h1>
          <p className="lead">
            {profile.tagline} Bersama <b>{profile.name}</b>, ide Anda diubah menjadi produk web yang rapi, cepat, dan siap tumbuh.
          </p>
          <div className="hero-cta">
            <a
              className="btn"
              href={contactHref}
              {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <WhatsAppIcon size={18} /> Hubungi saya →
            </a>
            <a className="btn-outline lg" href="#projects">Lihat proyek</a>
          </div>

          <div className="hero-showcase">
            <div className="showcase-bar">
              <div className="dots"><span /><span /><span /></div>
              <div className="showcase-url">ardev.id · {profile.title}</div>
            </div>
            <div className="showcase-body">
              <div className="profile-panel">
                <div className="profile-panel-head">
                  <span className="profile-status">Siap Kolaborasi</span>
                  <div className="profile-id">
                    <span className="profile-mark">{brandInitial}</span>
                    <div>
                      <h3>{profile.name}</h3>
                      <p className="profile-role">{profile.title}</p>
                    </div>
                  </div>
                  <p className="profile-bio">{profile.tagline}</p>
                </div>

                <div className="profile-links">
                  <span className="profile-links-label">TERHUBUNG LANGSUNG</span>
                  <a
                    className="profile-link-row"
                    href={contactHref}
                    {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="pl-ico wa-bg"><WhatsAppIcon size={18} /></span>
                    <span className="pl-text">
                      <small>WhatsApp</small>
                      <b>{waDisplay}</b>
                    </span>
                    <span className="pl-arrow">↗</span>
                  </a>
                  <a className="profile-link-row" href={`mailto:${profile.email}`}>
                    <span className="pl-ico mail-bg">✉</span>
                    <span className="pl-text">
                      <small>Email Resmi</small>
                      <b>{profile.email}</b>
                    </span>
                    <span className="pl-arrow">↗</span>
                  </a>
                  <a className="profile-link-row" href="#projects">
                    <span className="pl-ico work-bg">▣</span>
                    <span className="pl-text">
                      <small>Proyek Terbaru</small>
                      <b>System SPP — PBV PORVOS</b>
                    </span>
                    <span className="pl-arrow">↗</span>
                  </a>
                </div>
              </div>
              <div className="poster-side">
                <div>
                  <div className="poster-label">Keunggulan Utama</div>
                  <h3>Selamat datang di {profile.brand}</h3>
                  <ul className="poster-list">
                    {(poster || []).slice(0, 5).map((t, i) => (
                      <li key={`${t}-${i}`}><i>{['⚡', '🧩', '📈', '🤝', '🛡️'][i % 5]}</i>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* Signature Bento Section */}
        <section id="about">
          <div className="bento">
            <div className="bento-card">
              <div className="bento-top">
                <h3>Stack Utama &amp; Keahlian</h3>
                <p>{profile.about}</p>
              </div>
              <div className="bento-visual">
                <div className="bento-inner-card">
                  <div className="mini-label">Teknologi Andalan</div>
                  <div className="bars">
                    {(skills || []).slice(0, 4).map((s, i) => {
                      const v = Math.max(70, 96 - i * 6);
                      return (
                        <div key={s.id} className="bar-row">
                          <div><span>{s.name}</span><b>{v}%</b></div>
                          <div className="track"><div className="fill" style={{ width: `${v}%` }} /></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="bento-card">
              <div className="bento-top">
                <h3>Alur Kerja Transparan</h3>
                <p>Setiap proyek dikerjakan bertahap dengan estimasi jelas, pembaruan berkala, dan dukungan pasca-rilis.</p>
              </div>
              <div className="bento-visual steps-bg">
                <div className="milestone-track">
                  <div className="milestone-line">
                    {(steps || []).slice(0, 4).map((_, i, arr) => (
                      <span key={i} className={`milestone-dot ${i === arr.length - 1 ? 'active' : ''}`} />
                    ))}
                  </div>
                  <div className="milestone-grid">
                    {(steps || []).slice(0, 4).map((s, i, arr) => (
                      <div key={`${s}-${i}`} className={`milestone-card ${i === arr.length - 1 ? 'active' : ''}`}>
                        <span className="ver-chip">0{i + 1}</span>
                        <strong>{s}</strong>
                        <span>{i === arr.length - 1 ? 'Siap produksi' : 'Tahap terukur'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-head section-head-split">
            <div>
              <span className="pill">Layanan</span>
              <h2>Apa yang Bisa Saya Bantu</h2>
              <p className="section-sub">Solusi end-to-end mulai dari perancangan API, antarmuka modern, hingga optimasi performa.</p>
            </div>
            <FeatureLottie />
          </div>
          <div className="grid g4">
            {(services || []).map((s, i) => (
              <div key={`${s.t}-${i}`} className="card">
                <span className="ico">{s.i}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <div className="section-head">
            <span className="pill">Portofolio</span>
            <h2>Proyek Pilihan</h2>
            <p className="section-sub">Beberapa contoh produk web dan sistem yang dirancang untuk kecepatan dan kemudahan perawatan.</p>
          </div>
          <div className="grid g3">
            {(projects || []).map((p, i) => {
              const href = p.url || '#';
              const external = /^https?:\/\//i.test(href);
              const thumbSrc = p.image || defaultProjectImages[i % defaultProjectImages.length];
              return (
                <a
                  key={p.id}
                  href={href}
                  className="card project-card"
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <div className="thumb">
                    <SafeImage
                      src={thumbSrc}
                      fallbackSrc={defaultProjectImages[i % defaultProjectImages.length]}
                      alt={p.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="chips">{(p.tags || []).map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section id="experience">
          <div className="section-head">
            <span className="pill">Profil</span>
            <h2>Pengalaman &amp; Standar Teknis</h2>
          </div>
          <div className="exp-grid">
            <ol className="timeline">
              {(experiences || []).map((x) => (
                <li key={x.id}>
                  <span className="period">{x.period}</span>
                  <h3>{x.role} <small>@ {x.company}</small></h3>
                  <p>{x.summary}</p>
                </li>
              ))}
            </ol>

            <div className="terminal-card">
              <div className="terminal-bar">
                <span>stack.config.md</span>
                <span>Siap deploy</span>
              </div>
              <div className="terminal-body">
                <div><span className="prompt">$</span>php artisan migrate --seed</div>
                <div><span className="prompt">$</span>npm run build &amp;&amp; npm run start</div>
                <div><span className="ok-tag">INFO</span>Laravel 12 API · MySQL · Redis</div>
                <div><span className="ok-tag">LIVE</span>Next.js 15 App Router Ready</div>
              </div>
            </div>
          </div>
        </section>

        <section id="blog">
          <div className="section-head">
            <span className="pill">Artikel</span>
            <h2>Tulisan Terbaru</h2>
            <p className="section-sub">Catatan teknis seputar Laravel, Next.js, performa database, dan praktik terbaik web.</p>
          </div>
          <div className="post-list">
            {(posts || []).map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="post">
                <time>{p.published_at ? String(p.published_at).slice(0, 10) : '—'}</time>
                <div><h3>{p.title}</h3><p>{p.excerpt}</p></div>
                <span className="arrow">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="faq">
          <div className="section-head">
            <span className="pill">FAQ</span>
            <h2>Pertanyaan Umum</h2>
          </div>
          <div className="faq">
            {(faqs || []).map(({ q, a }, i) => (
              <details key={`${q}-${i}`}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section id="contact">
          <div className="contact-box">
            <h2>Siap Memulai Proyek Anda?</h2>
            <p>Kirim pesan lewat form di bawah atau email ke <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
            {waHref && (
              <div className="cta-row">
                <a className="wa-cta" href={waHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={19} /> Chat WhatsApp
                </a>
              </div>
            )}
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name} · {profile.brand}</span>
        <span>{profile.location}</span>
      </footer>
      {waHref && (
        <a
          className="wa"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp"
          title="Chat WhatsApp"
        ><WhatsAppIcon size={28} /></a>
      )}
    </>
  );
}
