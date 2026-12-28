// Runs before every build: fails loudly if tests.json, packages.json or demo-labs.json is wrong.
import { readFileSync } from "node:fs";
const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const { validateAll } = await import("../lib/schema.ts");
try {
  const r = validateAll(read("tests.json"), read("packages.json"), read("demo-labs.json"));
  console.log(`Data OK: ${r.tests.length} tests, ${r.packages.length} packages, ${r.demoLabs.length} demo labs`);
} catch (e) {
  console.error("Data check failed:\n", e.message);
  process.exit(1);
}
