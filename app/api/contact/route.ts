import { CONTACT_TO, composeEmail, parseContact } from "@/lib/contact";

/**
 * Sends the contact form to the Mosaic inbox through Resend (https://resend.com), with the
 * visitor's address as Reply-To. Needs RESEND_API_KEY; without it the route answers 503 and
 * the form offers Gmail, mail app or copy instead, so a message is never lost.
 * shortcut: no rate limit; add one (e.g. Vercel Firewall rule on /api/contact) if spam appears.
 */
export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) {
    return Response.json({ error: "The message is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "The form could not be read. Please try again." }, { status: 400 });
  }
  const parsed = parseContact(body);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Direct sending is not set up yet." }, { status: 503 });

  const { subject, text } = composeEmail(parsed.data);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Mosaic Labs website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? CONTACT_TO],
      reply_to: parsed.data.email,
      subject,
      text,
    }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("contact: send failed", res?.status, await res?.text().catch(() => ""));
    return Response.json({ error: "The message could not be sent from here." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
