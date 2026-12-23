<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture

- Keep the portfolio as a single-page, anchor-navigated specification sheet; the source reference is one continuous document.
- Keep the blog as a separate archive route with locally defined dispatch data and isolated styling, because it has its own reference layout while the portfolio remains an anchor-navigated sheet.
- Work and stack load via server functions that call PORTFOLIO_API_URL when set and fall back to the local data in src/lib/portfolio-data.ts, so the page never breaks before the real API is linked.
- The LOG commit feed uses GitHub's public commit search API (no token; the events API no longer includes commit messages); it degrades to an empty-state row on rate limits.
- Each dispatch has its own page at /blog/<slug>/, with the slug taken from its file name; vite.config.ts lists every page to prerender and put in sitemap.xml.
- Blog dispatches are MDX files in src/content/dispatches with YAML frontmatter, compiled by @mdx-js/rollup and loaded via import.meta.glob.
