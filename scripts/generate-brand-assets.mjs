// Static, local-only renders. No runtime image generation or remote fonts.
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const font = (await readFile("public/fonts/geist-latin.woff2")).toString("base64");
const portrait = (await readFile("public/images/akanksha-profile.webp")).toString("base64");
const icon = (await readFile("src/app/icon.svg")).toString("base64");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.route(/^https?:/, (route) => route.abort());
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
  @font-face{font-family:Geist;src:url(data:font/woff2;base64,${font})}
  *{box-sizing:border-box}body{margin:0;background:#0b0e0c;color:#f0f2ea;font-family:Geist,Arial,sans-serif}
  main{width:1200px;height:630px;padding:52px 60px;position:relative;overflow:hidden}
  .orbit{position:absolute;width:660px;height:660px;border:1px solid #33432a;border-radius:50%;right:-160px;top:-125px}
  .orbit:after{content:"";position:absolute;inset:60px;border:1px solid #33432a;border-radius:50%}
  header{display:flex;align-items:center;gap:15px;font-size:16px;letter-spacing:3px;color:#c0ef82}
  header img{width:43px;height:43px}h1{font-size:72px;line-height:1.06;letter-spacing:-3px;margin:35px 0 15px;max-width:750px;font-weight:600}
  h1 span{display:block;color:#c0ef82}p{font-size:23px;line-height:1.5;color:#aab6a9;margin:0;max-width:690px}
  .portrait{position:absolute;right:76px;top:142px;width:202px;height:240px;object-fit:cover;border-radius:24px;border:1px solid #6c8058;transform:rotate(-3deg);box-shadow:0 24px 65px #0006}
  footer{position:absolute;left:60px;right:60px;bottom:46px;border-top:1px solid #33432a;padding-top:23px;display:flex;justify-content:space-between;align-items:center}
  .work{display:flex;gap:12px;align-items:center;font-size:16px}.work b{color:#c0ef82;font-weight:500}.work span{color:#aab6a9}.stack{font-size:14px;color:#c0ef82}
  </style><main><div class="orbit"></div><header><img alt="" src="data:image/svg+xml;base64,${icon}">SELECTED WORK / DEVELOPER PORTFOLIO</header>
  <h1>Akanksha Sharma<span>Frontend Developer.</span></h1><p>Thoughtful interfaces. Considered engineering.<br>React, Next.js & TypeScript applications.</p>
  <img class="portrait" alt="Akanksha Sharma" src="data:image/webp;base64,${portrait}">
  <footer><div class="work"><b>FlowCraft</b><span>· TaskFlow · Occasio · Job Portal</span></div><div class="stack">DESIGN → CODE → EXPERIENCE</div></footer></main></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/images/akanksha-social-preview.png" });

  const frames = [];
  for (const size of [16, 32, 48, 180]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>body{margin:0}img{display:block;width:100vw;height:100vh}</style><img alt="" src="data:image/svg+xml;base64,${icon}">`);
    const png = await page.screenshot({ omitBackground: true });
    if (size === 180) await writeFile("src/app/apple-icon.png", png);
    else frames.push({ size, png });
  }
  // ICO directory with PNG-compressed entries at standard browser sizes.
  const header = Buffer.alloc(6 + frames.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach(({ size, png }, index) => {
    const position = 6 + index * 16;
    header[position] = size;
    header[position + 1] = size;
    header.writeUInt16LE(1, position + 4);
    header.writeUInt16LE(32, position + 6);
    header.writeUInt32LE(png.length, position + 8);
    header.writeUInt32LE(offset, position + 12);
    offset += png.length;
  });
  await writeFile("src/app/favicon.ico", Buffer.concat([header, ...frames.map(({ png }) => png)]));
  console.log("Generated 1200×630 social preview, multi-size favicon, and 180×180 Apple icon.");
} finally {
  await browser.close();
}
