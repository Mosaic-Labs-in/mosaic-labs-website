/**
 * The four domain pitches. Each page stands alone, so a link to it can be sent in outreach:
 * who it is for, the problem, what we deliver, how we work, proof (only where we have it), how to start.
 */
export type Domain = {
  slug: string;
  kind: "energy" | "voice" | "visual" | "docs";
  name: string;
  audience: string;
  title: string;
  lede: string;
  /** Search and link-preview text; keep under 155 characters. */
  summary: string;
  problems: { title: string; body: string }[];
  deliver: [string, string][];
  steps: { title: string; body: string }[];
  forWho: string[];
  proof?: {
    title: string;
    body: string;
    link: { href: string; label: string };
    figures?: { value: string; unit: string; label: string }[];
  };
  start: string;
};

export const DOMAINS: Domain[] = [
  {
    slug: "energy",
    kind: "energy",
    name: "Energy",
    audience: "For utilities, energy analytics and efficiency teams",
    title: "Meter data, bills and logs in one clean table.",
    lede: "Consumption and operational data arrives in every layout: meter exports, scanned bills, equipment logs, field sheets. We bring it into one consistent, traceable dataset that analytics and efficiency work can rely on.",
    summary: "Meter exports, scanned bills, equipment logs and field sheets, brought into one consistent, traceable dataset for energy analytics.",
    problems: [
      { title: "Every source, its own layout", body: "Each meter vendor, billing system and site log uses different columns, names and file types." },
      { title: "Units and periods that disagree", body: "kWh against MWh, billing cycles against calendar months, site codes that change between systems." },
      { title: "Gaps hidden in plain sight", body: "Missing readings, duplicates and meter resets quietly distort every total built on top of them." },
    ],
    deliver: [
      ["Inputs", "Meter exports, scanned and PDF bills, equipment logs, field sheets"],
      ["Normalisation", "One unit, one period and one identifier per site and meter"],
      ["Checks", "Gaps, duplicates, resets and outliers flagged, never silently filled"],
      ["Traceability", "Every value linked to its source file, page or row"],
      ["Labels", "Events and anomalies labelled for model training, on request"],
      ["Outputs", "Excel, CSV, JSON, or your warehouse schema"],
    ],
    steps: [
      { title: "Acquire", body: "We gather the files you have, in whatever shape they are in." },
      { title: "Clean", body: "Units, periods and identifiers aligned; broken and duplicate readings found." },
      { title: "Structure", body: "One table per question you need answered, with flags where data is missing." },
      { title: "Deliver", body: "A dataset your team can load directly, with every value traceable." },
    ],
    forWho: ["Utilities and distribution companies", "Energy analytics and efficiency firms", "Plant and facility operators", "Sustainability and ESG reporting teams"],
    start: "Send one month of meter exports or bills from two sites.",
  },
  {
    slug: "voice-ai",
    kind: "voice",
    name: "Voice AI",
    audience: "For speech-model, voice-agent and conversational AI teams",
    title: "Speech data, the way India actually speaks.",
    lede: "Speech models fail on the accents and mixed-language sentences they never heard in training. We collect, transcribe and verify Hindi, Indian English and Gujarati speech, regional dialects and natural code-switching included.",
    summary: "Hindi, Indian English and Gujarati speech data, collected, transcribed and verified, with regional dialects and natural code-switching.",
    problems: [
      { title: "Textbook speech, real users", body: "Models trained on read speech slip on regional accents, fast conversation and Hinglish." },
      { title: "Transcripts nobody checked", body: "An unverified transcript teaches the model the wrong word, and the error repeats at scale." },
      { title: "Consent you can prove", body: "Speech collected without documented consent is a liability for every model built on it." },
    ],
    deliver: [
      ["Languages", "Hindi, Indian English and Gujarati, including Kathiyawadi and Northern Gujarati"],
      ["Speech", "Natural conversation, scripted prompts and spontaneous code-switching"],
      ["Transcripts", "Verified against the audio, language-identified and dialect-labelled"],
      ["Metadata", "Speaker background, dialect and recording conditions, documented"],
      ["Consent", "Informed consent and clear usage terms for every speaker"],
      ["Outputs", "Clean audio and transcripts in your format and transcription standard"],
    ],
    steps: [
      { title: "Collect", body: "Speakers chosen against documented criteria, with consent recorded." },
      { title: "Check", body: "Every recording screened for noise, clipping and incomplete speech." },
      { title: "Transcribe and label", body: "Segmented, transcribed, language-identified and dialect-labelled." },
      { title: "Verify and deliver", body: "Transcripts reviewed against the audio before anything ships." },
    ],
    forWho: ["Speech recognition and speech-model teams", "Voice agents and IVR builders", "Contact-centre and speech analytics", "Multilingual model benchmarks"],
    proof: {
      title: "We build voice pipelines ourselves.",
      body: "Audio Stories, our product, writes, voices, scores and masters audio dramas in Hindi and English. Hear four finished episodes.",
      link: { href: "/products/audio-stories", label: "Hear Audio Stories" },
    },
    start: "Tell us the languages, dialects and hours you need; we record a sample set first.",
  },
  {
    slug: "visual-data",
    kind: "visual",
    name: "Visual data",
    audience: "For computer-vision teams in drones, agriculture, retail and inspection",
    title: "Images and video, turned into ground truth.",
    lede: "Cameras and drones capture far more than any team can review. We label, review and verify images and video against your taxonomy, and deliver datasets your models can train on.",
    summary: "Drone and camera images and video, labelled, reviewed and verified against your taxonomy, ready to train computer-vision models.",
    problems: [
      { title: "Capture outpaces review", body: "Survey flights and camera fleets produce more frames each week than in-house teams can label." },
      { title: "Labels that disagree", body: "Two annotators, two different calls: inconsistent labels become noise the model learns." },
      { title: "Model output is not ground truth", body: "Automated detections need a human pass before they are safe to train or report on." },
    ],
    deliver: [
      ["Inputs", "Drone and aerial photos, vehicle and dashcam frames, shelf and factory images"],
      ["Annotation", "Boxes, polygons, masks and image-level labels"],
      ["Taxonomy", "Yours, or a standard such as IRC road-defect codes"],
      ["Severity", "Defects graded by type and severity where the task needs it"],
      ["Quality control", "Multi-reviewer sampling, consistency checks, correction of AI pre-labels"],
      ["Outputs", "COCO, YOLO, Pascal VOC, or your own schema"],
    ],
    steps: [
      { title: "Intake", body: "Your images or video, with any existing labels or model predictions." },
      { title: "Guidelines", body: "Classes and edge cases agreed with examples before labelling starts." },
      { title: "Label and review", body: "Every batch labelled, then sampled and checked by a second reviewer." },
      { title: "Deliver", body: "Verified labels in your format, with notes on every ambiguous case." },
    ],
    forWho: ["Drone and aerial analytics", "Agriculture and earth observation", "Retail shelf and industrial inspection", "Road, bridge and dam inspection"],
    start: "Send 200 images and your class list; we return them labelled, with our questions.",
  },
  {
    slug: "document-scanning",
    kind: "docs",
    name: "Document scanning",
    audience: "For lenders, insurers, KYC, legal and accounting teams",
    title: "Documents in. Digit-perfect data out.",
    lede: "Loan files, claims, KYC packets and financial statements arrive as scans and phone photos. We turn them into structured data where every value keeps its page and box, and every number we cannot confirm is flagged.",
    summary: "Loan files, claims, KYC packets and financial statements turned into structured data. Every value keeps its page and box.",
    problems: [
      { title: "Retyping is slow and risky", body: "Teams key in statements and forms by hand, and one wrong digit travels into every decision." },
      { title: "OCR alone misreads", body: "Plain OCR loses tables, merges columns and confuses 0 with O and 1 with l." },
      { title: "No audit trail", body: "When a figure is questioned, nobody can show where on which page it came from." },
    ],
    deliver: [
      ["Inputs", "Digital PDFs, scans, fax copies and phone photos"],
      ["Document families", "Financial statements, tax, loan, legal and KYC IDs"],
      ["Tables", "Multi-page tables joined into one clean table"],
      ["Number check", "A second reader re-reads every number; disagreements are flagged"],
      ["Traceability", "Each value keeps its page, box, raw text and confidence"],
      ["Outputs", "Markdown, JSON and Excel, or labelled datasets to train your own models"],
    ],
    steps: [
      { title: "Send a packet", body: "A few real documents, in the condition you actually receive them." },
      { title: "DocPrep reads", body: "Pages straightened, tables rebuilt, every number read twice." },
      { title: "You check", body: "Click any value to see it on the page; flags show where to look." },
      { title: "Scale", body: "The same pipeline runs on the full volume, in your format." },
    ],
    forWho: ["Lenders and NBFCs", "Insurance claims", "KYC and onboarding", "Legal, tax and accounting AI"],
    proof: {
      title: "Measured, on our development set.",
      body: "DocPrep, our document product, against plain OCR on 100 documents across five families and five scan qualities.",
      link: { href: "/products/docprep", label: "Meet DocPrep" },
      figures: [
        { value: "74.2", unit: "/ 100", label: "DocPrep overall score; plain OCR scores 10.4" },
        { value: "98.5", unit: "/ 100", label: "On clean digital financial statements" },
        { value: "2.95", unit: "s / page", label: "On a laptop GPU" },
      ],
    },
    start: "Send ten documents as you receive them; we return the data and every flag.",
  },
];
