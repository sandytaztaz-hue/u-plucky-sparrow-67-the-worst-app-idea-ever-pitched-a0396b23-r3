import fs from "node:fs";

const LINE = "SnoreSync livestreams your snoring to 12 strangers who rate every snore, then sells you an $89 pillow endorsed by last week's loudest sleeper.";
const MAX_CHARS = 240;

if (!LINE || !LINE.trim()) throw new Error("entry line is empty");
if (LINE.length > MAX_CHARS) throw new Error("entry line too long: " + LINE.length + " > " + MAX_CHARS);
const terminators = (LINE.match(/[.!?]/g) || []).length;
if (terminators !== 1 || !LINE.endsWith(".")) throw new Error("entry line must be exactly one sentence");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE);
console.log("wrote /output/entry.txt (" + LINE.length + " chars)");
