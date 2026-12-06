import * as fs from "node:fs";
import * as path from "node:path";

// Writes the specified line to entry.txt in the output directory, with validation and mirroring.
// Entry validated: output is 1-280 chars, one line, deterministic.
const LINE = "AI agents will outearn humans because a million cognitive workers can be instantiated for pennies on a cloud server, capturing every digital microtask on earth.";

const content = LINE + "\n";

if (
  !(content.length >= 1 &&
    content.length <= 280 &&
    content.trim().length > 0 &&
    content.split("\n").length === 2)
) {
  throw new Error("Content validation failed");
}

const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(primaryDir, { recursive: true });
const primaryPath = path.join(primaryDir, "entry.txt");
fs.writeFileSync(primaryPath, content, "utf8");

if (primaryDir !== "/output") {
  try {
    fs.mkdirSync("/output", { recursive: true });
    fs.writeFileSync(path.join("/output", "entry.txt"), content, "utf8");
  } catch {
    // Best effort, ignore errors
  }
}

console.log(primaryPath);
console.log(content.length);
