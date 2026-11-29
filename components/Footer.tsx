import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { ConsultButton } from "./Consultation";
import { NAV } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="Mosaic Labs home">
            <BrandMark />
            <span className="brand-word">Mosaic Labs</span>
          </Link>
          <p className="footer-line">Where data finds structure.</p>
        </div>

        <nav aria-label="Footer" className="footer-nav">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="footer-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="footer-contact">
          <ConsultButton className="footer-link footer-link-strong">Start a conversation</ConsultButton>
          <a href="mailto:mosaiclabs17@gmail.com" className="footer-link">
            mosaiclabs17@gmail.com
          </a>
          <span className="footer-muted">Ahmedabad, Gujarat, India</span>
        </div>
      </div>
      <div className="container footer-base">
        <span>© 2026 Mosaic Labs</span>
        <span className="footer-hint">There is one more thing on this site. Type “mosaic”, or long-press the logo.</span>
      </div>
    </footer>
  );
}
