import type { ComponentType } from "react";

export type DispatchMeta = {
  id: string;
  date: string;
  time: string;
  title: string;
  summary: string;
  tags: string[];
};
export type Dispatch = DispatchMeta & { slug: string; source: string; Body: ComponentType };

const modules = import.meta.glob<{ default: ComponentType; frontmatter: DispatchMeta }>(
  "./dispatches/*.mdx",
  { eager: true },
);

export const dispatches: Dispatch[] = Object.entries(modules)
  .map(([path, m]) => ({
    ...m.frontmatter,
    // 01-my-post.mdx is served at /blog/my-post/; vite.config.ts derives the same slugs.
    slug: path.replace(/^.*\/(\d+-)?|\.mdx$/g, ""),
    source: `https://github.com/ashmit-aryan/ashmit-aryan.github.io/blob/main/src/content/${path.slice(2)}`,
    Body: m.default,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

// Listed below the published posts; remove a title once its post is out.
export const plannedDispatches = [
  "Building DeployGuard",
  "Building a WebSocket chat application",
  "How this portfolio was built",
];
