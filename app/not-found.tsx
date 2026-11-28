import Link from "next/link";
import { LOGO_VIEWBOX, PATHS } from "@/lib/logo";

/** One tile has fallen out of the mark. Hover it back into place, or go home. */
export default function NotFound() {
  return (
    <section className="page-hero lost">
      <div className="container lost-inner">
        <svg viewBox={LOGO_VIEWBOX} className="lost-mark" aria-hidden="true">
          {PATHS.map((d, i) => (
            <path key={d} d={d} className={i === 6 ? "lost-tile" : undefined} />
          ))}
        </svg>
        <h1 className="display-1 display-page">This piece is missing.</h1>
        <p className="lede">The page you asked for has moved or never existed. Everything else is where it should be.</p>
        <div className="actions">
          <Link href="/" className="btn btn-solid btn-lg" data-magnetic>
            Back to the start
          </Link>
          <Link href="/solutions" className="text-link">
            See our domains
          </Link>
        </div>
      </div>
    </section>
  );
}
