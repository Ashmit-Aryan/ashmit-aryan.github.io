import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, UserRound } from "lucide-react";
import { Fragment, useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getGithubLog, getStack, getWork } from "@/lib/portfolio.functions";
import { useTheme } from "@/hooks/use-theme";
import { build } from "@/lib/portfolio-data";
import about from "@/content/site/about.json";
import contact from "@/content/site/contact.json";
import history from "@/content/site/experience.json";
import profile from "@/content/site/profile.json";

const title = `Ashmit Aryan — ${profile.role}`;

const workQuery = queryOptions({ queryKey: ["work"], queryFn: () => getWork() });
const stackQuery = queryOptions({ queryKey: ["stack"], queryFn: () => getStack() });
const githubQuery = queryOptions({
  queryKey: ["github-log"],
  queryFn: () => getGithubLog(),
  staleTime: 5 * 60_000,
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: profile.searchDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: profile.shareDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ashmitaryan.is-a.dev/" },
    ],
    links: [{ rel: "canonical", href: "https://ashmitaryan.is-a.dev/" }],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(workQuery),
      context.queryClient.ensureQueryData(stackQuery),
      context.queryClient.ensureQueryData(githubQuery),
    ]),
  component: Portfolio,
  errorComponent: ({ error }) => (
    <div role="alert" style={{ padding: 32 }}>
      FEED ERROR: {error instanceof Error ? error.message : String(error)}
    </div>
  ),
  notFoundComponent: () => <div style={{ padding: 32 }}>RECORD NOT FOUND.</div>,
});

function KeyRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="key-row">
      <span>{label}</span>
      <i />
      <strong>{children}</strong>
    </div>
  );
}

function SectionTitle({
  id,
  number,
  title,
  sub,
}: {
  id: string;
  number: string;
  title: string;
  sub: string;
}) {
  return (
    <div id={id} className="section-heading">
      <div>
        <span>
          {number} / {title}
        </span>
        <b>— {sub}</b>
      </div>
      <span>↘</span>
    </div>
  );
}

function Portfolio() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const { isDark, toggleTheme } = useTheme();
  const { data: projects } = useSuspenseQuery(workQuery);
  const { data: stack } = useSuspenseQuery(stackQuery);
  const years = projects.map((p) => p.year).sort();
  const { data: gh } = useSuspenseQuery(githubQuery);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#index">
            <b>AA</b>
            <i />
            <span>AA / BACKEND / SPEC</span>
            <em>[SYS_OK // 200 OK]</em>
          </a>
          <nav>
            {[
              ["01/INDEX", "index"],
              ["02/WORK", "work"],
              ["03/LOG", "log"],
              ["04/STACK", "stack"],
              ["05/ABOUT", "about"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <Link to="/blog">06/BLOG</Link>
            <a href="#contact">07/CONTACT</a>
          </nav>
          <div className="top-actions">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            >
              THEME: {isDark ? "DARK" : "LIGHT"}
            </button>
            <b>
              <UserRound size={15} />
            </b>
          </div>
        </div>
      </header>

      <main>
        <div className="meta-ribbon">
          <span>
            <b>[SPECIFICATION_SHEET // REV_{build.date}]</b> <i>■</i> DOC_TYPE: ENGINEER_PORTFOLIO |
            SECTION: 01_HERO_TELEMETRY | GRID: 12-COL FIXED SUBSTRATE
          </span>
          <strong>SUBSTRATE: UNBLEACHED PAPER [OK]</strong>
        </div>
        <section className="intro" id="index">
          <div className="intro-copy">
            <label>
              [SPECIFICATION_SHEET // REV_{build.date}] <i />
            </label>
            <h1>
              ASHMIT
              <br />
              ARYAN
            </h1>
            <div className="orange-rule" />
            <h2>{profile.tagline}</h2>
            <p>{profile.intro}</p>
            <div className="currently">
              <b>CURRENTLY:</b> {profile.currently}
              {profile.currentlyWhen && (
                <>
                  {" "}
                  / <strong>[{profile.currentlyWhen}]</strong>
                </>
              )}
            </div>
          </div>
          <aside className="telemetry">
            <div className="box-title">
              <span>01 // PROFILE</span>
              <b>CURRENT</b>
            </div>
            <div className="keys">
              <KeyRow label="LOCATION">{profile.location}</KeyRow>
              <KeyRow label="ROLE">{profile.role}</KeyRow>
              <KeyRow label="EDUCATION">{profile.education}</KeyRow>
              <KeyRow label="STATUS">
                <span className="active">{profile.status}</span>
              </KeyRow>
              <KeyRow label="KEY FOCUS">{profile.focus}</KeyRow>
              <KeyRow label="CONTACT">{contact.email}</KeyRow>
            </div>
            <div className="machine">
              <div>
                <small>JHMUN EDITIONS</small>
                <b>{profile.jhmunEditions}</b>
              </div>
              <div>
                <small>JHMUN PARTICIPANTS</small>
                <b>{profile.jhmunParticipants}</b>
              </div>
              <div>
                <small>SITE BUILD</small>
                <b>{build.commit}</b>
              </div>
              <div>
                <small>BUILT ON</small>
                <b>{build.date}</b>
              </div>
            </div>
          </aside>
        </section>

        <section className="work">
          <SectionTitle
            id="work"
            number="02"
            title="WORK"
            sub={`SELECTED PROJECTS [${years[0]}–${years.at(-1)}]`}
          />
          <div className="record-count">
            TOTAL_RECORDS: {String(projects.length).padStart(2, "0")}
          </div>
          <div className="project-head">
            <span>YEAR</span>
            <span>PROJECT</span>
            <span>STACK</span>
            <span>DOMAIN / CLASS</span>
            <span>ACTION</span>
          </div>
          {projects.map((p, i) => (
            <article className="project" key={p.title}>
              <div className="project-row">
                <span>{p.year}</span>
                <h3>{p.title}</h3>
                <span>{p.stack}</span>
                <span>{p.domain}</span>
                <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}>
                  {expanded === i ? "[EXPANDED]" : "[EXPAND +]"}
                </button>
              </div>
              {expanded === i && (
                <div className="project-detail">
                  <div className="detail-index">
                    {String(i + 1).padStart(2, "0")} // PROJECT NOTES
                  </div>
                  <p>{p.desc}</p>
                  {p.metric && <div className="metric">{p.metric}</div>}
                  {p.repo && (
                    <a
                      href={`https://github.com/ashmit-aryan/${p.repo}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      VIEW REPOSITORY <span>github.com/ashmit-aryan/{p.repo} →</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </section>

        <section>
          <SectionTitle id="log" number="03" title="LOG" sub="COMMIT & TENURE HISTORY" />
          <div className="feed-label">ROLES & EDUCATION</div>
          <div className="history">
            {history.map((item) => (
              <article key={item.ref}>
                <div className="history-meta">
                  <b>{item.date}</b>
                  <span>REF: {item.ref}</span>
                  <em>{item.status}</em>
                </div>
                <div className="history-body">
                  <h3>{item.role}</h3>
                  <h4>{item.org}</h4>
                  {item.points.map((point) => (
                    <p key={point}>
                      <b>+</b>
                      {point}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="feed-label" style={{ marginTop: 32 }}>
            FEED: GITHUB_API // RECENT PUBLIC COMMITS
          </div>
          <div className="history">
            {gh.commits.length === 0 ? (
              <article>
                <div className="history-meta">
                  <b>NO RECENT COMMITS</b>
                  <em>[{gh.error ?? "EMPTY FEED"}]</em>
                </div>
                <div className="history-body">
                  <p>Recent public commits will appear here.</p>
                </div>
              </article>
            ) : (
              gh.commits.map((c) => (
                <article key={c.sha + c.repo}>
                  <div className="history-meta">
                    <b>{c.date.slice(0, 10).replaceAll("-", ".")}</b>
                    <span>SHA: {c.sha}</span>
                    <em>[{c.repo}]</em>
                  </div>
                  <div className="history-body">
                    <h4>
                      <a href={c.url} target="_blank" rel="noreferrer">
                        {c.message}
                      </a>
                    </h4>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <section>
          <SectionTitle id="stack" number="04" title="STACK" sub="LANGUAGES & TOOLING" />
          <div className="stack-grid">
            {stack.map((item) => (
              <article key={item.group}>
                <div className="stack-label">
                  <b>{item.group}</b>
                  <span>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.items}</p>
                <small>Focus: {item.focus}</small>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle id="about" number="05" title="ABOUT" sub="RECORD" />
          <div className="about">
            <aside>
              <h2>
                ENGINEERING
                <br />
                CREED
              </h2>
              <div>LOC: {about.location.toUpperCase()}</div>
              <div>PRINCIPLE: {about.principle.toUpperCase()}</div>
            </aside>
            <div className="about-copy">
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <div className="about-data">
                {about.editions.map(({ year, detail }) => (
                  <Fragment key={detail}>
                    <b>{year}</b>
                    <span>{detail}</span>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="home-blog">
          <SectionTitle id="blog" number="06" title="BLOG" sub="TECHNICAL LOGBOOK" />
          <div className="home-blog-body">
            <div>
              <span>DISPATCH_LOG // ARCHIVE</span>
              <h3>Dispatches & Writings</h3>
              <p>Notes on backend projects, deployment, and running JHMUN.</p>
            </div>
            <Link to="/blog">
              OPEN ARCHIVE <span>↗</span>
            </Link>
          </div>
        </section>
        <section>
          <SectionTitle id="contact" number="07" title="TRANSMISSION" sub="DIRECT CHANNELS" />
          <div className="contact-grid">
            {[
              {
                label: "EMAIL",
                text: contact.email,
                note: "SEND TRANSMISSION",
                url: `mailto:${contact.email}`,
              },
              ...contact.links,
            ].map((link) => (
              <a href={link.url} key={link.label}>
                <small>{link.label}</small>
                <b>{link.text}</b>
                <span>{link.note}</span>
                <ExternalLink size={16} />
              </a>
            ))}
          </div>
          <div className="footer-status">
            <span>© 2026 ASHMIT ARYAN</span>
            <b>
              BUILD: {build.commit} // {build.date}
            </b>
          </div>
        </section>
      </main>
    </div>
  );
}
