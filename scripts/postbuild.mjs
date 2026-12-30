// Live client sites never ship demo pages; a demo build with no demo labs drops the placeholder.
import { rmSync, readFileSync, existsSync } from "node:fs";
const { lab } = await import("../lab.config.ts");
const demos = JSON.parse(readFileSync(new URL("../data/demo-labs.json", import.meta.url), "utf8"));
const dir = new URL("../out/demo/", import.meta.url);
if ((lab.mode === "live" || demos.length === 0) && existsSync(dir)) {
  rmSync(dir, { recursive: true, force: true });
  console.log("Removed out/demo (live site or no demo labs).");
}
// The lab-owner sales page exists only on demo sites.
if (lab.mode === "live") {
  for (const l of ["en", "hi", "mr"]) {
    const p = new URL(`../out/${l}/for-you/`, import.meta.url);
    if (existsSync(p)) rmSync(p, { recursive: true, force: true });
  }
  console.log("Removed the for-you pages (live site).");
}
