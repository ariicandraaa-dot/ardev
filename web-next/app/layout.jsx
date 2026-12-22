import './globals.css';
import { getPortfolio } from '../lib/server-api';

export async function generateMetadata() {
  const { profile } = await getPortfolio();
  return {
    title: `${profile.brand || 'Ar Dev'} — ${profile.title || 'Software Engineer'}`,
    description: profile.tagline || 'Personal portfolio: Laravel API + Next.js',
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
