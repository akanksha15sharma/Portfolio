// Generate the downloadable résumé from the same verified facts as the website.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { chromium } from "playwright-core";

const outputPath = process.argv[2] || "/tmp/portfolio-generated-resume.pdf";
const source = await readFile("src/data/portfolio.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { portfolio, projects } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const escape = (value) => String(value).replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
);
const link = (url, label) => `<a href="${escape(url)}">${escape(label)}</a>`;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Akanksha Sharma — Résumé</title><style>
@page { size: A4; margin: 13mm 15mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #182230; font: 10pt/1.38 Arial, sans-serif; }
h1 { margin: 0 0 3pt; font-size: 23pt; letter-spacing: -.5pt; }
header { text-align: center; }
header p { margin: 3pt 0; }
a { color: #194c74; text-decoration: none; }
h2 { margin: 13pt 0 5pt; padding-bottom: 3pt; border-bottom: 1px solid #abb8c5;
font-size: 10pt; letter-spacing: 1pt; text-transform: uppercase; }
h3 { margin: 0; font-size: 10.5pt; }
p { margin: 3pt 0; }
.row { display: flex; justify-content: space-between; gap: 12pt; }
.stack { color: #415264; font-size: 9pt; }
.project { margin: 9pt 0 0; break-inside: avoid; }
ul { margin: 4pt 0 0; padding-left: 13pt; }
li { margin: 2pt 0; }
</style></head><body>
<header><h1>${escape(portfolio.name)}</h1><p>${escape(portfolio.role)}</p>
<p>${link(`mailto:${portfolio.email}`, portfolio.email)} · ${link("tel:+918604639735", "+91 8604639735")} · ${escape(portfolio.location)}</p>
<p>${link(portfolio.github, "GitHub: akanksha15sharma")} · ${link(portfolio.linkedin, "LinkedIn")} · ${link(portfolio.leetcode, "LeetCode: Akanksha1508")}</p></header>
<h2>Profile</h2><p>Computer Science undergraduate building responsive frontend applications with React, TypeScript, Next.js, and Tailwind CSS. Project experience includes visual workflow editing, client-side execution, Kanban interaction, and persistent browser-local state.</p>
<h2>Education</h2><div class="row"><h3>${escape(portfolio.college)}</h3><span>${escape(portfolio.educationDates)}</span></div>
<p>${escape(portfolio.education)}</p>
<h2>Technical skills</h2>
<p><strong>Languages:</strong> JavaScript, TypeScript, C++, HTML, CSS</p>
<p><strong>Frontend:</strong> React, Next.js, Tailwind CSS, Zustand, React Flow, React Router, dnd-kit, Recharts</p>
<p><strong>Tools & foundations:</strong> Git, GitHub, Vite, Vercel, IndexedDB, localStorage, Data Structures & Algorithms, OOP, DBMS</p>
<h2>Selected projects</h2>
${projects.map((project) => `<section class="project"><div class="row"><h3>${escape(project.title)}${project.featured ? " · Completed" : ""}</h3><span>${link(project.github, "GitHub")}${project.demo ? ` · ${link(project.demo, "Live")}` : ""}</span></div>
<p class="stack">${project.tags.map(escape).join(" · ")}</p>
<ul>${project.features.slice(0, project.featured ? 3 : 2).map((feature) => `<li>${escape(feature)}</li>`).join("")}</ul></section>`).join("")}
</body></html>`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => route.abort());
  await page.setContent(html);
  await page.emulateMedia({ media: "print" });
  // A4 printable height after the declared page margins.
  assert.ok(await page.locator("body").evaluate((body) => body.scrollHeight) < 1024,
    "Résumé must fit on one A4 page");
  await page.pdf({ path: outputPath, preferCSSPageSize: true, printBackground: true, tagged: true });
  console.log(`Generated draft at ${outputPath}; the supplied public/resume.pdf is unchanged.`);
} finally {
  await browser.close();
}
