import type { Metadata } from "next";
import Link from "next/link";
import { FilmStage } from "@/components/FilmStage";

export const metadata: Metadata = {
  title: "The film, as code | Mosaic Labs",
  robots: { index: false },
};

export default function FilmPage() {
  return (
    <section className="section film-page">
      <div className="container container-narrow">
        <FilmStage />
        <Link href="/#story" className="text-link">
          Back to the story
        </Link>
      </div>
    </section>
  );
}
