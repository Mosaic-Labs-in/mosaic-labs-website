"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { composeEmail, parseContact, type Contact } from "@/lib/contact";

const OpenConsultation = createContext<() => void>(() => {});

const EMAIL = "mosaiclabs17@gmail.com";
const DOMAINS = ["Energy", "Voice AI", "Visual data", "Document scanning", "Something else"];
const FORMATS = ["JSON", "Excel", "Markdown", "Not sure yet"];

export function ConsultButton({
  className,
  onClick,
  magnetic,
  children,
}: {
  className?: string;
  onClick?: () => void;
  magnetic?: boolean;
  children: ReactNode;
}) {
  const open = useContext(OpenConsultation);
  return (
    <button
      type="button"
      className={className}
      data-magnetic={magnetic || undefined}
      data-cursor={magnetic ? "Talk to us" : undefined}
      onClick={() => {
        onClick?.();
        open();
      }}
    >
      {children}
    </button>
  );
}

/** Holds the conversation sheet; any ConsultButton below it opens the sheet. */
export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Contact | null>(null);
  const [copied, setCopied] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Send through /api/contact. If that is not possible, keep the message and offer other ways to send it.
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = parseContact(fields);
    if (!parsed.ok) return setError(parsed.error);
    setError("");
    setDraft(parsed.data);
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    }).catch(() => null);
    if (res?.ok) return setStatus("sent");
    if (res?.status === 400) {
      setError((await res.json().catch(() => ({}))).error ?? "Please check the form.");
      return setStatus("idle");
    }
    setStatus("fallback");
  };

  const mail = draft ? composeEmail(draft) : null;
  const q = mail ? `su=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text)}` : "";

  return (
    <OpenConsultation.Provider value={() => (setStatus((st) => (st === "sending" ? st : "idle")), setCopied(false), setOpen(true))}>
      {children}

      <div
        className={`sheet-overlay${open ? " is-open" : ""}`}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        inert={!open}
      >
        <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="consult-title">
          <div className="sheet-grip" aria-hidden="true"></div>
          <button type="button" className="sheet-close" aria-label="Close" onClick={() => setOpen(false)}>
            Close
          </button>

          <h2 className="sheet-title" id="consult-title">
            Bring us the problem.
          </h2>
          <p className="sheet-desc">Tell us what you are trying to decide or build. We reply with how we would build the data for it, and what it would cost.</p>

          {status === "sent" && draft ? (
            <div className="sheet-sent" role="status">
              <p className="sheet-sent-title">Sent. Thank you, {draft.name.split(" ")[0]}.</p>
              <p>Your message is with us. We will reply to {draft.email}.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          ) : status === "fallback" && mail ? (
            <div className="sheet-sent" role="status">
              <p className="sheet-sent-title">We could not send it from here.</p>
              <p>Your message is ready. Send it to {EMAIL} one of these ways:</p>
              <div className="sheet-ways">
                <a className="btn btn-solid" target="_blank" rel="noopener" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&${q}`}>
                  Open in Gmail
                </a>
                <a className="btn btn-ghost" href={`mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text)}`}>
                  Open mail app
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${mail.subject}\n\n${mail.text}`).then(() => setCopied(true))}
                >
                  {copied ? "Copied" : "Copy message"}
                </button>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <label className="field">
                  <span className="field-label">Your name</span>
                  <input ref={firstField} name="name" type="text" className="field-input" autoComplete="name" required />
                </label>
                <label className="field">
                  <span className="field-label">Your email</span>
                  <input name="email" type="email" className="field-input" autoComplete="email" required />
                </label>
              </div>

              <label className="field">
                <span className="field-label">Organisation (optional)</span>
                <input name="org" type="text" className="field-input" autoComplete="organization" />
              </label>
              <input name="website" type="text" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <fieldset className="field">
                <legend className="field-label">Domain</legend>
                <div className="chips">
                  {DOMAINS.map((d, i) => (
                    <label className="chip" key={d}>
                      <input type="radio" name="domain" value={d} defaultChecked={i === 0} />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="field">
                <span className="field-label">The problem, in your words</span>
                <textarea
                  name="problem"
                  className="field-input"
                  rows={4}
                  required
                  placeholder="We have 4,000 scanned delivery notes and need the line items in Excel."
                ></textarea>
              </label>

              <fieldset className="field">
                <legend className="field-label">Format you need</legend>
                <div className="chips">
                  {FORMATS.map((d, i) => (
                    <label className="chip" key={d}>
                      <input type="radio" name="format" value={d} defaultChecked={i === 3} />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn btn-solid btn-block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send"}
              </button>
              <p className="form-note">
                Goes straight to {EMAIL}. We reply to the address you give.{" "}
                <a href="/privacy" target="_blank">Privacy policy</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </OpenConsultation.Provider>
  );
}
