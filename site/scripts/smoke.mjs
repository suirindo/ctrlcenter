// Check the built website, including its search control, without serving or
// contacting the published site. Reuse the app's Playwright and axe packages.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import axe from "axe-core";

const root = path.resolve(process.env.DOCS_SMOKE_DIR ?? fileURLToPath(new URL("../dist", import.meta.url)));
const origin = "http://docs.test";
const base = "/ctrlcenter/";
const types = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2",
};
const files = (await readdir(root, { recursive: true }))
  .filter((file) => file.endsWith(".html"))
  .sort();
assert(files.includes("index.html"), "Build the documentation site before running its smoke test.");
assert(files.includes("404.html"), "GitHub Pages needs a 404.html at the root of the built site.");
const pageUrl = (file) => origin + base + file.replace(/(^|\/)index\.html$/, "$1");

const browser = await chromium.launch({ executablePath: process.env.DOCS_CHROMIUM_PATH });
try {
  const pageFor = async (width, colorScheme, platform = "Linux x86_64") => {
    const page = await browser.newPage({ viewport: { width, height: 850 }, colorScheme });
    await page.addInitScript((value) => {
      Object.defineProperty(navigator, "platform", { value });
    }, platform);
    await page.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== origin || !url.pathname.startsWith(base)) return route.abort();
      const rel = decodeURIComponent(url.pathname.slice(base.length));
      const file = path.resolve(root, rel.endsWith("/") || !rel ? rel + "index.html" : rel);
      if (!file.startsWith(root + path.sep)) return route.abort();
      try {
        const body = await readFile(file);
        await route.fulfill({ body, contentType: types[path.extname(file)] ?? "application/octet-stream" });
      } catch (err) {
        if (err.code !== "ENOENT") throw err;
        await route.fulfill({ status: 404 });
      }
    });
    return page;
  };
  const open = async (page, file) => {
    const response = await page.goto(pageUrl(file));
    assert(response?.ok(), `Unable to load ${file}: ${response?.status()}`);
  };

  const failures = [];
  for (const theme of ["light", "dark"]) {
    const desktop = await pageFor(1280, theme);
    const mobile = await pageFor(390, theme);
    for (const file of files) {
      await open(desktop, file);
      await desktop.addScriptTag({ content: axe.source });
      const result = await desktop.evaluate(async () => ({
        theme: document.documentElement.dataset.theme,
        violations: (await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
          resultTypes: ["violations"],
        })).violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(" ")).join("; ")}`),
      }));
      if (result.theme !== theme) failures.push(`${file}: expected ${theme}, got ${result.theme}`);
      for (const error of result.violations) failures.push(`${file} (${theme}): ${error}`);
      await open(mobile, file);
      const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) failures.push(`${file} (${theme}, 390px): ${overflow}px horizontal overflow`);
    }
    await desktop.close();
    await mobile.close();
  }
  assert.equal(failures.length, 0, failures.join("\n"));
  console.log(`ok    ${files.length} pages: axe at 1280px and no horizontal overflow at 390px, light and dark`);

  for (const [platform, label, shortcut] of [["Linux x86_64", "Ctrl K", "Control+k"], ["MacIntel", "⌘ K", "Meta+k"]]) {
    const page = await pageFor(1280, "light", platform);
    await open(page, "index.html");
    const search = page.getByRole("button", { name: "Search", exact: true });
    const input = page.getByRole("searchbox", { name: "Search the docs" });
    await page.waitForFunction(() => !!customElements.get("docs-search"));
    assert.equal(await page.locator("docs-search .keys").textContent(), label);
    assert.equal(await search.getAttribute("aria-keyshortcuts"), "Control+K Meta+K");
    await search.focus();
    for (const key of ["Enter", shortcut]) {
      await page.keyboard.press(key);
      await input.waitFor();
      assert(await input.evaluate((element) => document.activeElement === element));
      await page.keyboard.press("Escape");
      await input.waitFor({ state: "hidden" });
      assert(await search.evaluate((element) => document.activeElement === element));
    }
    await page.close();
  }
  console.log("ok    search opens by Enter and Ctrl/Command+K, focuses the input, and returns focus on Escape");
} finally {
  await browser.close();
}
