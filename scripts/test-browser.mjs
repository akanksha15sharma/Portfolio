// Integration QA against the actual static production output, using installed Chrome.
// Optional: PORTFOLIO_AXE_PATH=/path/to/axe.min.js adds WCAG automated checks.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const artifacts = await mkdtemp("/tmp/portfolio-qa-");
const port = 4178;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: String(port) },
  stdio: ["ignore", "pipe", "pipe"],
});
const chrome = spawn(
  process.env.CHROME_BIN || "/usr/bin/google-chrome",
  [
    "--headless",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--remote-debugging-pipe",
    `--user-data-dir=${artifacts}/profile`,
    "--no-first-run",
    "--disable-background-networking",
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
);
let seq = 0,
  buffer = "";
const pending = new Map(),
  errors = [],
  results = [];
const deadline = setTimeout(() => {
  chrome.kill("SIGKILL");
  server.kill("SIGTERM");
  process.exitCode = 1;
}, 180000);
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(Error(`Chrome timed out: ${method}`));
    }, 20000);
    pending.set(id, { resolve, reject, timer });
    chrome.stdio[3].write(
      JSON.stringify({
        id,
        method,
        params,
        ...(sessionId ? { sessionId } : {}),
      }) + "\0",
    );
  });
}
chrome.stdio[4].on("data", (chunk) => {
  buffer += chunk;
  let end;
  while ((end = buffer.indexOf("\0")) >= 0) {
    const raw = buffer.slice(0, end);
    buffer = buffer.slice(end + 1);
    if (!raw) continue;
    const message = JSON.parse(raw),
      waiter = pending.get(message.id);
    if (waiter) {
      clearTimeout(waiter.timer);
      pending.delete(message.id);
      if (message.error) waiter.reject(Error(message.error.message));
      else waiter.resolve(message.result);
    }
    if (message.method === "Runtime.exceptionThrown")
      errors.push(message.params.exceptionDetails.text);
    if (
      message.method === "Log.entryAdded" &&
      message.params.entry.level === "error"
    )
      errors.push(message.params.entry.text);
  }
});
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(origin)).ok) break;
    } catch {
      /* Wait for the owned server. */
    }
    if (i === 79) throw Error("Static preview did not start");
    await pause(100);
  }
  for (const [path, status, type] of [
    ["/", 200, "text/html"],
    ["/resume.pdf", 200, "application/pdf"],
    ["/missing-page", 404, "text/html"],
    ["/images/marketpulse.webp", 200, "image/webp"],
    ["/fonts/geist-latin.woff2", 200, "font/woff2"],
    ["/robots.txt", 200, "text/plain"],
    ["/sitemap.xml", 200, "application/xml"],
  ]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, status, path);
    assert.ok(response.headers.get("content-type").includes(type), path);
  }
  const { targetId } = await send("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  const s = (method, params) => send(method, params, sessionId);
  await s("Page.enable");
  await s("Runtime.enable");
  await s("Log.enable");
  await s("Network.enable");
  await s("Network.setBlockedURLs", { urls: ["https://*"] });
  const evaluate = async (expression) => {
    const value = await s("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (value.exceptionDetails)
      throw Error(JSON.stringify(value.exceptionDetails));
    return value.result.value;
  };
  const until = async (expression) => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return;
      await pause(50);
    }
    throw Error(`Condition not met: ${expression}`);
  };
  const click = async (selector) => {
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',behavior:'instant'})`,
    );
    await pause(80);
    const point = await evaluate(
      `(() => { const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`,
    );
    await s("Input.dispatchMouseEvent", {
      type: "mousePressed",
      button: "left",
      clickCount: 1,
      ...point,
    });
    await s("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      button: "left",
      clickCount: 1,
      ...point,
    });
  };
  const screenshot = async (name) => {
    const shot = await s("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    await writeFile(
      join(artifacts, name + ".png"),
      Buffer.from(shot.data, "base64"),
    );
  };
  await s("Page.addScriptToEvaluateOnNewDocument", {
    source: `window.__vitals={cls:0,lcp:0};new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.__vitals.cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__vitals.lcp=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});`,
  });
  let axeSource;
  if (process.env.PORTFOLIO_AXE_PATH)
    axeSource = await readFile(process.env.PORTFOLIO_AXE_PATH, "utf8");
  for (const width of [320, 375, 390, 768, 1024, 1440]) {
    await s("Emulation.setDeviceMetricsOverride", {
      width,
      height: 960,
      deviceScaleFactor: 1,
      mobile: width < 761,
    });
    await s("Page.navigate", { url: origin });
    await until(
      `document.readyState==='complete' && document.documentElement.classList.contains('motion-ready')`,
    );
    await evaluate("document.fonts.ready");
    await pause(1000);
    assert.equal(await evaluate('document.querySelectorAll("h1").length'), 1);
    assert.equal(
      await evaluate('document.querySelectorAll(".project-card").length'),
      4,
    );
    assert.equal(
      await evaluate("document.documentElement.scrollWidth<=innerWidth"),
      true,
      `${width}px initial overflow`,
    );
    assert.equal(
      await evaluate(
        "[...document.links].filter(a=>a.hash&&a.origin===location.origin).every(a=>document.getElementById(a.hash.slice(1)))",
      ),
      true,
      "Anchor destinations",
    );
    await screenshot(`hero-${width}`);
    if (width === 1440 || width === 390) {
      results.push({ width, vitals: await evaluate("window.__vitals") });
      if (axeSource) {
        await s("Emulation.setEmulatedMedia", {
          features: [{ name: "prefers-reduced-motion", value: "reduce" }],
        });
        await until('document.querySelector(".motion-toggle")?.disabled');
        await evaluate(axeSource);
        const audit = await evaluate(
          `axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']}}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})))`,
        );
        await writeFile(
          join(artifacts, `axe-${width}.json`),
          JSON.stringify(audit, null, 2),
        );
        await s("Emulation.setEmulatedMedia", {
          features: [
            { name: "prefers-reduced-motion", value: "no-preference" },
          ],
        });
        assert.deepEqual(
          audit,
          [],
          `${width}px accessibility violations: ${JSON.stringify(audit)}`,
        );
      }
    }
    if (width < 761) {
      await click(".menu-toggle");
      assert.equal(
        await evaluate(
          'document.querySelector(".menu-toggle").getAttribute("aria-expanded")',
        ),
        "true",
      );
      await s("Input.dispatchKeyEvent", {
        type: "keyDown",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
      assert.equal(
        await evaluate(
          'document.querySelector(".menu-toggle").getAttribute("aria-expanded")',
        ),
        "false",
      );
      assert.equal(
        await evaluate(
          'document.activeElement===document.querySelector(".menu-toggle")',
        ),
        true,
        "Escape returns focus",
      );
      await click(".menu-toggle");
      await click('.nav-links a[href="#work"]');
      assert.equal(
        await evaluate(
          'document.querySelector(".menu-toggle").getAttribute("aria-expanded")',
        ),
        "false",
      );
    }
    for (const id of ["work", "skills", "about", "contact"]) {
      await evaluate(
        `document.getElementById('${id}').scrollIntoView({block:'start',behavior:'instant'})`,
      );
      await pause(1000);
      assert.equal(
        await evaluate("document.documentElement.scrollWidth<=innerWidth"),
        true,
        `${width}px ${id} overflow`,
      );
      if (width === 1440 || width === 390) await screenshot(`${id}-${width}`);
    }
    await click(".project-details summary");
    assert.equal(
      await evaluate('document.querySelector(".project-details").open'),
      true,
      "Project implementation disclosure",
    );
    assert.equal(
      await evaluate("document.documentElement.scrollWidth<=innerWidth"),
      true,
      "Open disclosure overflow",
    );
    await click(".project-details summary");
    results.push({ width, responsive: "passed" });
    console.log(
      `PASS ${width}px: layout, anchors, disclosure${width < 761 ? ", mobile navigation and Escape" : ""}`,
    );
  }
  await click(".motion-toggle");
  assert.equal(
    await evaluate("document.documentElement.dataset.motion"),
    "paused",
  );
  await s("Page.reload");
  await until('document.documentElement?.dataset.motion==="paused"');
  assert.equal(
    await evaluate('localStorage.getItem("portfolio-motion")'),
    "paused",
  );
  await s("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await until('document.querySelector(".motion-toggle")?.disabled');
  assert.equal(
    await evaluate(
      'getComputedStyle(document.querySelector(".ambient-orb")).animationName',
    ),
    "none",
  );
  assert.equal(
    await evaluate(
      '[...document.querySelectorAll("[data-reveal]")].every(e=>getComputedStyle(e).opacity==="1")',
    ),
    true,
  );
  await s("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
  });
  await send("Browser.grantPermissions", {
    origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  await click(".copy-email");
  await until(
    'document.querySelector(".copy-status").textContent==="Email copied"',
  );
  assert.equal(
    await evaluate("navigator.clipboard.readText()"),
    "akankshasharma15082005@gmail.com",
  );
  await s("Emulation.setDeviceMetricsOverride", {
    width: 720,
    height: 480,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await s("Page.reload");
  await until('document.readyState==="complete"');
  assert.equal(
    await evaluate("document.documentElement.scrollWidth<=innerWidth"),
    true,
    "200% equivalent reflow",
  );
  await s("Emulation.setScriptExecutionDisabled", { value: true });
  await s("Page.reload");
  await pause(1500);
  assert.equal(
    await evaluate('document.querySelectorAll(".project-card").length'),
    4,
    "Server-rendered projects without JS",
  );
  assert.equal(
    await evaluate(
      'getComputedStyle(document.querySelector(".project-card")).opacity',
    ),
    "1",
  );
  await s("Emulation.setScriptExecutionDisabled", { value: false });
  assert.deepEqual(errors, [], "Browser errors");
  await writeFile(
    join(artifacts, "results.json"),
    JSON.stringify(results, null, 2),
  );
  console.log(
    "PASS motion preference/reload, reduced motion, clipboard, no-JS content, reflow, HTTP assets and 404",
  );
  console.log(`Artifacts: ${artifacts}`);
} finally {
  clearTimeout(deadline);
  chrome.kill("SIGTERM");
  server.kill("SIGTERM");
  for (const waiter of pending.values()) {
    clearTimeout(waiter.timer);
    waiter.reject(Error("Browser closed"));
  }
}
