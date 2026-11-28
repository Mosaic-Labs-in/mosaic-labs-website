/**
 * Records the code-drawn story film (/film?render) with its narration into
 * public/story/mosaic-story.mp4 (H.264 + AAC, plays in every browser) and poster.jpg.
 * Frame-exact: each frame is drawn at its own timestamp, so the video never drops frames.
 * Narration lines and their time windows live in scripts/film-narration.json; each line is
 * spoken by Piper (a local text-to-speech model) and placed at its start time.
 *
 *   npm run build && npm start            # in one shell (port 3000)
 *   PLAYWRIGHT_CORE=/path/to/playwright-core FFMPEG=/path/to/ffmpeg \
 *   PIPER_VOICE=~/.cache/docprep-story/voice/en_US-ryan-high.onnx npm run film
 *
 * Needs playwright-core, an ffmpeg with libx264 and aac, and Piper (default: `uvx --from piper-tts piper`).
 */
const { spawn, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");
const LINES = require("./film-narration.json");

const URL = process.env.FILM_URL || "http://localhost:3000/film?render";
const FPS = Number(process.env.FPS || 30);
const OUT = path.join(__dirname, "..", "public", "story");
const POSTER_AT = 4.6; // the opening: tiles in pieces, first line on screen. The ending stays a surprise.
const VOICE = process.env.PIPER_VOICE;
const PIPER = (process.env.PIPER || "uvx --from piper-tts piper").split(" ");

/** Seconds of audio in a PCM WAV file. */
function wavSeconds(file) {
  const b = fs.readFileSync(file);
  return b.readUInt32LE(40) / b.readUInt32LE(28); // data size / byte rate
}

function speak(tmp) {
  if (!VOICE) throw new Error("set PIPER_VOICE to a Piper .onnx voice");
  return LINES.map((l, i) => {
    const file = path.join(tmp, `${i}.wav`);
    execFileSync(PIPER[0], [...PIPER.slice(1), "-m", VOICE, "-f", file, "--sentence-silence", "0.3"], {
      input: l.text,
      stdio: ["pipe", "ignore", "inherit"],
    });
    const secs = wavSeconds(file);
    // A line that overruns its window would talk over the next scene.
    if (l.at + secs > l.until) throw new Error(`line ${i} is ${secs.toFixed(2)}s, window is ${(l.until - l.at).toFixed(1)}s: "${l.text}"`);
    return file;
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mosaic-film-"));
  const wavs = speak(tmp);

  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForFunction(() => !!window.__film);
  await page.evaluate(() => window.__film.ready);
  const duration = await page.evaluate(() => window.__film.duration);

  const frame = async (t) => Buffer.from((await page.evaluate((x) => window.__film.frame(x), t)).split(",")[1], "base64");
  fs.writeFileSync(path.join(OUT, "poster.jpg"), await frame(POSTER_AT));

  const mix =
    wavs.map((_, i) => `[${i + 1}:a]adelay=${Math.round(LINES[i].at * 1000)}:all=1[a${i}]`).join(";") +
    `;${wavs.map((_, i) => `[a${i}]`).join("")}amix=inputs=${wavs.length}:normalize=0,apad[a]`;
  const ff = spawn(process.env.FFMPEG || "ffmpeg", [
    "-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "pipe:0",
    ...wavs.flatMap((w) => ["-i", w]),
    "-filter_complex", mix, "-map", "0:v", "-map", "[a]",
    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-t", String(duration),
    path.join(OUT, "mosaic-story.mp4"),
  ], { stdio: ["pipe", "inherit", "inherit"] });

  const total = Math.round(duration * FPS);
  for (let i = 0; i < total; i++) {
    const buf = await frame(i / FPS);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % FPS === 0) process.stdout.write(`\r${Math.round((i / total) * 100)}%`);
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on("close", r));
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  if (code !== 0) throw new Error(`ffmpeg exited with ${code}`);
  console.log(`\nwrote ${OUT}/mosaic-story.mp4 (${total} frames, ${wavs.length} narration lines) and poster.jpg`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
