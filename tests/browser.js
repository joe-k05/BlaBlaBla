import { chromium } from "playwright-core";
import { preview } from "vite";
import { subjects } from "../src/config/subjects.js";
import { catalog } from "../scripts/catalog.js";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
mkdirSync(".qa", { recursive: true });
const counts = catalog();
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
const server = await preview({
  base: "/BlaBlaBla/",
  preview: { host: "127.0.0.1", port: 4181 },
});
const base = server.resolvedUrls.local[0];
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 900 },
    permissions: ["clipboard-write", "clipboard-read"],
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e);
    console.error(e);
  });
  const el = (s) => page.locator(s);
  const check = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      page.url(),
    );
  const snap = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: ".qa/" + name + ".png" });
    await check();
  };
  await page.goto(base);
  await el(".hero").waitFor();
  await snap("desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await snap("mobile");
  await el(".subject").first().click();
  await el(".unit").first().click();
  await el("article").first().waitFor();
  await el(".reveal").first().press("Enter");
  await snap("reader");
  await el(".copyAnswer").first().click();
  assert.equal(await el(".copyAnswer").first().textContent(), "Copied");
  await page.goBack();
  await el(".unit").first().waitFor();
  await page.goForward();
  await el("article").first().waitFor();
  await el(".filters button").nth(1).click();
  assert.ok((await el("article:visible").count()) < 31);
  await el(".filters button").first().click();
  await el("input").fill("Gustafson");
  await page.waitForFunction(
    () => document.querySelectorAll("article:not([hidden])").length < 31,
  );
  assert.ok(await el("article:visible").count());
  await el("nav a").last().click();
  await el("input").fill("23ci71");
  await el(".result").first().waitFor();
  assert.equal(await el(".result").count(), 125);
  await el(".lookup").click();
  await el("input").fill("normalization condition");
  await el(".result").first().click();
  await el("article section:visible").first().waitFor();
  await el("#theme").click();
  await page.reload();
  await el("article").first().waitFor();
  assert.equal(await el("html").getAttribute("data-theme"), "dark");
  await snap("dark");
  for (const s of subjects)
    for (const u of s.units) {
      await page.goto(base + u.url);
      await page.waitForFunction(
        (name) => document.querySelector("h1")?.textContent.includes(name),
        counts[u.path].title,
      );
      const n = counts[u.path].count;
      assert.equal(await el("article").count(), n);
      await el(".bulk button").first().click();
      assert.equal(await el("article section:visible").count(), n);
      await check();
      await el(".bulk button").last().click();
      assert.equal(await el("article section:visible").count(), 0);
    }

  await page.route("**/content/01-Multicore/unit-1.md", (route) =>
    route.fulfill({
      contentType: "text/markdown",
      body: readFileSync("tests/fixtures/technical.md", "utf8"),
    }),
  );
  await page.route("**/content/01-Multicore/unit-2.md", (route) =>
    route.fulfill({ status: 404 }),
  );
  await page.route("**/content/01-Multicore/unit-3.md", (route) =>
    route.fulfill({ contentType: "text/markdown", body: "" }),
  );
  await page.goto(base + subjects[0].units[0].url);
  await page.reload();
  await el(".bulk button").first().click();
  assert.equal(await el("article").count(), 2);
  assert.equal(await el(".katex").count(), 6);
  assert.equal(
    await el(
      'article script,article [onerror],article a[href^="javascript:"]',
    ).count(),
    0,
  );
  assert.ok(!(await page.evaluate(() => window.executed)));
  assert.equal(await el(".md table").count(), 1);
  assert.ok(await el(".hljs-string").count());
  assert.match(await el("pre").last().textContent(), /  \+---\+/);
  assert.match(
    await el("article").last().textContent(),
    /Answer not yet available/,
  );
  await el(".zoom").click();
  await el("dialog[open] img").waitFor();
  assert.ok(await el("dialog img").evaluate((img) => img.naturalWidth > 0));
  await page.keyboard.press("Escape");
  await check();
  await el(".next").click();
  await el("#empty").waitFor();
  assert.match(await el("#empty").textContent(), /Unable to load/);
  await el(".next").click();
  await page.getByText("Content not yet available.").waitFor();
  assert.deepEqual(errors, []);
  console.log("Passed browser checks under " + base);
} finally {
  await browser.close();
  await server.close();
}
