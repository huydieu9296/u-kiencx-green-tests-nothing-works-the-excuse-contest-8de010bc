// Green Tests, Nothing Works: The Excuse Contest — make.fun text bounty entry.
// Reads entry.txt next to this file, validates it against the kit gate
// (1-140 characters, one line, no surrounding whitespace), and writes the
// raw bytes unchanged to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;
const MIN_CHARS = 1;

function fail(message: string): never {
  throw new Error(`entry.txt rejected: ${message}`);
}

// Every gate check in one place, so a failing entry names the exact rule
// it broke instead of dying with a bare assertion.
function validate(text: string): number {
  if (text.includes("\r") || text.includes("\n")) {
    fail("must be exactly one line (no CR/LF)");
  }
  const chars = [...text].length; // Unicode code points, per the kit gate
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    fail("must not be blank or whitespace-only");
  }
  if (text !== text.trim()) {
    fail("must not have leading or trailing whitespace");
  }
  return chars;
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const outputPath = join(outputDir, "entry.txt");

const raw = readFileSync(sourcePath);
let text: string;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
} catch {
  fail("is not valid UTF-8");
}
const chars = validate(text);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, raw);

// Read the output back and prove it is the same entry, byte for byte.
const back = readFileSync(outputPath);
if (back.length !== raw.length || !back.equals(raw)) {
  throw new Error(
    `output verification failed: wrote ${raw.length} bytes, read back ${back.length}`,
  );
}

console.log(`source: ${sourcePath}`);
console.log(`output: ${outputPath}`);
console.log(`chars: ${chars}`);
console.log(`bytes: ${raw.length}`);
console.log(`entry: ${text}`);
console.log("ok: output is byte-identical to entry.txt");
