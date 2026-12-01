import Link from "next/link";
import { PRODUCTS } from "@/lib/products";

// A fixed waveform for products without a screenshot: deterministic, so server and client agree.
const BARS = Array.from({ length: 28 }, (_, i) => 18 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 64));

/** Each product on its stage: name, one line, three figures, one way in. Used on the home page and /products. */
export function ProductCards() {
  return (
    <div className="product-list">
      {PRODUCTS.map((p) => (
        <Link key={p.href} href={p.href} className="product-card" data-cursor="Explore" data-reveal>
          <div className="product-card-copy">
            <p className="product-card-kicker">New from Mosaic Labs</p>
            <h3 className="product-name">{p.name}</h3>
            <p className="product-tagline">{p.tagline}</p>
            <p className="product-card-line">{p.line}</p>
            <dl className="figures">
              {p.figures.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.note && <sup>{f.note}</sup>}
                  </dd>
                </div>
              ))}
            </dl>
            {p.fine && (
              <p className="product-card-fine">
                <sup>1</sup> {p.fine}
              </p>
            )}
            <span className="btn btn-light btn-lg product-card-go">{p.cta}</span>
          </div>
          <div className="product-card-shot" aria-hidden="true">
            {p.shot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.shot} alt="" width={570} height={700} loading="lazy" />
            ) : (
              <svg className="product-wave" viewBox="0 0 280 100">
                {BARS.map((h, i) => (
                  <rect key={i} x={i * 10 + 2} y={50 - h / 2} width="5" height={h} rx="2.5" fill={i % 7 === 3 ? "#ffb502" : "#e5ded2"} />
                ))}
              </svg>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
