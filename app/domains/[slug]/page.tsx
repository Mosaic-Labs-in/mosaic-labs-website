import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { ConsultButton } from "@/components/Consultation";
import { DomainGlyph } from "@/components/Glyphs";
import { InspectionHeroCanvas, VoiceHeroCanvas } from "@/components/MiniCanvases";
import { DOMAINS, type Domain } from "@/lib/domains";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema, ORG_ID } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => DOMAINS.map((d) => ({ slug: d.slug }));

async function find({ params }: Props) {
  const { slug } = await params;
  return DOMAINS.find((d) => d.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const d = await find(props);
  const title = `${d.name}: ${d.title} | Mosaic Labs`;
  const url = `/domains/${d.slug}`;
  // Outreach links get previewed in mail and chat, so the preview carries the pitch.
  return {
    title,
    description: d.lede,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: d.lede,
      url,
      siteName: "Mosaic Labs",
      type: "website",
      images: [{ url: "/story/poster.jpg", alt: d.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: d.lede,
      images: ["/story/poster.jpg"],
    },
  };
}

function Visual({ kind }: { kind: Domain["kind"] }) {
  if (kind === "voice") return <VoiceHeroCanvas className="hero-canvas" />;
  if (kind === "visual") return <InspectionHeroCanvas className="hero-canvas" />;
  if (kind === "docs")
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="pitch-shot" src="/products/docprep/read.webp" alt="Specimen passport and mock PAN-style ID card with bounding boxes highlighting extracted fields" width={570} height={700} />;
  return (
    <div className="pitch-glyph">
      <DomainGlyph kind={kind} />
    </div>
  );
}

/** One domain, as a pitch that stands on its own: problem, offer, method, proof, first step. */
export default async function DomainPitchPage(props: Props) {
  const d = await find(props);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: BASE_URL },
            { name: "Domains", url: `${BASE_URL}/domains` },
            { name: d.name, url: `${BASE_URL}/domains/${d.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: d.name,
            description: d.lede,
            url: `${BASE_URL}/domains/${d.slug}`,
            provider: { "@id": ORG_ID },
          },
        ]}
      />
      <PageHero back={{ href: "/domains", label: "Domains" }} kicker={d.audience} title={d.title} visual={<Visual kind={d.kind} />}>
        <p>{d.lede}</p>
        <div className="actions">
          <ConsultButton className="btn btn-solid btn-lg" magnetic>
            Start with a sample
          </ConsultButton>
          <a href="#deliver" className="text-link">
            What we deliver
          </a>
        </div>
      </PageHero>

      <Points title="The problem." items={d.problems} />

      <section className="section" id="deliver" aria-labelledby="deliver-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">What we deliver</p>
            <h2 className="display-2" id="deliver-title">
              A dataset built to your problem.
            </h2>
          </div>
          <dl className="specs" data-stagger>
            {d.deliver.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Points numbered title="How we work." items={d.steps} />

      {d.proof && (
        <section className="section night" aria-labelledby="proof-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="kicker kicker-dark">Proof</p>
              <h2 className="display-2" id="proof-title">
                {d.proof.title}
              </h2>
              <p className="lede">{d.proof.body}</p>
            </div>
            {d.proof.figures && (
              <ul className="results" data-stagger>
                {d.proof.figures.map((f) => (
                  <li key={f.label}>
                    <p className="result-value">
                      {f.value}
                      <span className="result-unit">{f.unit}</span>
                    </p>
                    <p className="result-label">{f.label}</p>
                  </li>
                ))}
              </ul>
            )}
            <Link href={d.proof.link.href} className="btn btn-light btn-lg pitch-proof-go">
              {d.proof.link.label}
            </Link>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="for-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">Who it is for</p>
            <h2 className="display-2" id="for-title">
              Teams we build for.
            </h2>
          </div>
          <ul className="bullets" data-stagger>
            {d.forWho.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <Points
        numbered
        title="How to start."
        lede="No long contract up front. You see the data before you decide."
        items={[
          { title: "Send a sample", body: d.start },
          { title: "Get a pilot dataset", body: "Built to your schema, every flag shown, so you judge the quality yourself." },
          { title: "Then a fixed quote", body: "Priced for your full volume, once you have seen the pilot." },
        ]}
      />

      <Closing title="Start with a sample.">You bring the problem, we build the data. A short call is enough to scope the pilot.</Closing>
    </>
  );
}
