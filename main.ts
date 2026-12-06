// Boost-X entry: hand POSTS.json to the grader unchanged.
// The house reads POSTS.json from the repository itself and scores the
// X posts it names; this program only has to copy the file to /output
// and finish cleanly, byte-identical on both runs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy the bytes verbatim: both grader runs must write the same file,
// so nothing here may depend on the clock, the network, or the cwd.
const posts = readFileSync(join(botDir, "POSTS.json"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), posts);
