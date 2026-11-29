// Checks /api/contact rejects bad input. Sends only invalid forms, so it never emails anyone.
//   npm start & node scripts/test-contact.mjs [base-url]
import assert from "node:assert/strict";

const base = process.argv[2] ?? "http://localhost:3000";
const good = { name: "Asha Patel", email: "asha@example.com", org: "", domain: "Energy", format: "Excel", problem: "4,000 scanned bills to a table." };
const post = (body) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) });

const cases = [
  ["missing name", { ...good, name: "" }],
  ["bad email", { ...good, email: "nope" }],
  ["short problem", { ...good, problem: "hi" }],
  ["too long", { ...good, problem: "x".repeat(5001) }],
  ["honeypot", { ...good, website: "spam.example" }],
  ["not json", "{"],
];
for (const [name, body] of cases) {
  const r = await post(body);
  assert.equal(r.status, 400, `${name}: expected 400, got ${r.status}`);
  assert.ok((await r.json()).error, `${name}: expected an error message`);
  console.log(`ok  ${name}`);
}
console.log("all rejected as expected");
