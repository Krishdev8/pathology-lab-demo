import testsJson from "@/data/tests.json";
import packagesJson from "@/data/packages.json";
import demoLabsJson from "@/data/demo-labs.json";
import { validateAll, groups, type Group, type Test } from "./schema";
import { lab } from "@/lab.config";

// Parsed at build time; a bad file stops the build with a clear message.
const data = validateAll(testsJson, packagesJson, demoLabsJson);

const offered = (g: Group) =>
  (g !== "sonography" || lab.services.sonography) &&
  (g !== "xray" || lab.services.xray) &&
  (g !== "ecg" || lab.services.ecg);

export const tests: Test[] = data.tests.filter((t) => offered(t.group));
export const packages = data.packages;
export const demoLabs = data.demoLabs;
export const activeGroups: Group[] = groups.filter((g) => tests.some((t) => t.group === g));
export const testById = new Map(tests.map((t) => [t.id, t]));
