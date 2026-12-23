// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

function currentCommit() {
  try {
    return execSync("git rev-parse --short=7 HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const postPaths = readdirSync("src/content/dispatches")
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => `/blog/${file.replace(/^\d+-|\.mdx$/g, "")}/`);

export default defineConfig({
  // Static SSG build for GitHub Pages: no Nitro server target is emitted, and
  // each route is prerendered to its own directory.
  nitro: false,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // Used only at build time to prerender the static pages.
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: false,
      autoStaticPathsDiscovery: false,
      failOnError: true,
    },
    // Every page to prerender and list in sitemap.xml.
    pages: ["/", "/blog/", ...postPaths].map((path) => ({ path })),
    sitemap: { enabled: true, host: "https://ashmitaryan.is-a.dev" },
  },
  vite: {
    define: {
      "import.meta.env.VITE_COMMIT": JSON.stringify(currentCommit()),
      "import.meta.env.VITE_BUILD_DATE": JSON.stringify(new Date().toISOString().slice(0, 10)),
    },
    plugins: [
      {
        enforce: "pre",
        ...mdx({
          remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
        }),
      },
    ],
  },
});
