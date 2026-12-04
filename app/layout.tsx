import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Integration & ERP Consulting - Northline Operations',
    template: '%s',
  },
  description:
    'Cut integration platform costs and de-risk your Dynamics 365 or ERP rollout. Independent consulting for operations-heavy companies in Ontario.',
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_CA',
    url: site.url,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Northline Operations' }],
  },
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/og.png`,
  email: site.email,
  telephone: '+1-289-689-2028',
  founder: { '@type': 'Person', name: site.owner },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Ontario' }, { '@type': 'Country', name: 'Canada' }],
  address: { '@type': 'PostalAddress', addressLocality: 'Hamilton', addressRegion: 'ON', addressCountry: 'CA' },
  description:
    'Integration assessment and optimization, and independent Dynamics 365 and ERP implementation assurance.',
  sameAs: [site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
