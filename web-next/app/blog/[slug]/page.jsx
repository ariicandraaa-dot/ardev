import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getWhatsappUrl } from '../../../lib/api';
import { getPortfolio, getPost } from '../../../lib/server-api';
import { WhatsAppIcon } from '../../Icons';

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const [{ profile }, post] = await Promise.all([getPortfolio(), getPost(slug)]);
  if (!post) notFound();

  const brandInitial = (profile.brand || 'A')[0];
  const waHref = getWhatsappUrl(
    profile,
    `Halo ${profile.brand || 'Ar Dev'}, saya ingin berkonsultasi mengenai artikel "${post.title}".`
  );
  const contactHref = waHref || '/#contact';

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Link href="/" className="logo"><i>{brandInitial}</i>{profile.brand}</Link>
          <div className="right">
            <Link className="consult" href="/#blog">Artikel</Link>
            <a
              className="hire"
              href={contactHref}
              {...(waHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            ><WhatsAppIcon size={17} />Hubungi</a>
          </div>
        </div>
      </header>

      <main>
        <article className="article">
          <Link href="/#blog" className="article-back">← Kembali ke beranda</Link>
          {post.published_at && <time>{String(post.published_at).slice(0, 10)}</time>}
          <h1>{post.title}</h1>
          <p className="article-excerpt">{post.excerpt}</p>
          <div className="article-body">{post.body || post.excerpt}</div>
        </article>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name} · {profile.brand}</footer>
    </>
  );
}
