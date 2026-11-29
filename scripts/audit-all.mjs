import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const projectRoot = process.cwd();
const auditors = [
  "C:/Users/emrea/.gemini/config/skills/pycie-zero-trust-auth/scripts/audit-zero-trust.mjs",
  "C:/Users/emrea/.gemini/config/skills/pycie-seo-standard/scripts/audit-pycie-seo.mjs",
];

for (const scriptPath of auditors) {
  if (!existsSync(scriptPath)) {
    console.warn(`[audit] Skipped missing global auditor: ${scriptPath}`);
    continue;
  }
  execFileSync(process.execPath, [scriptPath, projectRoot], { stdio: "inherit" });
}

execFileSync(process.execPath, ["--test", "scripts/verify-zero-trust.mjs"], {
  cwd: projectRoot,
  stdio: "inherit",
});
