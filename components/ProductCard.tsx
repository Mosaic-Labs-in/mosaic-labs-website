import Link from "next/link";
import { DOCPREP, DOCPREP_NOTES } from "@/lib/products";

/** The product on its stage: name, one line, three figures, one way in. Used on the home page and /products. */
export function ProductCard() {
  const p = DOCPREP;
  return (
    <Link href={p.href} className="product-card" data-cursor="Explore" data-reveal>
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
                <sup>{f.note}</sup>
              </dd>
            </div>
          ))}
        </dl>
        <p className="product-card-fine">
          <sup>1</sup> {DOCPREP_NOTES[0]}
        </p>
        <span className="btn btn-light btn-lg product-card-go">Explore DocPrep</span>
      </div>
      <div className="product-card-shot" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/products/docprep/read.webp" alt="" width={570} height={700} loading="lazy" />
      </div>
    </Link>
  );
}
