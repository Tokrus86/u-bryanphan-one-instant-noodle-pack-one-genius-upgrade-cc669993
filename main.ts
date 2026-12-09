import { writeFileSync, mkdirSync } from "node:fs";

// Competition gate: one sentence, 1-180 characters.
const MIN_LEN = 1;
const MAX_LEN = 180;

const LINE =
  "Spoon chili crisp over the noodles so the hot oil crackles and the crunchy garlic and chilies turn a bland packet into something you crave by the mouthful.";

function validateGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (line.length < MIN_LEN || line.length > MAX_LEN) {
    throw new Error(
      `entry is ${line.length} characters, outside the ${MIN_LEN}-${MAX_LEN} gate`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, the final period.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
}

validateGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
