import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

const bytes = readFileSync(dst);
const sha256 = createHash("sha256").update(bytes).digest("hex");
console.log("source: THE DAILY ATLAS — Sunday 29 November 2026, 21 stories");
console.log(`entry.png: ${bytes.length} bytes, sha256 ${sha256}`);
console.log(`wrote ${dst}`);
