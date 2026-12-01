import Link from 'next/link';
import Logo from '@/components/Logo';
import { nav, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap cols">
        <div>
          <div className="footer-brand"><Logo height={34} /><strong>{site.name}</strong></div>
          {site.location}
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
        <div>
          {nav.map((n) => (
            <div key={n.href}>
              <Link href={n.href}>{n.label}</Link>
            </div>
          ))}
          <div>
            <Link href="/readiness-checklists">Free checklists</Link>
          </div>
          <div>
            <Link href="/privacy">Privacy policy</Link>
          </div>
          <div>
            <a href={site.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </div>
        </div>
        <div>
          &copy; {new Date().getFullYear()} {site.name}
          <br />
          Operated by {site.owner}. Prices in CAD, plus applicable taxes.
        </div>
      </div>
    </footer>
  );
}
