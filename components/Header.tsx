import Link from 'next/link';
import Logo from '@/components/Logo';
import { nav, site } from '@/lib/site';

export default function Header() {
  return (
    <header className="site">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Northline Operations home">
          <Logo />
          <span className="word">
            <b>NORTHLINE</b>
            <i>OPERATIONS</i>
          </span>
        </Link>
        <nav className="main" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <a className="btn" href={site.bookingUrl}>
            Book a call
          </a>
        </nav>
      </div>
    </header>
  );
}
