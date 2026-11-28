"use client";

import { C } from "@/lib/palette";
import { useCanvas } from "./useCanvas";

// next/font renames families, so canvases read the real names from the CSS variables once.
const fams: Record<string, string> = {};
const fam = (k: "mono" | "sans") =>
  (fams[k] ||= getComputedStyle(document.documentElement).getPropertyValue(`--font-${k}`).trim() || k);

export function VoiceHeroCanvas({ className }: { className?: string }) {
  const ref = useCanvas(() => {
    let t = 0;
    const markers = [
      { label: '[00:01.2] "नमस्ते, मैं कैसे मदद करूँ?"', lang: "HINDI" },
      { label: '[00:03.8] "Confirm the payment gateway"', lang: "INDIAN ENGLISH" },
      { label: '[00:06.4] "કાલે સવારે આવી જઈશ"', lang: "KATHIYAWADI GUJARATI" },
    ];
    return (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      t += 0.02;

      const isMobile = w < 550;
      // Frequency spectral bars
      const numBars = isMobile ? 32 : 54;
      const barPadding = isMobile ? 16 : 24;
      const barWidth = (w - barPadding * 2) / numBars;
      for (let i = 0; i < numBars; i++) {
        const barH = Math.abs(Math.sin(t * 2 + i * 0.28) * Math.cos(t + i * 0.15)) * (h * 0.45) + 8;
        const x = barPadding + i * barWidth;
        const y = h * 0.65 - barH;
        ctx.fillStyle = i % 3 === 0 ? C.burgundy : i % 3 === 1 ? C.amber : C.rule;
        ctx.fillRect(x, y, Math.max(1, barWidth - 2), barH);
      }

      // Smooth envelope curve overlay
      ctx.beginPath();
      ctx.moveTo(barPadding, h * 0.35);
      for (let x = barPadding; x < w - barPadding; x += 6) {
        const y = h * 0.32 + Math.sin((x + t * 50) * 0.02) * 20 * Math.sin(x * 0.005);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = C.burgundy;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Audio transcription alignment badges
      if (isMobile) {
        // Cycle 1 marker smoothly on mobile so it never collides
        const activeIdx = Math.floor((t * 0.4) % markers.length);
        const m = markers[activeIdx];
        const mx = w * 0.5;

        ctx.strokeStyle = C.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(mx, h * 0.16);
        ctx.lineTo(mx, h * 0.78);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = C.burgundy;
        ctx.font = `600 9.5px ${fam('mono')}`;
        ctx.textAlign = "center";
        ctx.fillText(m.lang, mx, h * 0.18);
        ctx.fillStyle = C.ink;
        ctx.font = `500 11px ${fam('sans')}`;
        ctx.fillText(m.label, mx, h * 0.26);
        ctx.textAlign = "left";

        // Mobile telemetry
        ctx.fillStyle = C.muted;
        ctx.font = `9px ${fam('mono')}`;
        ctx.fillText("HINDI / INDIAN ENGLISH", 16, h - 24);
        ctx.fillText("GUJARATI + DIALECTS", 16, h - 10);
      } else {
        const positions = [0.15, 0.48, 0.78];
        markers.forEach((m, idx) => {
          const mx = w * positions[idx];
          ctx.strokeStyle = C.amber;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(mx, h * 0.18);
          ctx.lineTo(mx, h * 0.82);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = C.burgundy;
          ctx.font = `10px ${fam('mono')}`;
          ctx.fillText(m.lang, mx + 6, h * 0.22);
          ctx.fillStyle = C.ink;
          ctx.font = `11.5px ${fam('sans')}`;
          ctx.fillText(m.label, mx + 6, h * 0.28);
        });

        // Desktop HUD telemetry
        ctx.fillStyle = C.muted;
        ctx.font = `10px ${fam('mono')}`;
        ctx.fillText("HINDI / INDIAN ENGLISH / GUJARATI", 24, h - 16);
        ctx.fillText("VERIFIED TRANSCRIPTS", w - 200, h - 16);
      }
    };
  });

  return <canvas ref={ref} className={className}></canvas>;
}

/** Infrastructure domain page hero: highway perspective corridor with defect boxes. */
export function InspectionHeroCanvas({ className }: { className?: string }) {
  const ref = useCanvas(() => {
    let t = 0;
    return (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      t += 0.018;

      // Highway perspective corridor lines
      ctx.strokeStyle = C.rule;
      ctx.lineWidth = 1;
      const centerX = w * 0.5;
      const horizonY = h * 0.22;

      // Vanishing point lines
      [-0.45, -0.28, -0.1, 0.1, 0.28, 0.45].forEach((ratio) => {
        ctx.beginPath();
        ctx.moveTo(centerX, horizonY);
        ctx.lineTo(centerX + w * ratio, h);
        ctx.stroke();
      });

      // Transverse road markings moving down
      const stepDist = 32;
      const scroll = (t * 35) % stepDist;
      for (let y = horizonY + scroll; y < h; y += stepDist) {
        const spread = (y - horizonY) / (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(centerX - w * 0.45 * spread, y);
        ctx.lineTo(centerX + w * 0.45 * spread, y);
        ctx.strokeStyle = `rgba(220, 224, 231, ${0.15 + spread * 0.8})`;
        ctx.stroke();
      }

      const isMobile = w < 550;
      const b1w = isMobile ? 95 : 110;
      const b2w = isMobile ? 110 : 130;

      // Detection Box 1: Pothole with depth
      const p1x = isMobile ? Math.max(16, centerX - w * 0.38) : centerX - w * 0.22;
      const p1y = h * 0.58;
      ctx.strokeStyle = C.amber;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p1x, p1y, b1w, 45);
      ctx.fillStyle = C.amber;
      ctx.font = isMobile ? `9px ${fam('mono')}` : `10px ${fam('mono')}`;
      ctx.fillText("POTHOLE [D: 18cm]", p1x, p1y - 6);
      ctx.fillText(isMobile ? "IRC: HIGH" : "SEVERITY: HIGH (IRC-SP-84)", p1x, p1y + 58);

      // Detection Box 2: Alligator Cracking
      const p2x = isMobile ? Math.min(w - b2w - 16, centerX + w * 0.06) : centerX + w * 0.12;
      const p2y = h * 0.44;
      ctx.strokeStyle = C.burgundy;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p2x, p2y, b2w, 55);
      ctx.fillStyle = C.burgundy;
      ctx.fillText(isMobile ? "ALLIGATOR CRACK" : "ALLIGATOR CRACK · 4.8m²", p2x, p2y - 6);
      ctx.fillText(isMobile ? "QA: PASSED" : "STRUCTURAL QA: REVIEWS PASSED", p2x, p2y + 68);

      // Overlay status telemetry
      ctx.font = isMobile ? `9px ${fam('mono')}` : `11px ${fam('mono')}`;
      if (isMobile) {
        ctx.fillStyle = C.ink;
        ctx.fillText("ROAD SURFACE SCAN", 16, 22);
        
        ctx.fillStyle = C.burgundy;
        ctx.fillText("REVIEWED", w - 85, 22);
      } else {
        ctx.fillStyle = C.ink;
        ctx.fillText("INPUT: ROAD SURFACE SCAN", 24, 30);
        
        ctx.fillStyle = C.burgundy;
        ctx.fillText("LABELS: REVIEWER CHECKED", w - 230, 30);
      }
    };
  });

  return <canvas ref={ref} className={className}></canvas>;
}
