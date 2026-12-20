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
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.25rem", alignItems: "center" }}>
            <a
              href="https://www.linkedin.com/company/mosaic-labs-in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mosaic Labs on LinkedIn"
              className="footer-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://x.com/Mosaic__Labs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mosaic Labs on X"
              className="footer-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-base">
        <span>
          © 2026 Mosaic Labs · <Link href="/privacy">Privacy policy</Link>
        </span>
        <span className="footer-hint">There is one more thing on this site. Type “mosaic”, or long-press the logo.</span>
      </div>
    </footer>
  );
}
