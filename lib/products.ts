type Product = {
  name: string;
  href: string;
  tagline: string;
  line: string;
  figures: readonly { value: string; label: string; note?: number }[];
  cta: string;
  /** Right-hand picture on the card (hidden on phones). No image: a waveform is drawn instead. */
  shot?: string;
  fine?: string;
};

/** Product facts shared by the product card and the product page. Every DocPrep figure is sourced in DOCPREP_NOTES. */
export const DOCPREP = {
  name: "DocPrep",
  href: "/products/docprep",
  cta: "Explore DocPrep",
  shot: "/products/docprep/read.webp",
  tagline: "Paper in. Structured data out.",
  line: "Turns scanned PDFs, phone photos, forms, tables, contracts and IDs into clean Markdown, JSON and Excel, with every value traced to its page.",
  figures: [
    { value: "7×", label: "overall score against plain OCR", note: 1 },
    { value: "90%", label: "of values traced to their true box", note: 1 },
    { value: "2.95 s", label: "per page on a laptop GPU", note: 1 },
  ],
} satisfies Product;

export const DOCPREP_NOTES = [
  "Development set: 100 synthetic documents across five document families and five scan qualities, from digital PDFs to fax copies and phone photos. Measured October 2026.",
  "Held-out test: 10 real documents never used for tuning, scored once, October 2026. The answer key for this set was drafted by an AI session.",
  "Safety targets are not met yet: 72.7% of wrong numbers carry a flag (target 98%) and 90% of boxes land in place (target 95%). Fax-quality pages are the weak spot.",
];

export const AUDIO_STORIES = {
  name: "Audio Stories",
  href: "/products/audio-stories",
  cta: "Hear Audio Stories",
  tagline: "Scripts in. Finished episodes out.",
  line: "AI-voiced audio dramas in Hindi and English: written, cast, voiced, scored and mastered by us, with a human ear on every line.",
  figures: [
    { value: "72 h", label: "free 3-minute pilot turnaround" },
    { value: "30 min", label: "finished audio per day" },
    { value: "2", label: "languages today: Hindi and English" },
  ],
} satisfies Product;

export const PRODUCTS: Product[] = [{ ...DOCPREP, fine: DOCPREP_NOTES[0] }, AUDIO_STORIES];
