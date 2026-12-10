// Integration QA against the actual static export and an installed Chrome.
// Optional PORTFOLIO_AXE_PATH enables WCAG audits without runtime network access.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";

const artifacts = await mkdtemp("/tmp/portfolio-qa-");
const origin = "http://127.0.0.1:4178";
const errors = [],
  results = [];
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: "4178" },
  stdio: ["ignore", "pipe", "pipe"],
});
let browser,
  serverLog = "";
for (const stream of [server.stdout, server.stderr])
  stream.on("data", (chunk) => {
    serverLog = (serverLog + chunk).slice(-4000);
  });
const deadline = setTimeout(() => {
  server.kill("SIGTERM");
  process.exitCode = 1;
  void browser?.close();
}, 240000);
const axeSource = process.env.PORTFOLIO_AXE_PATH
  ? await readFile(process.env.PORTFOLIO_AXE_PATH, "utf8")
  : null;
const theme = (page, value) =>
  page.waitForFunction(
    (value) => document.documentElement.dataset.theme === value,
    value,
  );
const ready = async (page) => {
  await page.locator("html.motion-ready").waitFor();
  await page.evaluate(() => document.fonts.ready);
};
const overflow = async (page, label) =>
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    label,
  );
const shot = (page, label) =>
  page.screenshot({
    path: join(artifacts, `${label}.png`),
    animations: "disabled",
  });
const setTheme = async (page, value) => {
  if ((await page.locator("html").getAttribute("data-theme")) !== value)
    await page.locator(".theme-toggle").click();
  await theme(page, value);
};
const audit = async (page, label, selector) => {
  if (!axeSource) return;
  // Measure settled colors and dialog opacity, rather than a transition frame.
  await page.waitForTimeout(400);
  if (!(await page.evaluate(() => Boolean(window.axe))))
    await page.addScriptTag({ content: axeSource });
  const violations = await page.evaluate(async (selector) => {
    const report = await window.axe.run(
      selector ? document.querySelector(selector) : document,
      {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"],
        },
      },
    );
    return report.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => n.target),
    }));
  }, selector);
  await writeFile(
    join(artifacts, `axe-${label}.json`),
    JSON.stringify(violations, null, 2),
  );
  assert.deepEqual(violations, [], `${label} accessibility`);
};
async function context(options) {
  const context = await browser.newContext({
    colorScheme: "dark",
    reducedMotion: "no-preference",
    deviceScaleFactor: 1,
    ...options,
  });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort(),
  );
  await context.addInitScript(() => {
    requestAnimationFrame(() => {
      window.__firstTheme = document.documentElement.dataset.theme;
    });
    window.__vitals = { cls: 0, lcp: 0 };
    new PerformanceObserver((list) =>
      list.getEntries().forEach((entry) => {
        if (!entry.hadRecentInput) window.__vitals.cls += entry.value;
      }),
    ).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) =>
      list.getEntries().forEach((entry) => {
        window.__vitals.lcp = entry.startTime;
      }),
    ).observe({ type: "largest-contentful-paint", buffered: true });
  });
  return context;
}
function pageErrors(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
}
try {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw Error(`Preview exited: ${serverLog}`);
    try {
      if ((await fetch(origin)).ok) break;
    } catch {
      /* Wait for the owned preview. */
    }
    if (attempt === 59) throw Error(`Preview not ready: ${serverLog}`);
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  for (const [path, status, mime] of [
    ["/", 200, "text/html"],
    ["/resume.pdf", 200, "application/pdf"],
    ["/missing-page", 404, "text/html"],
    ["/images/flowcraft-dashboard.webp", 200, "image/webp"],
    ["/images/akanksha-profile.webp", 200, "image/webp"],
    ["/fonts/geist-latin.woff2", 200, "font/woff2"],
    ["/robots.txt", 200, "text/plain"],
    ["/sitemap.xml", 200, "application/xml"],
  ]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, status, path);
    assert.ok(
      response.headers.get("content-type").includes(mime),
      `${path} MIME`,
    );
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  for (const width of [1440, 1024, 768, 390, 375, 320]) {
    const mobile = width < 761;
    const ctx = await context({
      viewport: { width, height: 960 },
      isMobile: mobile,
      hasTouch: mobile,
    });
    const page = await ctx.newPage();
    pageErrors(page);
    await page.goto(origin);
    await ready(page);
    await theme(page, "dark");
    assert.equal(await page.locator("h1").count(), 1);
    const portrait = page.locator(".portrait-frame img");
    await portrait.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const image = document.querySelector(".portrait-frame img");
      return image?.complete && image.naturalWidth === 320;
    });
    assert.equal(await portrait.getAttribute("alt"), "Akanksha Sharma");
    assert.equal(await portrait.getAttribute("src"), "/images/akanksha-profile.webp");
    assert.deepEqual(await page.locator(".portrait-frame").evaluate((frame) =>
      [frame.offsetWidth, frame.offsetHeight]), [62, 72]);
    if (width === 1440) {
      const expectedLinks = [
        ["flowcraft", "https://github.com/akanksha15sharma/FlowCraft", "https://flow-craft-two.vercel.app/"],
        ["taskflow", "https://github.com/akanksha15sharma/TaskFlow", "https://taskflow-iota-two-78.vercel.app/"],
        ["occasio", "https://github.com/akanksha15sharma/AI-Events-Organiser", "https://ai-events-organiser-six.vercel.app/"],
        ["job-portal", "https://github.com/akanksha15sharma/Job-Portal", "https://job-portal-eta-pied-67.vercel.app/"],
      ];
      for (const [id, github, demo] of expectedLinks) {
        const links = await page.locator(`#project-${id} .project-links a`).evaluateAll(
          (anchors) => anchors.map((anchor) => anchor.href),
        );
        assert.deepEqual(links, demo ? [demo, github] : [github]);
      }
      assert.equal(await page.locator('.project-links .unavailable-link').count(), 0);
      assert.deepEqual(await page.locator('.project-links a:first-child').evaluateAll(
        (anchors) => anchors.map((anchor) => anchor.childNodes[1].textContent.trim()),
      ), ["Live", "Live", "Live", "Live"]);
      assert.deepEqual(await page.locator('a[href^="mailto:"]').evaluateAll(
        (anchors) => [...new Set(anchors.map((anchor) => anchor.getAttribute("href")))],
      ), ["mailto:akankshasharma15082005@gmail.com"]);
      for (const href of ["https://github.com/akanksha15sharma", "https://www.linkedin.com/in/akanksha-sharma-40a185303/", "https://leetcode.com/u/Akanksha1508/"]) {
        assert.ok(await page.locator(`a[href="${href}"]`).count(), href);
      }
      const downloadEvent = page.waitForEvent("download");
      await page.locator("a[download]").click();
      const download = await downloadEvent;
      assert.equal(download.suggestedFilename(), "Akanksha-Sharma-Resume.pdf");
      assert.equal(await download.failure(), null);
      assert.deepEqual(await readFile(await download.path()), await readFile("public/resume.pdf"));
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    }
    assert.deepEqual(await page.locator(".project-card h3").allTextContents(), [
      "FlowCraft",
      "TaskFlow",
      "Occasio",
      "Job Portal",
    ]);
    assert.equal(await page.locator(".project-card-featured").count(), 1);
    assert.equal(
      await page.locator(".project-card-featured").getAttribute("id"),
      "project-flowcraft",
    );
    assert.equal(
      await page.locator("#project-flowcraft .project-status").innerText(),
      "Completed",
    );
    assert.equal(
      await page
        .locator("#project-flowcraft .project-links a")
        .first()
        .getAttribute("href"),
      "https://flow-craft-two.vercel.app/",
    );
    assert.equal(
      await page
        .locator("#project-flowcraft .project-links a")
        .nth(1)
        .getAttribute("href"),
      "https://github.com/akanksha15sharma/FlowCraft",
    );
    assert.equal(
      /MarketPulse|AI Agent Platform|Food Delivery Website|In Progress/.test(
        await page.locator("body").innerText(),
      ),
      false,
    );
    assert.ok(
      await page.evaluate(() =>
        [...document.links]
          .filter((a) => a.hash && a.origin === location.origin)
          .every((a) => document.getElementById(a.hash.slice(1))),
      ),
    );
    await overflow(page, `${width}px dark reflow`);
    await shot(page, `hero-${width}-dark`);
    await page.locator(".studio-tabs button").nth(1).click();
    await page.locator(".studio-blueprint").waitFor();
    assert.ok(
      await page
        .locator(".studio-viewport")
        .evaluate((e) => e.scrollHeight <= e.clientHeight + 1),
      `${width}px blueprint fits`,
    );
    await page.locator(".studio-tabs button").first().click();
    if (width === 1440) {
      assert.ok(
        await page.evaluate(
          () => matchMedia("(hover:hover) and (pointer:fine)").matches,
        ),
      );
      const box = await page.locator(".hero-studio").boundingBox();
      await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.3);
      await page.waitForTimeout(150);
      const x = await page
        .locator(".hero-studio")
        .evaluate((e) => parseFloat(e.style.getPropertyValue("--pointer-x")));
      assert.ok(Math.abs(x) > 0 && Math.abs(x) <= 5, "Bounded pointer depth");
      await page.evaluate(() => scrollTo({ top: 200, behavior: "instant" }));
      await page.waitForTimeout(100);
      const y = await page
        .locator(".hero-studio")
        .evaluate((e) => parseFloat(e.style.getPropertyValue("--parallax-y")));
      assert.ok(y > 0 && y <= 22, "Bounded scroll depth");
    }
    await setTheme(page, "light");
    assert.equal(
      await page.evaluate(() => localStorage.getItem("portfolio-theme")),
      "light",
    );
    await page.reload();
    await ready(page);
    await theme(page, "light");
    await page.waitForFunction(() => Boolean(window.__firstTheme));
    assert.equal(
      await page.evaluate(() => window.__firstTheme),
      "light",
      "Saved theme before first frame",
    );
    await overflow(page, `${width}px light reflow`);
    await shot(page, `hero-${width}-light`);
    if (width === 1440 || width === 390) {
      for (const appearance of ["light", "dark"]) {
        await setTheme(page, appearance);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.waitForFunction(
          () => document.querySelector(".motion-toggle").disabled,
        );
        await audit(page, `${width}-${appearance}`);
        await page.locator(".studio-tabs button").nth(1).click();
        await audit(page, `blueprint-${width}-${appearance}`, ".hero-studio");
        await shot(page, `blueprint-${width}-${appearance}`);
        await page.locator(".studio-tabs button").first().click();
        if (appearance === "light")
          for (const id of ["work", "skills", "about", "contact"]) {
            await page.evaluate(
              (id) =>
                document
                  .getElementById(id)
                  .scrollIntoView({ block: "start", behavior: "instant" }),
              id,
            );
            await shot(page, `${id}-${width}-light`);
          }
      }
      await page.emulateMedia({ reducedMotion: "no-preference" });
    } else await setTheme(page, "dark");
    if (mobile) {
      await page.locator(".menu-toggle").click();
      assert.equal(
        await page.locator(".menu-toggle").getAttribute("aria-expanded"),
        "true",
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await page.locator(".menu-toggle").getAttribute("aria-expanded"),
        "false",
      );
      assert.ok(
        await page
          .locator(".menu-toggle")
          .evaluate((e) => document.activeElement === e),
      );
      await page.locator(".menu-toggle").click();
      await page.locator('.nav-links a[href="#work"]').click();
      assert.equal(
        await page.locator(".menu-toggle").getAttribute("aria-expanded"),
        "false",
      );
    }
    for (const id of ["work", "skills", "about", "contact"]) {
      await page.evaluate(
        (id) =>
          document
            .getElementById(id)
            .scrollIntoView({ block: "start", behavior: "instant" }),
        id,
      );
      await overflow(page, `${width}px ${id} overflow`);
    }
    const flow = page.locator("#project-flowcraft");
    await flow
      .locator(".gallery-toolbar .screenshot-controls button")
      .last()
      .click();
    await page.waitForFunction(
      () =>
        document.querySelector("#project-flowcraft .project-preview").dataset
          .device === "mobile",
    );
    await page.waitForFunction(
      () =>
        document.querySelector("#project-flowcraft .project-image img")
          .naturalWidth === 390,
    );
    await overflow(page, "Actual mobile capture contained");
    if (width === 390 || width === 1440) await shot(page, `device-${width}`);
    await flow
      .locator(".gallery-toolbar .screenshot-controls button")
      .nth(1)
      .click();
    await page.waitForFunction(
      () =>
        document
          .querySelector("#project-flowcraft .project-image img")
          .getAttribute("src") === "/images/flowcraft-editor.webp",
    );
    for (const appearance of width === 390 || width === 1440
      ? ["dark", "light"]
      : ["dark"]) {
      await setTheme(page, appearance);
      await flow.locator(".expand-preview").click();
      const dialog = flow.locator("dialog");
      await dialog.waitFor({ state: "visible" });
      assert.ok(
        await page.evaluate(
          () => document.activeElement.closest("dialog") !== null,
        ),
      );
      await page.waitForFunction(
        () => document.body.style.overflow === "hidden",
      );
      await overflow(page, "Expanded preview stays contained");
      await audit(page, `modal-${width}-${appearance}`, "dialog[open]");
      if (width === 390 || width === 1440)
        await shot(page, `preview-${width}-${appearance}`);
      await dialog.locator(".zoom-preview").click();
      assert.equal(
        await dialog
          .locator(".preview-dialog-scroll img")
          .evaluate((e) => e.getBoundingClientRect().width),
        1440,
      );
      await overflow(page, "Original-size image stays in modal scroller");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await page.waitForFunction(
        () => document.body.style.overflow !== "hidden",
      );
      assert.ok(
        await flow
          .locator(".expand-preview")
          .evaluate((e) => document.activeElement === e),
      );
    }
    await flow.locator(".project-details summary").click();
    assert.ok(await flow.locator("details").evaluate((e) => e.open));
    await overflow(page, "Engineering disclosure reflow");
    results.push({
      width,
      responsive: "passed",
      themes: ["dark", "light"],
      vitals: await page.evaluate(() => window.__vitals),
    });
    console.log(
      `PASS ${width}px: both themes, hero views, gallery, zoom, keyboard and responsive layout`,
    );
    await ctx.close();
  }
  const ctx = await context({
    viewport: { width: 320, height: 960 },
    hasTouch: true,
    isMobile: true,
    colorScheme: "light",
  });
  const page = await ctx.newPage();
  pageErrors(page);
  await page.goto(origin);
  await ready(page);
  await theme(page, "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await theme(page, "dark");
  await page.locator(".motion-toggle").click();
  await page.waitForFunction(
    () => document.documentElement.dataset.motion === "paused",
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem("portfolio-motion")),
    "paused",
  );
  await page.reload();
  await ready(page);
  await page.waitForFunction(
    () => document.documentElement.dataset.motion === "paused",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () => document.querySelector(".motion-toggle").disabled,
  );
  assert.equal(
    await page
      .locator(".studio-depth")
      .evaluate((e) => getComputedStyle(e).transform),
    "none",
  );
  assert.equal(
    await page
      .locator(".technology-icon")
      .first()
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  assert.ok(
    await page
      .locator("[data-reveal]")
      .evaluateAll((elements) =>
        elements.every((e) => getComputedStyle(e).opacity === "1"),
      ),
  );
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  await page.locator(".copy-email").click();
  await page
    .locator(".copy-status")
    .filter({ hasText: "Email copied" })
    .waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "akankshasharma15082005@gmail.com",
  );
  await page.setViewportSize({ width: 720, height: 480 });
  await overflow(page, "200% equivalent reflow");
  await ctx.close();
  const nojs = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  const fallback = await nojs.newPage();
  await fallback.goto(origin);
  assert.equal(await fallback.locator(".project-card").count(), 4);
  assert.equal(
    await fallback
      .locator(".project-card")
      .first()
      .evaluate((e) => getComputedStyle(e).opacity),
    "1",
  );
  assert.ok(await fallback.locator(".nav-links").isVisible());
  await nojs.close();
  assert.deepEqual(errors, [], "Browser errors");
  await writeFile(
    join(artifacts, "results.json"),
    JSON.stringify(results, null, 2),
  );
  console.log(
    "PASS saved/system themes, first-frame preference, input depth, reduced motion, persistence, clipboard, no-JS fallback, MIME types and 404",
  );
  console.log(`Artifacts: ${artifacts}`);
} catch (error) {
  await writeFile(join(artifacts, "failure.txt"), String(error.stack || error));
  throw error;
} finally {
  clearTimeout(deadline);
  await browser?.close();
  server.kill("SIGTERM");
}
