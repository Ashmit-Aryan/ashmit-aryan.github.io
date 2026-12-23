import { createFileRoute, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { BlogShell } from "@/components/blog-shell";
import { dispatches } from "@/content/dispatches";

const findPost = (slug: string) => dispatches.find((post) => post.slug === slug);

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    if (!findPost(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const post = findPost(params.slug);
    if (!post) return {};
    const url = `https://ashmitaryan.is-a.dev/blog/${post.slug}/`;
    return {
      meta: [
        { title: `${post.title} — Ashmit Aryan` },
        { name: "description", content: post.summary },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: Post,
});

function Post() {
  const post = findPost(Route.useParams().slug);
  if (!post) return null;

  return (
    <BlogShell backTo="/blog" backLabel="ALL DISPATCHES">
      <main className="blog-post">
        <article>
          <div className="blog-date">
            {post.date} // READ_TIME: {post.time} MIN
          </div>
          <h1>{post.title}</h1>
          <p className="blog-summary">{post.summary}</p>
          <div className="blog-row-tags">
            {post.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="blog-mdx">
            <post.Body />
          </div>
          <a className="blog-source" href={post.source} target="_blank" rel="noreferrer">
            VIEW MDX SOURCE <ExternalLink size={13} />
          </a>
        </article>
      </main>
    </BlogShell>
  );
}
