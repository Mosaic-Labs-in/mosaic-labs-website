import type { Metadata } from "next";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { VoiceHeroCanvas } from "@/components/MiniCanvases";

export const metadata: Metadata = {
  title: "Voice data for AI: Hindi, English and Gujarati | Mosaic Labs",
  description:
    "Speech datasets across Hindi, Indian English and Gujarati, with regional dialects, everyday conversation and natural code-switching, paired with verified transcripts.",
};

export default function VoiceDataPage() {
  return (
    <>
      <PageHero
        back={{ href: "/solutions", label: "Domains" }}
        kicker="Voice AI"
        title="Speech data, the way people actually speak."
        visual={<VoiceHeroCanvas className="hero-canvas" />}
      >
        <p>
          Speech systems fail on the accents and mixed-language sentences they never heard in training. We collect
          and structure Hindi, Indian English and Gujarati speech, including regional dialects and spontaneous
          code-switching, paired with verified transcripts.
        </p>
      </PageHero>

      <Points
        title="Why dialect diversity matters."
        lede="A model trained on textbook speech degrades on regional pronunciation, conversational pace and mixed language. Good speech data is built from how people really talk."
        items={[
          {
            title: "Authentic dialects",
            body: "Kathiyawadi and Northern Gujarati variation, captured through reviewed speaker backgrounds rather than inferred from geography.",
          },
          {
            title: "Natural language mixing",
            body: "Spontaneous Hindi-English and Gujarati-English switching, as multilingual speakers use it every day.",
          },
          {
            title: "Consent and governance",
            body: "Informed consent, clear usage terms, secure handling and documented collection criteria.",
          },
        ]}
      />

      <Points
        title="What we deliver."
        lede="Speech datasets structured to your application, audio format and transcription standard."
        items={[
          {
            title: "Hindi",
            body: "Conversational and read speech.",
            list: ["Natural conversation", "Scripted prompts", "Regional accent range", "Hindi-English code-switching"],
          },
          {
            title: "Indian English",
            body: "Across fluency and accent levels.",
            list: ["Conversational and read", "Varied speaking speeds", "Hindi-English and Gujarati-English mixing"],
          },
          {
            title: "Gujarati and dialects",
            body: "Standard, conversational and regional.",
            list: ["Kathiyawadi variation", "Northern Gujarati", "Gujarati-English and Gujarati-Hindi mixing"],
          },
        ]}
      />

      <Points
        numbered
        title="From recording to verified dataset."
        items={[
          { title: "Check", body: "Every recording is checked for background noise, clipping and incomplete speech." },
          { title: "Segment and transcribe", body: "Audio is segmented, transcribed, language-identified and dialect-labelled." },
          { title: "Verify", body: "Transcripts are reviewed against the audio before anything ships." },
          { title: "Deliver", body: "Clean audio, verified transcripts, speaker metadata and documentation, in your format." },
        ]}
      />

      <Points
        title="Where it is used."
        items={[
          { title: "Speech recognition", body: "Train and evaluate speech-to-text across Indian languages and accents." },
          { title: "Voice assistants", body: "Natural phrasing and conversational turns for multilingual voice agents." },
          { title: "Multilingual models", body: "Benchmarks for language-specific performance and speech tokenisation." },
          { title: "Support and products", body: "Regional speech patterns for contact centres and voice-enabled products." },
        ]}
      />

      <Closing title="Need speech in a language we have not listed?">
        Language coverage keeps growing. Tell us the languages, dialects and hours you need, and we will tell you how we
        would collect them.
      </Closing>
    </>
  );
}
