import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { dispatches } from "@/content/dispatches";
import { routeTree } from "@/routeTree.gen";

function renderAt(path: string) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  return render(<RouterProvider router={router} />);
}

// React holds the first paint until stylesheets load, which jsdom never does.
// The root route renders <html>, so content lands in document.body.
async function expectPainted() {
  await waitFor(() => {
    document.querySelectorAll("link").forEach((link) => link.dispatchEvent(new Event("load")));
    expect(document.body.textContent).not.toBe("");
  });
}

beforeEach(() => {
  vi.stubGlobal("fetch", async () => Response.json({ items: [] }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// Assert only that the router mounts and paints, never page content:
// routes are rewritten as the app is built and this must keep passing.
describe("App routing", () => {
  it("renders the index route", async () => {
    renderAt("/");

    await expectPainted();
  });

  it.each(dispatches.map((post) => post.slug))("renders the post %s", async (slug) => {
    renderAt(`/blog/${slug}`);

    await expectPainted();
    expect(document.querySelector(".blog-mdx")).not.toBeNull();
  });

  it("renders the not-found route", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);

    renderAt("/this-route-does-not-exist");

    await expectPainted();
  });
});
