/** Product facts shared by the product card and the product page. Every figure is sourced in DOCPREP_NOTES. */
export const DOCPREP = {
  name: "DocPrep",
  href: "/products/docprep",
  tagline: "Paper in. Structured data out.",
  line: "Turns scanned PDFs, phone photos, forms, tables, contracts and IDs into clean Markdown, JSON and Excel, with every value traced to its page.",
  figures: [
    { value: "7×", label: "overall score against plain OCR", note: 1 },
    { value: "90%", label: "of values traced to their true box", note: 1 },
    { value: "2.95 s", label: "per page on a laptop GPU", note: 1 },
  ],
} as const;

export const DOCPREP_NOTES = [
  "Development set: 100 synthetic documents across five document families and five scan qualities, from digital PDFs to fax copies and phone photos. Measured October 2026.",
  "Held-out test: 10 real documents never used for tuning, scored once, October 2026. The answer key for this set was drafted by an AI session.",
  "Safety targets are not met yet: 72.7% of wrong numbers carry a flag (target 98%) and 90% of boxes land in place (target 95%). Fax-quality pages are the weak spot.",
];
