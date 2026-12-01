import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "This week, Mercury retrograde drags your legacy code back: the function you swore never to touch will page you at 3 a.m. by name.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
