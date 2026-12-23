import Link from "next/link";
import { business } from "./SiteData";

const links = [
  ["/", "Home"],
  ["/about", "About Susanna"],
  ["/gallery", "Gallery"],
  ["/communities", "Communities"],
  ["/reviews", "Reviews"],
  ["/contact", "Contact"]
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="topline">
        <span>JUPITER · PALM BEACH COUNTY · SOUTH FLORIDA</span>
        <a href={`tel:${business.phoneHref}`}>Call {business.phoneDisplay}</a>
      </div>
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Ultimate Florida Real Estate home">
          <span className="brand-mark">UF</span>
          <span className="brand-copy"><strong>ULTIMATE FLORIDA</strong><small>REAL ESTATE, INC.</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="nav-cta">Let's talk <span>↗</span></Link>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="brand brand-footer">
            <span className="brand-mark">UF</span>
            <span className="brand-copy"><strong>ULTIMATE FLORIDA</strong><small>REAL ESTATE, INC.</small></span>
          </Link>
          <p className="footer-intro">Thoughtful guidance for finding your place in Florida.</p>
        </div>
        <div><span className="footer-label">EXPLORE</span>{links.slice(1).map(([href,label]) => <Link key={href} href={href}>{label}</Link>)}</div>
        <div><span className="footer-label">GET IN TOUCH</span><a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a><a href={`mailto:${business.email}`}>{business.email}</a><span>Jupiter, Florida</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ultimate Florida Real Estate, Inc.</span><span>Website content and imagery subject to brokerage approval.</span></div>
    </footer>
  );
}

export function Eyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

export function PageIntro({ eyebrow, title, text }) {
  return <section className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></section>;
}
