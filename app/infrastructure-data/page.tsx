import type { Metadata } from "next";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { InspectionHeroCanvas } from "@/components/MiniCanvases";

export const metadata: Metadata = {
  title: "Visual data: infrastructure inspection | Mosaic Labs",
  description:
    "Review, defect labelling and quality control of existing road, bridge and dam inspection imagery, delivered as structured defect datasets.",
};

export default function InfrastructureDataPage() {
  return (
    <>
      <PageHero
        back={{ href: "/solutions", label: "Domains" }}
        kicker="Visual data"
        title="Inspection imagery, turned into defect records."
        visual={<InspectionHeroCanvas className="hero-canvas" />}
      >
        <p>
          Survey vehicles and drones capture far more road, bridge and dam imagery than teams can review. We review,
          label and verify existing inspection imagery against agreed defect taxonomies, such as IRC codes, and
          deliver structured datasets in your format.
        </p>
      </PageHero>

      <Points
        title="Capture is fast. Review is the bottleneck."
        lede="Every frame has to be checked for distress, every defect graded by type and severity, and the reporting kept consistent across the whole network."
        items={[
          { title: "Repeating surveys", body: "Regular network surveys produce image sequences that outpace in-house review." },
          { title: "Standard defects", body: "Defects must be classified against standard criteria to be engineering-ready." },
          { title: "Verified labels", body: "Multi-reviewer sampling, consistency checks and correction of automated detections." },
        ]}
      />

      <Points
        numbered
        title="What we deliver."
        items={[
          { title: "Intake", body: "Road surface scans, vehicle camera frames, drone photography of bridges and dams, dashcam footage." },
          { title: "Labelling", body: "Cracks, potholes, ravelling, spalling and corrosion, graded by type and severity." },
          { title: "Quality control", body: "Reviewer checks against reference standards, including correction of AI detections." },
          { title: "Structured dataset", body: "Verified defect records mapped to your codes, schema and export format." },
        ]}
      />

      <Points
        title="Where it is used."
        items={[
          { title: "Pavement audits", body: "Structured distress logs for national and state highway surveys." },
          { title: "Bridges and dams", body: "Defect mapping across decks, piers and dam faces." },
          { title: "Maintenance planning", body: "Severity metrics that help prioritise repairs and justify budgets." },
          { title: "Model verification", body: "Human-labelled ground truth to train and correct detection models." },
        ]}
      />

      <Closing title="Have imagery waiting for review?" />
    </>
  );
}
