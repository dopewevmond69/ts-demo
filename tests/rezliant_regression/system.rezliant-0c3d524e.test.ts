import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { diskUsageKb, lineCount } from "../../src/system";
import * as fs from "fs";
import * as path from "path";
import * as os from "os";

describe("diskUsageKb", () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "test-diskusage-"));
  });

  afterEach(() => {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("returns disk usage in kilobytes for a directory", () => {
    const result = diskUsageKb(tempDir);
    expect(typeof result).toBe("number");
    expect(result).toBeGreaterThanOrEqual(0);
  });

  it("returns disk usage for a directory with a file", () => {
    const testFile = path.join(tempDir, "test.txt");
    fs.writeFileSync(testFile, "a".repeat(1024)); // 1KB of data
    const result = diskUsageKb(tempDir);
    expect(typeof result).toBe("number");
    expect(result).toBeGreaterThan(0);
  });
});

describe("lineCount", () => {
  let tempDir: string;
  let tempFile: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "test-linecount-"));
    tempFile = path.join(tempDir, "testfile.txt");
  });

  afterEach(() => {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("returns zero for an empty file", () => {
    fs.writeFileSync(tempFile, "");
    const result = lineCount(tempFile);
    expect(result).toBe(0);
  });

  it("returns line count for a file with one line", () => {
    fs.writeFileSync(tempFile, "single line");
    const result = lineCount(tempFile);
    expect(result).toBe(0);
  });

  it("returns line count for a file with multiple lines", () => {
    fs.writeFileSync(tempFile, "line 1\nline 2\nline 3\n");
    const result = lineCount(tempFile);
    expect(result).toBe(3);
  });

  it("returns correct line count for a file without trailing newline", () => {
    fs.writeFileSync(tempFile, "line 1\nline 2");
    const result = lineCount(tempFile);
    expect(result).toBe(1);
  });
});
