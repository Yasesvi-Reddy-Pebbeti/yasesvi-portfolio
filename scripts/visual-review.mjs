import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("artifacts", { recursive: true });
const browser = await chromium.launch();
const views = [
  ["mobile-light", 390, 844, "light"],
  ["mobile-dark", 390, 844, "dark"],
  ["small-mobile", 320, 568, "light"],
  ["tablet-portrait", 768, 1024, "light"],
  ["tablet-landscape", 1024, 768, "dark"],
  ["laptop", 1366, 768, "light"],
  ["desktop", 1440, 900, "light"],
  ["ultrawide", 2560, 1440, "dark"],
];
for (const [name, width, height, theme] of views) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.addInitScript(
    (mode) => localStorage.setItem("portfolio-theme", mode),
    theme,
  );
  await page.goto("http://127.0.0.1:3000");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: "artifacts/" + name + ".png", fullPage: true });
  await page.close();
}
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const [name, path] of [
  ["archive", "/projects"],
  ["about", "/about"],
  ["research", "/research"],
  ["resume", "/resume"],
  ["tenant", "/projects/multi-tenant-saas-frontend"],
  ["nutrition", "/projects/nutrition-deficiency-detection"],
  ["sorting", "/projects/parallel-sorting"],
  ["plant", "/projects/plant-disease-identification"],
  ["404", "/missing"],
]) {
  await page.goto("http://127.0.0.1:3000" + path);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: "artifacts/" + name + ".png", fullPage: true });
}
await page.goto("http://127.0.0.1:3000/resume");
const pdf = await page.pdf({
  path: "artifacts/resume-review.pdf",
  format: "Letter",
  preferCSSPageSize: true,
  printBackground: true,
});
writeFileSync(
  "artifacts/print-review.json",
  JSON.stringify(
    {
      bytes: pdf.length,
      note: "Review PDF pagination before claiming a single printed page.",
    },
    null,
    2,
  ),
);
await browser.close();
console.log(
  "Saved visual review screenshots and private print artifact in ignored artifacts/.",
);
