// Candidate formulas for "Scene-Locked: The Milo Animation Formula".
// Each candidate is a complete, self-contained animation prompt formula for
// Milo the Orange Cat and the Rain Lantern, written in this session.
// main.ts scores them deterministically against the judge's criteria
// (in the judge's own priority order) and writes the winner to
// /output/entry.txt. Every candidate must stay within the 1000-char gate.

export const CANDIDATES: { name: string; text: string }[] = [
  {
    name: "full-lock",
    text: `MILO FORMULA — Scene-Locked Animation Prompt Template
LOCK (paste verbatim in every scene prompt): "Milo, orange tabby cat, white chest patch, green eyes, amber-striped tail, red scarf; warm rim light."
SCENES (LOCK + one line): 1 Rainy street: Milo under awning, rain streaks, neon reflections. 2 Discovery: brass rain lantern glows teal in a puddle. 3 Lantern lit: teal glow washes Milo's fur. 4 Storm: lantern flickers, Milo shields its flame. 5 Dawn: rain stops, lantern dims, Milo carries it home.
SOUND (locked all scenes): rain loop -18dB; lantern hum 220Hz + shimmer, in from scene 2; same 4-note piano motif; no dialogue, one soft meow.
WORKFLOW: 1) Character sheet (front/side/back), seed 7. 2) Image-to-video, 24fps, 1024x576, CFG 7, 30 steps, seed locked/scene. 3) Negative: "extra limbs, color shift, blur, text". 4) Upscale x2, teal-orange LUT grade.
CAMERA: slow dolly-in, eye-level, 35mm; same grade every scene. CHECK: fur, scarf, lantern frame to frame; re-roll drift.`,
  },
  {
    name: "story-first",
    text: `MILO FORMULA — The Rain Lantern
CHARACTER LOCK: Milo is always "small orange tabby cat, white chest, green eyes, red scarf, amber-striped tail" — copy that line into every prompt, never paraphrase it.
SCENES: 1 Rainy street, Milo under an awning as rain falls. 2 He finds a brass lantern glowing teal in a puddle. 3 The lantern lights, its glow washing his fur. 4 A storm hits and Milo shields the flame. 5 Dawn breaks, rain stops, Milo carries the lantern home.
SOUND: steady rain ambience in every scene; a low lantern hum from scene 2 on; gentle piano, same theme throughout; no dialogue.
WORKFLOW: build a character sheet first, then generate each scene image-to-video from it at 24fps, keeping one seed per scene. Negative prompt: "extra limbs, color shift, blur, text". Upscale and apply one teal-orange grade to all scenes.
CAMERA: eye-level, slow dolly-in, 35mm look. CHECK each shot against the character sheet before moving on.`,
  },
  {
    name: "workflow-heavy",
    text: `MILO FORMULA — Production Workflow for Milo the Orange Cat and the Rain Lantern
PROMPT TEMPLATE: "[LOCK] + [SCENE] + [ACTION] + [LIGHT] + [CAMERA]" where LOCK = "Milo, small orange tabby cat, white chest patch, green eyes, red scarf".
PIPELINE: 1) Character sheet: front, side, back views, seed 7, 1024x1024. 2) Keyframes per scene, image-to-video, 24fps, 1024x576, CFG 7, 30 steps, motion 5. 3) Negative prompt: "extra limbs, deformed, color shift, blur, text, watermark". 4) Upscale x2 with detail pass, teal-orange LUT, grain 4%. 5) Edit: 2s handles, cross-dissolve 12 frames.
SCENES: rainy street; lantern discovery; lantern lit; storm; dawn homecoming — each built from the same LOCK and keyframes.
SOUND: rain bed -18dB, lantern hum 220Hz, piano motif.
CAMERA: 35mm, eye-level, slow dolly-in; same grade throughout.`,
  },
  {
    name: "character-visual",
    text: `MILO FORMULA — Keep the Cat, Keep the Glow
CHARACTER LOCK (every scene, word for word): "Milo, small orange tabby cat, white chest patch, green eyes, amber-striped tail, red scarf; soft 3D Pixar-style render, warm rim light, teal accents."
VISUAL QUALITY: teal-and-amber palette in every shot; wet cobblestones reflect neon; lantern glow is the key light from scene 2 on; soft volumetric rain; shallow depth of field; film grain, no plastic look.
SCENES: 1 Rainy street under an awning. 2 Lantern found glowing in a puddle. 3 Lantern lit, glow on Milo's fur. 4 Storm, Milo shields the flame. 5 Dawn, Milo carries the lantern home.
SOUND: rain throughout, lantern hum, gentle piano, no dialogue.
WORKFLOW: character sheet first, then image-to-video per scene, same seed family, one grade for all shots; re-roll any frame where the scarf or tail stripes change.`,
  },
  {
    name: "short-sketch",
    text: `MILO FORMULA
Make a cute animation of Milo the orange cat and a magic rain lantern. Keep the cat looking the same in every scene: orange tabby, red scarf. Scenes: rainy street, finding the lantern, lantern glowing, storm, dawn. Add rain sounds and soft music. Use a good AI video tool, 24fps, nice lighting, teal and orange colors, slow camera moves. Check each scene matches the last one.`,
  },
];
