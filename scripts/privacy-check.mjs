import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { Buffer } from "node:buffer";
const approvedResume = "resume/yasesvi-reddy-pebbeti-resume.pdf";
const reviewedResumeHash =
  "978de7e59d54c0bbc1e134ce5f47babd01d6c91d592b12fb13099d60cde0d97a";
const violations = [];
const forbidden = [
  /mailto:/i,
  /tel:/i,
  /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
  /[A-Z]:\\Users\\/i,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i,
  /\b(?:ghp_|github_pat_|sk_live_)[A-Za-z0-9_]+/,
];
function walk(root) {
  for (const name of readdirSync(root)) {
    const file = path.join(root, name);
    if (statSync(file).isDirectory()) walk(file);
    else if (/\.(?:ts|tsx|js|mjs|css|json|svg|html|txt|xml|md)$/.test(file)) {
      const text = readFileSync(file, "utf8");
      if (forbidden.some((pattern) => pattern.test(text)))
        violations.push(file);
    }
  }
}
for (const root of ["src", "public"]) walk(root);
const assets = readdirSync("public", { recursive: true })
  .filter((name) => /\.(pdf|docx?|tex|csv|xlsx?|pem|key)$/i.test(String(name)))
  .filter((name) => {
    if (String(name).replaceAll("\\", "/") !== approvedResume) return true;
    const pdf = readFileSync(path.join("public", String(name)));
    return (
      !pdf.subarray(0, 5).equals(Buffer.from("%PDF-")) ||
      createHash("sha256").update(pdf).digest("hex") !== reviewedResumeHash
    );
  });
if (violations.length || assets.length) {
  console.error("Privacy review failed. Review these filenames:", [
    ...violations,
    ...assets,
  ]);
  process.exit(1);
}
console.log(
  "Public source and assets: no configured privacy patterns or unapproved documents detected. Manual review remains required.",
);
