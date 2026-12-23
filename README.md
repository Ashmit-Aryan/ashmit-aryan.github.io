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

Go to [ashmitaryan.is-a.dev/admin/](https://ashmitaryan.is-a.dev/admin/), edit, and press Save. Each save is a commit to `main`, so it is live once the deploy finishes, usually in 1–2 minutes. Run `git pull` before working on the code locally.

To sign in, create a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) with access to this repository only and one permission, **Contents: Read and write**. The browser stores it, so use your own devices, and revoke the token on GitHub if you lose one. Tokens expire, so if sign-in stops working, create a new one.

If a change doesn't appear, look for a failed run in the repository's Actions tab. The previous version stays live until a run passes.

To try the admin page without saving to GitHub, run `npm run dev`, open `/admin/index.html` in Chrome and choose **Work with Local Repository**.

The same content can be edited as files:

| What                   | Where                            |
| ---------------------- | -------------------------------- |
| Everything except blog | `src/content/site/*.json`        |
| Blog posts             | `src/content/dispatches/*.mdx`   |
| Admin page forms       | `public/admin/config.json`       |
| Social image           | `public/og-image.png` (1200×630) |

When you add a field to a content file, add it to the forms too, or the next save drops it. A test checks this.

The admin page is [Sveltia CMS](https://sveltiacms.app). To update it, change the version in `public/admin/index.html` and replace the hash with the output of:

```sh
curl -sL https://unpkg.com/@sveltia/cms@VERSION/dist/sveltia-cms.js | openssl dgst -sha384 -binary | openssl base64 -A
```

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
