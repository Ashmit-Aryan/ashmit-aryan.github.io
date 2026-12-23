import { localProjects, localStack, type Project, type StackGroup } from "./portfolio-data";

/**
 * Work & stack come from an external API once VITE_PORTFOLIO_API_URL is set
 * (expects GET {url}/work -> Project[] and GET {url}/stack -> StackGroup[]).
 * Until then, or if it fails, the local data is served.
 */
async function fromApi<T>(path: string, fallback: T): Promise<T> {
  const base = import.meta.env.VITE_PORTFOLIO_API_URL;
  if (!base) return fallback;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.error(`Portfolio API ${path} failed [${res.status}]: ${await res.text()}`);
      return fallback;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`Portfolio API ${path} error`, err);
    return fallback;
  }
}

export const getWork = () => fromApi<Project[]>("work", localProjects);
export const getStack = () => fromApi<StackGroup[]>("stack", localStack);

export type Commit = { sha: string; repo: string; message: string; date: string; url: string };

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || "ashmit-aryan";

// Saves from /admin/ are excluded by the commit message set in public/admin/config.json.
// Commit search, not the events API: push events no longer include commit messages.
export async function getGithubLog(): Promise<{ commits: Commit[]; error: string | null }> {
  try {
    const res = await fetch(
      `https://api.github.com/search/commits?q=author:${GITHUB_USERNAME}+merge:false+NOT+%22via+admin+page%22&sort=author-date&order=desc&per_page=8`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) {
      console.error(`GitHub commit search failed [${res.status}]: ${await res.text()}`);
      return { commits: [], error: `GITHUB_API ${res.status}` };
    }
    const { items } = (await res.json()) as {
      items: Array<{
        sha: string;
        html_url: string;
        repository: { full_name: string };
        commit: { message: string; author: { date: string } };
      }>;
    };
    const commits = items.map((c) => ({
      sha: c.sha.slice(0, 7),
      repo: c.repository.full_name,
      message: c.commit.message.split("\n")[0] ?? "",
      date: c.commit.author.date,
      url: c.html_url,
    }));
    return { commits, error: null };
  } catch (err) {
    console.error("GitHub commit search error", err);
    return { commits: [], error: "GITHUB_API UNREACHABLE" };
  }
}
