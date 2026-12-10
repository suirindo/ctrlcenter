// The documentation site: https://boostctrl.github.io/ctrlcenter/. Built and
// published by .github/workflows/docs.yml; see site/README.md.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { satteri } from "@astrojs/markdown-satteri";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

const BASE = "/ctrlcenter";
const REPO = "https://github.com/boostctrl/ctrlcenter";
const sidebar = JSON.parse(fs.readFileSync(new URL("./src/generated/sidebar.json", import.meta.url), "utf8"));
const { version } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));

// Pages link to each other from the site's root ("/install/docker/"); on
// GitHub Pages that root is /ctrlcenter/.
const withBase = {
  name: "with-base",
  element: [
    {
      filter: ["a"],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (typeof href === "string" && /^\/(?!\/)/.test(href) && !href.startsWith(`${BASE}/`)) ctx.setProperty(node, "href", BASE + href);
      },
    },
  ],
};

// A release's own commit describes that release. Any other, a release
// candidate's included, describes the one to come, so the site says so.
let released = true;
try {
  released = /^Release \d+\.\d+\.\d+\s*$/.test(execFileSync("git", ["log", "-1", "--format=%s"], { encoding: "utf8" }));
} catch {
  // Not a git checkout: say nothing.
}

const group = (label, items, collapsed = true) => ({ label, items, collapsed });

export default defineConfig({
  site: "https://boostctrl.github.io",
  base: BASE,
  trailingSlash: "always",
  markdown: { processor: satteri({ hastPlugins: [withBase], features: { directive: true } }) },
  // No image service: pictures are served as they are.
  image: { service: { entrypoint: "astro/assets/services/noop" } },
  integrations: [
    starlight({
      title: "CtrlCenter",
      description: "Documentation for CtrlCenter, a self-hosted home lab dashboard and status page in one container.",
      logo: { src: "./src/assets/icon.svg" },
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "CtrlCenter on GitHub", href: REPO }],
      editLink: { baseUrl: `${REPO}/edit/develop/site/` },
      customCss: ["./src/styles/site.css"],
      head: [{ tag: "meta", attrs: { property: "og:image", content: `https://boostctrl.github.io${BASE}/dashboard.png` } }],
      components: { Banner: "./src/components/Banner.astro", Search: "./src/components/Search.astro" },
      pagefind: false,
      disable404Route: true,
      // Long lines wrap rather than scroll sideways, on a phone above all.
      expressiveCode: { defaultProps: { wrap: true } },
      sidebar: [
        {
          label: "Start here",
          items: ["start/install", "start/first-steps", "start/phone-alerts", "start/reverse-proxy", "start/single-sign-on", "start/moving-in", "start/upgrading", "start/troubleshooting"],
        },
        { label: "Integrations", items: ["integrations", ...sidebar.integrations.map((g) => group(g.label, g.items))] },
        { label: "Guide", items: sidebar.guide.map((g) => group(g.label, g.items)) },
        { label: "Reference", items: ["reference/config", "reference/environment", "reference/files", "reference/api"] },
        {
          label: "Project",
          items: [
            { label: "Release notes", link: `${REPO}/releases`, attrs: { target: "_blank", rel: "noopener" } },
            "project/security",
            "project/contributing",
            "project/licences",
          ],
        },
      ],
    }),
  ],
  vite: { define: { __DOCS_VERSION__: JSON.stringify(version), __DOCS_RELEASED__: JSON.stringify(released) } },
});
