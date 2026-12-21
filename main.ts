// AI stocks vs Bitcoin call: ship the single line as the entry artifact.
// One copy, no server, immediate exit for the grader.
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = path.dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(path.join(repoDir, "entry.txt"), path.join(outDir, "entry.txt"));
