import projects from "@/content/site/projects.json";
import stack from "@/content/site/stack.json";

export type Project = {
  year: string;
  title: string;
  stack: string;
  domain: string;
  desc: string;
  metric?: string;
  /** GitHub repo name; leave out for private repos so no dead link is shown. */
  repo?: string;
};
export type StackGroup = {
  group: string;
  tag: string;
  title: string;
  items: string;
  focus: string;
};

// Set at build time in vite.config.ts.
export const build = {
  commit: import.meta.env.VITE_COMMIT || "dev",
  date: import.meta.env.VITE_BUILD_DATE || "dev",
};

// Served unless VITE_PORTFOLIO_API_URL is set and reachable.
export const localProjects = projects as Project[];

export const localStack: StackGroup[] = stack;
