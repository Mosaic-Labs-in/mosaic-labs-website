import Link from "next/link";
import type { ReactNode } from "react";

/** Opening of every subpage: where you are, what this page is about, one sentence of why. */
export function PageHero({
  back,
  kicker,
  title,
  children,
  visual,
}: {
  back?: { href: string; label: string };
  kicker?: string;
  title: string;
  children: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className={`page-hero${visual ? " has-visual" : ""}`}>
      <div className="container">
        {back && (
          <Link href={back.href} className="crumb">
            {back.label}
          </Link>
        )}
        <div className="page-hero-grid">
          <div>
            {kicker && <p className="kicker">{kicker}</p>}
            <h1 className="display-1 display-page">{title}</h1>
            <div className="lede">{children}</div>
          </div>
          {visual && <div className="page-hero-visual">{visual}</div>}
        </div>
      </div>
    </section>
  );
}

/** A titled section with a list of short, equal-weight points. */
export function Points({
  id,
  title,
  lede,
  items,
  numbered,
}: {
  id?: string;
  title: string;
  lede?: string;
  items: { title: string; body: ReactNode; list?: string[] }[];
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 className="display-2">{title}</h2>
          {lede && <p className="lede">{lede}</p>}
        </div>
        <List className={`points${numbered ? " is-numbered" : ""}`} data-stagger>
          {items.map((it, i) => (
            <li className="point" key={it.title}>
              {numbered && (
                <span className="point-num" aria-hidden="true">
                  {i + 1}
                </span>
              )}
              <h3 className="point-title">{it.title}</h3>
              <div className="point-body">{it.body}</div>
              {it.list && (
                <ul className="ticks">
                  {it.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </List>
      </div>
    </section>
  );
}
