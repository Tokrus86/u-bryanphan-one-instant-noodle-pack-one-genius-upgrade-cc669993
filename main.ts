import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Spoon chili crisp over the noodles so the hot oil crackles and the crunchy garlic and chilies turn a bland packet into something you crave by the mouthful.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
