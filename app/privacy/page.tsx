import { PageHero, Points } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { CONTACT_TO } from "@/lib/contact";
import { BASE_URL, breadcrumbSchema, pageMeta } from "@/lib/schema";

export const metadata = pageMeta({
  path: "/privacy",
  title: "Privacy policy | Mosaic Labs",
  description:
    "What mosaiclabs.in collects, why, who handles it and how to have it deleted. No cookies, no analytics, no advertising trackers.",
});

const mail = (
  <a className="text-link" href={`mailto:${CONTACT_TO}`}>
    {CONTACT_TO}
  </a>
);

// Describes what the code does today. Adding analytics, cookies or a new form means updating this page.
export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Privacy policy", url: `${BASE_URL}/privacy` },
        ])}
      />
      <PageHero kicker="Privacy policy" title="Privacy, in plain words.">
        <p>
          This policy covers mosaiclabs.in, run by Mosaic Labs in Ahmedabad, Gujarat, India. Last updated 20 December
          2026.
        </p>
      </PageHero>

      <Points
        title="What we collect, and why."
        items={[
          {
            title: "What you send us",
            body: "The contact form asks for your name, email address, organisation (optional), domain, preferred format and a description of your problem. If you email us instead, we receive whatever you write.",
          },
          {
            title: "Why we use it",
            body: "To reply to you, understand your problem and prepare a sample or quote. We do not sell it or use it for advertising.",
          },
          {
            title: "What we do not use",
            body: "This site sets no cookies and has no analytics or advertising trackers. Fonts, audio and video are served from our own site.",
          },
          {
            title: "Technical logs",
            body: "Our hosting provider, Vercel, processes technical details such as your IP address and browser type to deliver the site and keep it secure.",
          },
        ]}
      />

      <Points
        title="Who handles it, and your choices."
        items={[
          {
            title: "Services we rely on",
            body: "Vercel hosts the site, Resend delivers form messages and Google (Gmail) holds our inbox. They may process your details outside India.",
          },
          {
            title: "How long we keep it",
            body: "We keep your message for as long as we need it to reply and work with you, or as the law requires. You can ask us to delete it sooner.",
          },
          {
            title: "Your choices",
            body: <>You can ask to see, correct or delete your details, withdraw your consent or raise a complaint. Write to {mail}</>,
          },
          {
            title: "Project data",
            body: "Please do not send personal or confidential files through the form. Data for a client project is handled under the terms agreed for that project, not this policy.",
          },
        ]}
      />
    </>
  );
}
