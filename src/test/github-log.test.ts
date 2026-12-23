import { afterEach, expect, it, vi } from "vitest";

import { getGithubLog } from "@/lib/portfolio.functions";

afterEach(() => vi.unstubAllGlobals());

it("maps commit search results to log rows", async () => {
  const item = {
    sha: "0123456789abcdef",
    html_url: "https://github.com/a/b/commit/0123456789abcdef",
    repository: { full_name: "a/b" },
    commit: { message: "Subject\n\nBody", author: { date: "2026-12-22T00:00:00Z" } },
  };
  vi.stubGlobal("fetch", async () => Response.json({ items: [item] }));

  expect(await getGithubLog()).toEqual({
    commits: [
      {
        sha: "0123456",
        repo: "a/b",
        message: "Subject",
        date: "2026-12-22T00:00:00Z",
        url: item.html_url,
      },
    ],
    error: null,
  });
});

it("reports a rate limit instead of throwing", async () => {
  vi.stubGlobal("fetch", async () => new Response("", { status: 403 }));
  vi.spyOn(console, "error").mockImplementation(() => undefined);

  expect(await getGithubLog()).toEqual({ commits: [], error: "GITHUB_API 403" });
});
