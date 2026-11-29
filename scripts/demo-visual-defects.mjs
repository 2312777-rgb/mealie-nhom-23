import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const output = "evidence/demo-visual-defects";
const headed = process.argv.includes("--headed");
const cases = [
  { id: "VR05", name: "shopping-lists", defect: "Shopping list content disappears" },
  { id: "VR06", name: "profile-dashboard", defect: "Profile background has the wrong color" },
  { id: "VR07", name: "group-food-data", defect: "Content shifts 48 pixels to the right" },
  { id: "VR08", name: "meal-plan-settings", defect: "Settings content becomes blurred" },
];
const baselinePath = item => path.resolve(`tests/__screenshots__/visual.spec.ts/${item.id}-${item.name}.png`);
const hash = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const before = Object.fromEntries(cases.map(item => [item.id, hash(baselinePath(item))]));
mkdirSync(output, { recursive: true });

const run = spawnSync(process.execPath, [
  "node_modules/@playwright/test/cli.js", "test", "--project=chromium", "--grep=VR0[5-8]", `--output=${output}/artifacts`,
  ...(headed ? ["--timeout=90000"] : []),
  ...(headed ? ["--headed"] : []),
], {
  encoding: "utf8",
  env: {
    ...process.env,
    MEALIE_DEMO_MODE: "visual-defects",
    PLAYWRIGHT_HTML_OUTPUT_DIR: `${output}/html`,
    PLAYWRIGHT_JSON_OUTPUT_FILE: `${output}/results.json`,
  },
});
writeFileSync(`${output}/run.log`, (run.stdout ?? "") + (run.stderr ?? ""));
if (run.error) throw run.error;
if (run.status !== 1) throw new Error(`Expected four screenshot failures; Playwright exited with ${run.status}. See ${output}/run.log`);

const report = JSON.parse(readFileSync(`${output}/results.json`, "utf8"));
const specs = report.suites.flatMap(suite => suite.specs ?? []);
for (const item of cases) {
  const spec = specs.find(spec => spec.title.startsWith(item.id));
  const result = spec?.tests?.[0]?.results?.[0];
  const message = result?.errors?.map(error => error.message ?? "").join("\n") ?? "";
  if (result?.status !== "failed" || !message.includes("toHaveScreenshot")) {
    throw new Error(`${item.id} did not fail at screenshot comparison. See ${output}/run.log`);
  }
  const folder = `${output}/artifacts/visual-${item.id}-${item.name}-chromium`;
  for (const suffix of ["expected", "actual", "diff"]) {
    if (!existsSync(`${folder}/${item.id}-${item.name}-${suffix}.png`)) {
      throw new Error(`Missing ${suffix} image for ${item.id}`);
    }
  }
  if (hash(baselinePath(item)) !== before[item.id]) throw new Error(`Baseline changed for ${item.id}`);
}

writeFileSync(`${output}/summary.json`, JSON.stringify({
  synthetic: true,
  baselineChanged: false,
  result: "Four expected screenshot mismatches confirmed",
  cases,
}, null, 2) + "\n");
console.log(`Confirmed four simulated visual defects. Report: ${output}/html`);
