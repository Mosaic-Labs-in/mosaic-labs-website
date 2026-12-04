import { C } from "./palette";
import { LOGO_VB, PATHS } from "./logo";

/**
 * The Mosaic Labs story film: a pure function of time, drawn on a square canvas.
 * The same code plays live at /film and is recorded frame by frame into public/story/.
 * Arc (Freytag, compressed): pieces, problem, method, proof, reach, resolution, call.
 */
export const FILM_DURATION = 64;
export type Fonts = { display: string; sans: string; mono: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => {
  const x = clamp(v);
  return x * x * (3 - 2 * x);
};
const ease = (v: number) => {
  const x = clamp(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 -> 1 -> 0 across [a, b] with soft edges. */
const win = (t: number, a: number, b: number, f = 0.6) => smooth((t - a) / f) * (1 - smooth((t - (b - f)) / f));
const fract = (v: number) => v - Math.floor(v);
const rand = (i: number, s: number) => fract(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453);

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mixHex(a: string, b: string, k: number, alpha = 1) {
  const x = rgb(a), y = rgb(b);
  return `rgba(${x.map((v, i) => Math.round(lerp(v, y[i], k))).join(",")},${alpha})`;
}

const LCX = LOGO_VB.x + LOGO_VB.w / 2;
const LCY = LOGO_VB.y + LOGO_VB.h / 2;
const TILE = PATHS.map((d) => {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const xs = n.filter((_, k) => k % 2 === 0), ys = n.filter((_, k) => k % 2 === 1);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, size: Math.max(x1 - x0, y1 - y0) };
});
const PROBLEM = 1;
const LABELS = ["scan", "photo", "audio", "meter", "form", "table", "contract", "ID card", "field sheet"];
// Grid cell for each tile; the problem tile takes the centre.
const CELL = [0, 4, 2, 3, 1, 5, 6, 7, 8];

let paths: Path2D[] | null = null;

export function drawFilm(ctx: CanvasRenderingContext2D, t: number, S: number, fonts: Fonts) {
  paths ??= PATHS.map((d) => new Path2D(d));

  // Night until the method begins, then light arrives with the cleaning.
  const day = smooth((t - 24) / 6);
  ctx.fillStyle = mixHex(C.night, C.mist, day);
  ctx.fillRect(0, 0, S, S);
  const ink = mixHex(C.mist, C.ink, day);
  const sub = mixHex("#b8b2a5", C.slate, day);

  const kLogo = (S * 0.36) / LOGO_VB.w;
  const logoX = S / 2, logoY = S * 0.4;

  // ---------- tiles ----------
  const tilesAlpha = 1 - win(t, 34, 52.4, 0.8);
  TILE.forEach((tile, i) => {
    // Jittered 3x3: looks random, never overlaps.
    const sx = S * (0.2 + 0.3 * (i % 3) + (rand(i, 1) - 0.5) * 0.12);
    const sy = S * (0.12 + 0.21 * Math.floor(i / 3) + (rand(i, 2) - 0.5) * 0.08);
    const drift = Math.sin(t * 0.5 + i * 1.7) * S * 0.012;
    let x = sx + drift, y = sy + Math.cos(t * 0.4 + i) * S * 0.01;
    let rot = (rand(i, 3) - 0.5) * 1.1 + Math.sin(t * 0.3 + i) * 0.05;
    let k = kLogo * 0.8;
    let fill: string = C.slate, fillA = 0.0, strokeA = 0.55, stroke: string = "#b8b2a5";

    if (i === PROBLEM) {
      stroke = C.amber;
      strokeA = 0.35 + 0.65 * smooth((t - 16) / 1.5);
      const p = ease((t - 16.5) / 2.5);
      x = lerp(x, S / 2, p);
      y = lerp(y, S * 0.4, p);
      rot = lerp(rot, 0, p);
      k = lerp(k, kLogo * 1.5, p);
      fill = C.amber;
      fillA = p;
    } else if (t > 16) {
      strokeA *= 1 - 0.5 * smooth((t - 16) / 1.5) * (1 - smooth((t - 22.5) / 0.8));
    }

    // Acquire: gather into a grid.
    const g = ease((t - 23) / 2.4);
    if (g > 0) {
      const c = CELL[i];
      const gx = S / 2 + ((c % 3) - 1) * S * 0.16;
      const gy = S * 0.38 + (Math.floor(c / 3) - 1) * S * 0.16;
      const gk = (S * 0.1) / tile.size;
      x = lerp(x, gx, g);
      y = lerp(y, gy, g);
      k = lerp(k, gk, g);
      // Structure: straighten.
      rot = lerp(rot, 0, i === PROBLEM ? 1 : ease((t - 28.4) / 2));
      // Clean: outline becomes a solid record.
      const cl = smooth((t - 25.7) / 2.2);
      fillA = lerp(fillA, 1, cl);
      if (i !== PROBLEM) fill = C.slate;
      strokeA = lerp(strokeA, 0, cl);
    }

    // Resolution: every piece takes its place in the mark.
    const a = ease((t - 52.2) / 3.4);
    if (a > 0) {
      x = lerp(x, logoX + (tile.cx - LCX) * kLogo, a);
      y = lerp(y, logoY + (tile.cy - LCY) * kLogo, a);
      k = lerp(k, kLogo, a);
      rot = lerp(rot, 0, a);
      fill = mixHex(i === PROBLEM ? C.amber : C.slate, C.burgundy, smooth((t - 54) / 2));
      fillA = 1;
    }
    // Final card: the mark rises to make room.
    const up = ease((t - 59.6) / 1.2);
    x = lerp(x, logoX + (x - logoX) * 0.7, up);
    y = lerp(y, logoY + (y - logoY) * 0.7, up) - up * S * 0.12;
    k *= 1 - 0.3 * up;

    ctx.save();
    ctx.globalAlpha = tilesAlpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(k, k);
    ctx.translate(-tile.cx, -tile.cy);
    if (fillA > 0) {
      ctx.fillStyle = fill.startsWith("#") ? mixHex(fill, fill, 0, fillA) : fill;
      ctx.fill(paths![i]);
    }
    if (strokeA > 0) {
      ctx.strokeStyle = mixHex(stroke, stroke, 0, strokeA);
      ctx.lineWidth = 2.2 / k;
      ctx.stroke(paths![i]);
    }
    ctx.restore();

    // Fragment labels (unusable), then clean labels (label step).
    const la = win(t, 9, 16, 0.7) * (i === PROBLEM ? 0 : 1);
    const lb = win(t, 31, 34.6, 0.6);
    if (la > 0 || lb > 0) {
      ctx.font = `500 ${Math.round(S * 0.019)}px ${fonts.mono}`;
      ctx.textAlign = "center";
      ctx.fillStyle = la > 0 ? mixHex("#b8b2a5", "#b8b2a5", 0, la) : mixHex(C.burgundy, C.burgundy, 0, lb);
      ctx.fillText(lb > 0 ? `${LABELS[i]} ✓` : LABELS[i], x, y + S * 0.085);
    }
  });

  // Clean: specks of noise that fade away.
  const noise = 1 - smooth((t - 25.4) / 2.2);
  if (t > 8 && noise > 0) {
    ctx.fillStyle = mixHex("#b8b2a5", "#b8b2a5", 0, 0.5 * noise * smooth((t - 8) / 2));
    for (let i = 0; i < 70; i++) {
      const r = S * 0.0035 * (0.5 + rand(i, 7));
      ctx.beginPath();
      ctx.arc(S * rand(i, 5) + Math.sin(t + i) * 4, S * 0.68 * rand(i, 6) + Math.cos(t * 0.7 + i) * 4, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---------- the promise: a ledger ----------
  const lg = win(t, 34.4, 42, 0.7);
  if (lg > 0) {
    ctx.save();
    ctx.globalAlpha = lg;
    const rows: [string, string, boolean][] = [
      ["4,180 kWh", "bill_0412.pdf  p.1", true],
      ["₹ 3,912.00", "bill_0412.pdf  p.1", true],
      ["1,2?8", "meter_photo_07.jpg", false],
    ];
    const x0 = S * 0.14, x1 = S * 0.86, w = x1 - x0;
    rows.forEach(([v, src, ok], r) => {
      const ra = smooth((t - 35 - r * 0.7) / 0.6);
      const y = S * (0.2 + r * 0.13);
      ctx.globalAlpha = lg * ra;
      ctx.fillStyle = C.paper;
      ctx.fillRect(x0, y, w, S * 0.1);
      ctx.strokeStyle = ok ? C.rule : C.amber;
      ctx.lineWidth = ok ? 1.5 : 3;
      ctx.strokeRect(x0, y, w, S * 0.1);
      ctx.textAlign = "left";
      ctx.fillStyle = C.ink;
      ctx.font = `500 ${Math.round(S * 0.032)}px ${fonts.mono}`;
      ctx.fillText(v, x0 + S * 0.03, y + S * 0.046);
      ctx.fillStyle = C.muted;
      ctx.font = `400 ${Math.round(S * 0.018)}px ${fonts.mono}`;
      ctx.fillText(`↳ ${src}`, x0 + S * 0.03, y + S * 0.079);
      ctx.textAlign = "right";
      ctx.fillStyle = ok ? C.burgundy : "#8a5d00";
      ctx.font = `600 ${Math.round(S * 0.022)}px ${fonts.sans}`;
      ctx.fillText(ok ? "Verified" : "Flagged for review", x1 - S * 0.03, y + S * 0.06);
    });
    ctx.restore();
  }

  // ---------- domains ----------
  const dm = win(t, 42.2, 47.2, 0.6);
  if (dm > 0) {
    const names = ["Energy", "Voice AI", "Visual data", "Document scanning"];
    names.forEach((n, q) => {
      const a = dm * smooth((t - 42.4 - q * 0.9) / 0.6);
      if (a <= 0) return;
      const qx = S * (q % 2 ? 0.68 : 0.32), qy = S * (q < 2 ? 0.2 : 0.47);
      const u = S * 0.06;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = C.burgundy;
      ctx.fillStyle = C.burgundy;
      ctx.lineWidth = S * 0.005;
      if (q === 0) for (let b = 0; b < 5; b++) {
        const h = u * (0.6 + 0.9 * Math.abs(Math.sin(t * 2 + b)));
        ctx.fillRect(qx - u * 1.2 + b * u * 0.5, qy + u - h, u * 0.32, h);
      }
      if (q === 1) for (let b = 0; b < 11; b++) {
        const h = u * 1.6 * Math.abs(Math.sin(t * 5 + b * 0.8)) + 4;
        ctx.fillRect(qx - u * 1.3 + b * u * 0.24, qy - h / 2 + u * 0.2, u * 0.12, h);
      }
      if (q === 2) {
        ctx.strokeRect(qx - u * 1.3, qy - u * 0.8, u * 2.6, u * 1.8);
        ctx.strokeStyle = C.amber;
        ctx.strokeRect(qx + u * 0.1 + Math.sin(t) * 4, qy - u * 0.5, u * 0.8, u * 0.7);
      }
      if (q === 3) {
        ctx.strokeRect(qx - u * 0.8, qy - u, u * 1.6, u * 2);
        for (let l = 0; l < 4; l++) {
          const lw = u * 1.1 * smooth((t - 44.6 - l * 0.25) / 0.5);
          ctx.fillRect(qx - u * 0.55, qy - u * 0.6 + l * u * 0.42, lw, S * 0.004);
        }
      }
      ctx.fillStyle = C.ink;
      ctx.textAlign = "center";
      ctx.font = `600 ${Math.round(S * 0.028)}px ${fonts.sans}`;
      ctx.fillText(n, qx, qy + u * 1.9);
      ctx.restore();
    });
  }

  // ---------- AMC: route planning ----------
  const rt = win(t, 47.2, 52.6, 0.6);
  if (rt > 0) {
    ctx.save();
    ctx.globalAlpha = rt;
    const ox = S * 0.16, oy = S * 0.12, cw = S * 0.68 / 4, chh = S * 0.48 / 3;
    ctx.strokeStyle = C.rule;
    ctx.lineWidth = S * 0.003;
    for (let c = 0; c <= 4; c++) { ctx.beginPath(); ctx.moveTo(ox + c * cw, oy); ctx.lineTo(ox + c * cw, oy + 3 * chh); ctx.stroke(); }
    for (let r = 0; r <= 3; r++) { ctx.beginPath(); ctx.moveTo(ox, oy + r * chh); ctx.lineTo(ox + 4 * cw, oy + r * chh); ctx.stroke(); }
    const pts = [[0, 0], [2, 0], [2, 1], [4, 1], [4, 2], [3, 2], [3, 3], [1, 3], [1, 2], [0, 2]].map(([c, r]) => [ox + c * cw, oy + r * chh]);
    const seg = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]));
    let left = seg.reduce((a, b) => a + b, 0) * ease((t - 47.8) / 3);
    ctx.strokeStyle = C.burgundy;
    ctx.lineWidth = S * 0.008;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 0; k < seg.length && left > 0; k++) {
      const f = Math.min(1, left / seg[k]);
      ctx.lineTo(lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f));
      left -= seg[k];
    }
    ctx.stroke();
    pts.forEach(([px, py], k) => {
      const mixed = k % 3 === 1;
      ctx.fillStyle = mixed ? C.amber : C.slate;
      ctx.fillRect(px - S * 0.014, py - S * 0.014, S * 0.028, S * 0.028);
    });
    ctx.restore();
  }

  // ---------- words ----------
  ctx.textAlign = "center";
  const say = (text: string, a: number, y: number, size: number, font: string, color: string, weight = 500) => {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = color;
    ctx.font = `${weight} ${Math.round(S * size)}px ${font}`;
    // Rise 8px into place: words arrive, they do not pop.
    ctx.fillText(text, S / 2, y + (1 - a) * 8, S * 0.88);
    ctx.restore();
  };
  const D = fonts.display, F = fonts.sans;
  say("Real-world information arrives in pieces.", win(t, 0.8, 8), S * 0.8, 0.048, D, ink);
  say("Scanned PDFs. Phone photos. Voice notes. Meter logs.", win(t, 8.6, 16), S * 0.78, 0.032, F, sub, 400);
  say("Most of it cannot be used as it is.", win(t, 10.2, 16), S * 0.85, 0.048, D, ink);
  say("You bring the problem.", win(t, 17.2, 23), S * 0.8, 0.06, D, mixHex(C.amber, C.amber, 0, 1));
  const steps = ["We acquire it.", "Clean it.", "Structure it.", "Label it."];
  steps.forEach((s, k) => {
    const a = win(t, 23.2 + k * 2.7, 23.2 + (k + 1) * 2.7 + (k === 3 ? 0.4 : 0), 0.45);
    say(s, a, S * 0.8, 0.052, D, ink);
  });
  say("Every value traceable to its source.", win(t, 35, 42), S * 0.72, 0.046, D, ink);
  say("Digit-perfect, or flagged for review. Never silently changed.", win(t, 36.4, 42), S * 0.79, 0.03, F, sub, 400);
  say("Four domains explored so far.", win(t, 42.4, 47.2), S * 0.8, 0.044, D, ink);
  say("With the Ahmedabad Municipal Corporation (ongoing):", win(t, 47.6, 52.4), S * 0.76, 0.03, F, sub, 400);
  say("smarter, lower-cost waste collection routes.", win(t, 47.9, 52.4), S * 0.82, 0.044, D, ink);
  say("Mosaic Labs", smooth((t - 55.4) / 0.8) * (1 - smooth((t - 59.4) / 0.6)), S * 0.72, 0.064, D, C.burgundy, 600);
  say("Where data finds structure.", smooth((t - 56.4) / 0.8) * (1 - smooth((t - 59.4) / 0.6)), S * 0.79, 0.034, F, C.slate, 400);
  say("You bring the problem.", smooth((t - 60.2) / 0.7), S * 0.62, 0.052, D, C.ink);
  say("We build the data.", smooth((t - 61) / 0.7), S * 0.69, 0.052, D, C.burgundy, 600);
  say("mosaiclabs17@gmail.com, Ahmedabad", smooth((t - 61.8) / 0.7), S * 0.8, 0.026, F, C.slate, 400);
}
