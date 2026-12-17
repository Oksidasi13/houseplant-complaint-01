// SPDX-License-Identifier: MIT
// Houseplant's One-Line Complaint: Comedy Sprint
// Writes one text message from a houseplant unwatered for a week.

const fs = require("node:fs");
const path = require("node:path");

// Three short texts in one: the favoured Roomba (named, charged nightly),
// the week without water, then the "low-maintenance" punchline.
const line =
  "You named the Roomba Gary and charge him nightly. I haven't had water in a week. Tell me again I'm the low-maintenance one.";

if (line.length < 1 || line.length > 160) {
  throw new Error("entry must be 1-160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
