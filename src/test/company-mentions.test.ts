import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const collectSourceFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return collectSourceFiles(path);
    return /\.(tsx?|jsx?)$/.test(entry.name) && !entry.name.endsWith("company-mentions.test.ts") ? [path] : [];
  });

describe("portfolio company-name placement", () => {
  it("keeps the only two Micron mentions in the Hero status and Journey subtitle", () => {
    const root = process.cwd();
    const hero = readFileSync(resolve(root, "src/components/HeroSection.tsx"), "utf8");
    const journey = readFileSync(resolve(root, "src/components/JourneySection.tsx"), "utf8");
    const html = readFileSync(resolve(root, "index.html"), "utf8");
    const pageCopy = [
      ...collectSourceFiles(resolve(root, "src")),
      resolve(root, "index.html"),
    ].map((file) => readFileSync(file, "utf8")).join("\n");
    const mentionCount = pageCopy.match(/\bMicron\b/g)?.length ?? 0;

    expect(hero).toContain("Software Developer @ Micron · Hyderabad");
    expect(journey).toContain("Software Developer (Contract) at Micron, via Dexian · July 2026 to present");
    expect(html).not.toMatch(/Micron/i);
    expect(mentionCount).toBe(2);
  });
});