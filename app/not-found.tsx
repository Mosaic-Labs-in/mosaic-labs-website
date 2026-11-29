import { LostMark } from "@/components/LostMark";

export default function NotFound() {
  return (
    <section className="page-hero lost">
      <div className="container lost-inner">
        <h1 className="display-1 display-page">This piece is missing.</h1>
        <p className="lede">The page you asked for has moved or never existed.</p>
        <LostMark />
      </div>
    </section>
  );
}
