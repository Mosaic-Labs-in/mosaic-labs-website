"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";
import { NAV } from "@/lib/nav";
import { ConsultButton } from "./Consultation";

const DOMAIN_PAGES = new Set(["/voice-data", "/infrastructure-data"]);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Tuck the bar away while reading down, bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) setTucked(y > last && y > 160);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) || (href === "/solutions" && DOMAIN_PAGES.has(pathname));

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${tucked && !open ? " is-tucked" : ""}`}
        style={{ viewTransitionName: "site-header" }}
        onFocus={() => setTucked(false)}
      >
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Mosaic Labs home" data-brand>
            <BrandMark />
            <span className="brand-word">Mosaic Labs</span>
          </Link>

          <nav aria-label="Main" className="nav-desktop">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className={`nav-link${isActive(l.href) ? " is-active" : ""}`} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <ConsultButton className="btn btn-solid btn-sm header-cta" magnetic>
            Bring us a problem
          </ConsultButton>

          <button
            type="button"
            className={`menu-toggle${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="menu-sheet"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      <div id="menu-sheet" className={`menu-sheet${open ? " is-open" : ""}`} inert={!open} aria-label="Menu">
        <nav aria-label="Mobile" className="menu-sheet-nav" data-stagger-instant>
          <Link href="/" className="menu-sheet-link" ref={firstLink} style={{ "--i": 0 } as React.CSSProperties}>
            Home
          </Link>
          {NAV.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`menu-sheet-link${isActive(l.href) ? " is-active" : ""}`}
              aria-current={isActive(l.href) ? "page" : undefined}
              style={{ "--i": i + 1 } as React.CSSProperties}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="menu-sheet-foot">
          <ConsultButton className="btn btn-solid btn-block" onClick={() => setOpen(false)}>
            Bring us a problem
          </ConsultButton>
          <a href="mailto:mosaiclabs17@gmail.com" className="menu-sheet-mail">
            mosaiclabs17@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
