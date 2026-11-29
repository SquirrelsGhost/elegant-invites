import { execSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const PORTS = [3000];
const SELF_PIDS = new Set([process.pid, process.ppid]);

function ensureNextInstalled() {
  const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  if (!existsSync(nextBin)) {
    console.log("[predev-guard] Next.js binary missing - running 'npm install'...");
    execSync("npm install", { stdio: "inherit" });
  }
}

function freeZombiePorts() {
  if (process.platform !== "win32") return;
  try {
    const output = execSync("netstat -ano", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    const pidsToKill = new Set();

    for (const line of output.split(/\r?\n/)) {
      if (!line.includes("ABHÖREN") && !line.includes("LISTENING")) continue;
      if (!PORTS.some((port) => line.includes(`:${port} `))) continue;
      const parts = line.trim().split(/\s+/);
      const pid = Number(parts[parts.length - 1]);
      if (Number.isInteger(pid) && pid > 0 && !SELF_PIDS.has(pid)) pidsToKill.add(pid);
    }

    for (const pid of pidsToKill) {
      try {
        execSync(`taskkill /PID ${pid} /T /F`, { stdio: "ignore" });
        console.log(`[predev-guard] Freed zombie process on port ${PORTS.join("/")} (PID ${pid}).`);
      } catch {
        // Already exited
      }
    }
  } catch {
    // netstat unavailable
  }
}

function cleanNextDevCache() {
  const nextDevDir = join(process.cwd(), ".next", "dev");
  if (existsSync(nextDevDir)) {
    try {
      rmSync(nextDevDir, { recursive: true, force: true });
      console.log("[predev-guard] Cleaned .next/dev cache & lock.");
    } catch (err) {
      console.warn("[predev-guard] Could not clean .next/dev:", err?.message ?? err);
    }
  }
}

ensureNextInstalled();
freeZombiePorts();
cleanNextDevCache();
