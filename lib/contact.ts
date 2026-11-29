/** Contact form: validation and the message text, shared by the browser form and the /api/contact route. */
export const CONTACT_TO = "mosaiclabs17@gmail.com";

export type Contact = { name: string; email: string; org: string; domain: string; format: string; problem: string };

const LIMITS: Record<keyof Contact, number> = { name: 120, email: 200, org: 160, domain: 60, format: 40, problem: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContact(input: unknown): { ok: true; data: Contact } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "The form could not be read. Please try again." };
  const o = input as Record<string, unknown>;
  // Honeypot: a field people never see. Bots fill it in.
  if (typeof o.website === "string" && o.website.trim()) return { ok: false, error: "The form could not be sent." };

  const data = {} as Contact;
  for (const key of Object.keys(LIMITS) as (keyof Contact)[]) {
    const v = typeof o[key] === "string" ? (o[key] as string).trim() : "";
    if (v.length > LIMITS[key]) return { ok: false, error: `The ${key} field is too long.` };
    data[key] = v;
  }
  if (!data.name) return { ok: false, error: "Please add your name." };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Please add an email address we can reply to." };
  if (data.problem.length < 10) return { ok: false, error: "Please describe the problem in a sentence or two." };
  return { ok: true, data };
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export function composeEmail(c: Contact) {
  return {
    subject: oneLine(`Data problem: ${c.domain || "General"} (${c.name})`),
    text: [
      `Name: ${c.name}`,
      `Email: ${c.email}`,
      `Organisation: ${c.org || "-"}`,
      `Domain: ${c.domain || "-"}`,
      `Preferred format: ${c.format || "-"}`,
      "",
      c.problem,
    ].join("\n"),
  };
}
