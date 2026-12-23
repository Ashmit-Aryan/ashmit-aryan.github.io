# ashmit-aryan.github.io

Source for my portfolio and blog, live at [ashmitaryan.is-a.dev](https://ashmitaryan.is-a.dev).

Built with React, TanStack Start and Tailwind CSS, starting from a [Lovable](https://lovable.dev) project. It is prerendered to static pages and hosted on GitHub Pages.

## Development

Needs Node.js 22.

```sh
npm ci
npm run dev      # local server
npm test         # tests
npm run build    # static site in dist/client
```

## Editing content

| What              | Where                            |
| ----------------- | -------------------------------- |
| Projects, stack   | `src/lib/portfolio-data.ts`      |
| Experience, about | `src/routes/index.tsx`           |
| Blog posts        | `src/content/dispatches/*.mdx`   |
| Social image      | `public/og-image.png` (1200×630) |

A blog post is an MDX file. `01-my-post.mdx` is published at `/blog/my-post/`. It starts with:

```yaml
---
id: "01"
date: "2026.12.23"
time: "05"
title: "Post title"
summary: "One or two sentences."
tags: ["JHMUN"]
---
```

## Deployment

Every push to `main` runs the tests, builds the site and deploys it. A failing test stops the deploy.
