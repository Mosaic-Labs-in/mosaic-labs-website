"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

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
  const [sent, setSent] = useState(false);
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

  // No backend: hand the message to the visitor's mail app, so nothing is ever silently dropped.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Data problem: ${f.get("domain")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Organisation: ${f.get("org") || "-"}`,
      `Domain: ${f.get("domain")}`,
      `Preferred format: ${f.get("format")}`,
      "",
      `${f.get("problem")}`,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <OpenConsultation.Provider value={() => (setSent(false), setOpen(true))}>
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

          {sent ? (
            <div className="sheet-sent" role="status">
              <p>Your mail app should now be open with the message written. Send it from there and we will reply to you directly.</p>
              <p>
                Nothing opened? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <label className="field">
                  <span className="field-label">Your name</span>
                  <input ref={firstField} name="name" type="text" className="field-input" autoComplete="name" required />
                </label>
                <label className="field">
                  <span className="field-label">Organisation (optional)</span>
                  <input name="org" type="text" className="field-input" autoComplete="organization" />
                </label>
              </div>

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

              <button type="submit" className="btn btn-solid btn-block">
                Write the email
              </button>
              <p className="form-note">Opens your mail app with this message filled in.</p>
            </form>
          )}
        </div>
      </div>
    </OpenConsultation.Provider>
  );
}
