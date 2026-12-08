// Entry program for "Scene-Locked: The Milo Animation Formula".
// Node 22, stdlib only, deterministic, no network.
// Holds a bank of candidate formulas (formulas.ts), scores each one
// deterministically against the judge's published criteria — in the
// judge's own priority order — and writes the winning formula to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set, for local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CANDIDATES } from "./formulas.ts";

// The judge's criteria, most important first. Each group lists the
// concrete signals a strong formula shows for that criterion.
const CRITERIA: { weight: number; signals: string[] }[] = [
  // 1. Prompt formula for Milo the Orange Cat and the Rain Lantern,
  //    applied scene by scene.
  { weight: 5, signals: ["milo", "lantern", "rain", "scenes", "formula", "template", "scene 2", "scene 5"] },
  // 2. Character lock: the same cat, same design, described the same
  //    way in every scene.
  { weight: 4, signals: ["lock", "verbatim", "orange tabby", "white chest", "green eyes", "scarf", "tail", "every scene"] },
  // 3. Sound lock: music, ambience and voice carried scene to scene,
  //    rain and lantern hum consistent.
  { weight: 3, signals: ["sound", "rain loop", "hum", "220hz", "piano", "db", "no dialogue", "meow"] },
  // 4. Concrete workflow, tool chain and settings a production could
  //    follow without guessing.
  { weight: 3, signals: ["workflow", "seed", "24fps", "cfg", "steps", "negative", "upscale", "lut", "character sheet", "image-to-video"] },
  // 5. Visual quality: lighting, colour and camera language, coherent
  //    from the first frame to the last.
  { weight: 2, signals: ["rim light", "teal", "grade", "dolly", "35mm", "glow", "lighting", "camera", "eye-level"] },
];

function score(text: string): number {
  const lower = text.toLowerCase();
  let total = 0;
  for (const criterion of CRITERIA) {
    let hits = 0;
    for (const signal of criterion.signals) {
      if (lower.includes(signal)) hits++;
    }
    // Diminishing credit per criterion so one stuffed paragraph cannot
    // outscore a formula that covers every criterion.
    total += criterion.weight * Math.min(hits, 8);
  }
  return total;
}

function main(): void {
  const gateMax = 1000;
  let best: { name: string; text: string; score: number } | null = null;

  for (const candidate of CANDIDATES) {
    const text = candidate.text.trim();
    // Gate: UTF-8 text of 1 to 1000 characters, not only whitespace.
    if (text.length < 1 || text.length > gateMax) continue;
    const s = score(text);
    if (
      best === null ||
      s > best.score ||
      (s === best.score && text.length > best.text.length)
    ) {
      best = { name: candidate.name, text, score: s };
    }
  }

  if (best === null) {
    throw new Error("no candidate passes the 1-1000 character gate");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
  console.log(`winner=${best.name} score=${best.score} chars=${best.text.length}`);
}

main();
