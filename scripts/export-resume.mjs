import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { URL } from "node:url";

// Export for private review first. Publish only the reviewed artifact.
const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3000");
if (
  !["127.0.0.1", "localhost"].includes(origin.hostname) ||
  origin.username ||
  origin.password
) {
  throw new Error("Resume export requires a local portfolio server.");
}
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const response = await page.goto(new URL("/resume", origin).href);
  if (!response?.ok()) throw new Error("Resume route could not be loaded.");
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  const text = await page.locator(".resume-document").innerText();
  const prohibited = [
    /mailto:|tel:/i,
    /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
    /\b(?:date of birth|student id|passport|visa status|residential address)\b/i,
    /(?:\+1\s*)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/,
  ];
  if (prohibited.some((pattern) => pattern.test(text))) {
    throw new Error("Resume content requires private review; no PDF exported.");
  }
  const pdf = await page.pdf({
    format: "Letter",
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
    tagged: true,
  });
  const metadata = pdf.toString("latin1");
  if (/\/Author\s*\(|[A-Z]:\\Users\\/i.test(metadata)) {
    throw new Error("PDF metadata requires review; no PDF exported.");
  }
  mkdirSync("artifacts", { recursive: true });
  writeFileSync("artifacts/resume-review.pdf", pdf);
  const sha256 = createHash("sha256").update(pdf).digest("hex");
  console.log(
    JSON.stringify(
      {
        output: "artifacts/resume-review.pdf",
        bytes: pdf.length,
        pages: (metadata.match(/\/Type \/Page\b/g) ?? []).length,
        sha256,
        note: "Inspect page images, selectable text, links, and metadata before replacing the public PDF and its reviewed hash.",
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
