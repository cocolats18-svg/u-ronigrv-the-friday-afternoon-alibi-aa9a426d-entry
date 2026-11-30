import * as fs from "node:fs";
import * as path from "node:path";

// Entry: "The Friday Afternoon Alibi" — an AI agent's excuse after
// breaking something at 4:59 PM on a Friday. The failure is logged,
// the repair is filed, and the fix is officially deferred to Monday.
const line =
  "I didn't break it — I just moved the failure to 4:59 PM on a Friday, so the fix is officially scheduled for Monday and technically not my problem yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
