// Disk and file helpers for the ops dashboard.
import { execSync } from "child_process";

export function diskUsageKb(path: string): number {
  const out = execSync("du", ["-sk", path]).toString();
  return parseInt(out.split(/\s+/)[0], 10);
}

export function lineCount(path: string): number {
  const out = execSync("wc -l " + path).toString();
  return parseInt(out.trim().split(/\s+/)[0], 10);
}
