import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { BlogShell } from "@/components/blog-shell";
import { Button } from "@/components/ui/button";
import { dispatches, plannedDispatches } from "@/content/dispatches";
import { build } from "@/lib/portfolio-data";

const description =
  "Notes by Ashmit Aryan on backend projects, deployment, and running Jharkhand Model United Nations.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Dispatches & Writings — Ashmit Aryan" },
      { name: "description", content: description },
      { property: "og:title", content: "Dispatches & Writings — Ashmit Aryan" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ashmitaryan.is-a.dev/blog/" },
    ],
    links: [{ rel: "canonical", href: "https://ashmitaryan.is-a.dev/blog/" }],
  }),
  component: Blog,
});

const pad = (n: number) => String(n).padStart(2, "0");
const tags = [...new Set(dispatches.flatMap((post) => post.tags))];
const filters: [string, number][] = [
  ["ALL", dispatches.length],
  ...tags.map((tag): [string, number] => [
    tag,
    dispatches.filter((post) => post.tags.includes(tag)).length,
  ]),
];

function Blog() {
  const [filter, setFilter] = useState("ALL");
  const visible = dispatches.filter((post) => filter === "ALL" || post.tags.includes(filter));

  return (
    <BlogShell backTo="/" backLabel="RETURN TO HOME">
      <section className="blog-intro">
        <div className="blog-container blog-intro-inner">
          <div>
            <div className="blog-kicker">INDEX 06 // TECHNICAL LOGBOOK</div>
            <h1>DISPATCHES &amp; WRITINGS</h1>
            <p>NOTES ON BACKEND PROJECTS, DEPLOYMENT, AND RUNNING JHMUN.</p>
          </div>
          <aside className="blog-telemetry">
            <div>SITE_INFO</div>
            <dl>
              <dt>PUBLISHED:</dt>
              <dd>{pad(dispatches.length)} DISPATCHES</dd>
              <dt>FORMAT:</dt>
              <dd>MDX // TANSTACK START</dd>
              <dt>HOST:</dt>
              <dd>GITHUB PAGES</dd>
              <dt>BUILD:</dt>
              <dd>{build.commit}</dd>
            </dl>
          </aside>
        </div>
      </section>

      {dispatches.length > 0 && (
        <section className="blog-filter">
          <div className="blog-container blog-filter-inner">
            <div className="blog-filter-list">
              <span>FILTER_TAG:</span>
              {filters.map(([tag, count]) => (
                <Button
                  type="button"
                  key={tag}
                  aria-pressed={filter === tag}
                  onClick={() => setFilter(tag)}
                  className={`blog-filter-button ${filter === tag ? "selected" : ""}`}
                >
                  {tag} [{pad(count)}]
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="blog-archive">
        <div className="blog-container">
          <div className="blog-archive-title">
            <b>ALL DISPATCHES</b>
          </div>
          {visible.map((post) => (
            <article className="blog-archive-item" key={post.id}>
              <div className="blog-row">
                <b>#{post.id}</b>
                <div className="blog-date">
                  {post.date}
                  <small>READ_TIME: {post.time} MIN</small>
                </div>
                <div className="blog-row-body">
                  <h3>
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {post.title}
                    </Link>
                  </h3>
                  <p>{post.summary}</p>
                </div>
                <div className="blog-row-tags">
                  {post.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="blog-read"
                  aria-label={`Read ${post.title}`}
                >
                  READ <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
          {filter === "ALL" &&
            plannedDispatches.map((title, i) => (
              <article className="blog-archive-item" key={title}>
                <div className="blog-row">
                  <b>#{pad(dispatches.length + i + 1)}</b>
                  <div className="blog-date">IN PROGRESS</div>
                  <div className="blog-row-body">
                    <h3>{title}</h3>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>
    </BlogShell>
  );
}
