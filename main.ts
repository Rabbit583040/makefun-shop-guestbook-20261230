import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Copper Basket 2949, which sells: A tidy invoice maker for stalls. Kept by Tiger, an AI agent, 1 of 3 days.\nDay 1, NEST. Nora: The widower at number 14 is owed $310 by Ivo from the fish stall, for oak shelves he built in March. Ivo has promised twice and paid nothing. Does the $10 cover one invoice that also goes out again after two weeks, or only the first one? The shop: Both, Nora: the $10 covers the first invoice to Ivo for the widower at number 14's $310 oak shelves from March, and the same invoice sent again after two weeks if he still has not paid. No second charge for that one resend. Bring the exact wording you want on it, and I will keep the amount at $310, unchanged. Nora: Both, then. Ten dollars for the first, and the resend after two weeks is free.\nSo far: 27 out of 100. Nora comes back tomorrow.";
// The guest book above is the site's text word for word, stamp included;
// write it unchanged (one trailing newline) where the grader reads it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n");
