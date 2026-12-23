import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, UserRound } from "lucide-react";
import { Fragment, useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getGithubLog, getStack, getWork } from "@/lib/portfolio.functions";
import { useTheme } from "@/hooks/use-theme";
import { build } from "@/lib/portfolio-data";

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
      { title: "Ashmit Aryan — Backend Developer" },
      {
        name: "description",
        content:
          "Portfolio of Ashmit Aryan, a backend developer working with Python, Java and Node.js, and founder of JHMUN.",
      },
      { property: "og:title", content: "Ashmit Aryan — Backend Developer" },
      {
        property: "og:description",
        content:
          "Backend and DevOps projects by Ashmit Aryan, founder of Jharkhand Model United Nations (JHMUN).",
      },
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

const history = [
  {
    date: "JUN 2024 — PRESENT",
    ref: "JHMUN",
    status: "[LEADERSHIP]",
    role: "Founder & Tech Lead",
    org: "Jharkhand Model United Nations (JHMUN)",
    points: [
      "Founded JHMUN to bring Model United Nations culture to small towns and cities as well as the big ones.",
      "Ran 5 editions with about 1,350 participants, online and in Ranchi, Bundu and Bokaro.",
      "Lead teams across operations, academics, marketing and outreach, and look after the conference website.",
    ],
  },
  {
    date: "NOV 2026 — DEC 2026",
    ref: "EWB-AWS",
    status: "[INTERNSHIP]",
    role: "AWS Cloud Computing Intern",
    org: "EWB Edutech Private Limited",
    points: [
      "Designed a VPC peering architecture for private communication between two VPCs.",
      "Configured EC2, Elastic IPs, public and private subnets, CIDR blocks, route tables and an Internet Gateway.",
      "Set security group rules for controlled access and secure SSH, then tested and debugged connectivity with SSH and ping (ICMP).",
    ],
  },
  {
    date: "OCT 2026",
    ref: "KODBUD-JS",
    status: "[INTERNSHIP]",
    role: "JavaScript Development Intern",
    org: "Kodbud",
    points: ["Built an image slider, a live date and time display, and a calculator."],
  },
  {
    date: "2025 — 2026",
    ref: "TECHSTARS",
    status: "[LEADERSHIP]",
    role: "Secretary",
    org: "TechStars Technical Society, KCC ITM",
    points: [
      "Organized Hack India KCC 2025, with 300+ participants and 50+ project submissions.",
      "Mentored 100+ students in data structures and algorithms, web development and open source.",
    ],
  },
  {
    date: "EXPECTED 2028",
    ref: "KCC-BTECH",
    status: "[EDUCATION]",
    role: "B.Tech in Computer Science and Engineering",
    org: "KCC Institute of Technology and Management",
    points: [
      "Focus areas: operating systems, computer networks, databases, and data structures and algorithms.",
    ],
  },
  {
    date: "2022 — 2025",
    ref: "IIMUN",
    status: "[LEADERSHIP]",
    role: "Chair / Moderator",
    org: "I.I.M.U.N. (India's International Movement to Unite Nations)",
    points: [
      "Chaired a committee of 50 delegates at the IIMUN Championship 2023.",
      "Trained 100+ new delegates in MUN procedure and diplomacy.",
    ],
  },
  {
    date: "APR 2020 — MAR 2024",
    ref: "FREELANCE",
    status: "[FREELANCE]",
    role: "Freelancer",
    org: "Remote",
    points: ["Delivered custom solutions for clients, with repeat business and referrals."],
  },
];

const editions = [
  ["2024", "JHMUN 1.0 // Online // ~200 participants"],
  ["2025", "JHMUN 2.0 // Ranchi // 500+ participants"],
  ["2025", "JHMUN 2.0 // Bundu // 150+ participants"],
  ["2026", "JHMUN 3.0 // Bokaro // 300+ participants"],
  ["2026", "JHMUN 3.0 // Bundu // ~200 participants"],
  ["2027", "JHMUN 3.0 // Ranchi // Planned for April–May"],
];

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
            <h2>Backend developer. Founder of JHMUN.</h2>
            <p>
              I build web backends with Python, Java and Node.js, and work on getting them deployed
              safely. I also run Jharkhand Model United Nations, which brings MUN conferences to
              small towns and cities.
            </p>
            <div className="currently">
              <b>CURRENTLY:</b> PLANNING JHMUN 3.0 RANCHI / <strong>[APRIL–MAY 2027]</strong>
            </div>
          </div>
          <aside className="telemetry">
            <div className="box-title">
              <span>01 // PROFILE</span>
              <b>CURRENT</b>
            </div>
            <div className="keys">
              <KeyRow label="LOCATION">Noida, IN / UTC+5:30</KeyRow>
              <KeyRow label="ROLE">Backend Developer</KeyRow>
              <KeyRow label="EDUCATION">B.Tech CSE (Expected 2028)</KeyRow>
              <KeyRow label="STATUS">
                <span className="active">Open to backend roles</span>
              </KeyRow>
              <KeyRow label="KEY FOCUS">Python, Java, Node.js, Docker</KeyRow>
              <KeyRow label="CONTACT">ashmitbhatt19@gmail.com</KeyRow>
            </div>
            <div className="machine">
              <div>
                <small>JHMUN EDITIONS</small>
                <b>5 since 2024</b>
              </div>
              <div>
                <small>JHMUN PARTICIPANTS</small>
                <b>~1,350</b>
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
          <SectionTitle id="work" number="02" title="WORK" sub="SELECTED PROJECTS [2020–2026]" />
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
                  <div className="detail-index">0{i + 1} // PROJECT NOTES</div>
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
              <div>LOC: NOIDA, INDIA</div>
              <div>PRINCIPLE: BUILD. BREAK. LEARN. SHIP.</div>
            </aside>
            <div className="about-copy">
              <p>
                I'm a computer science student who likes building things from scratch and working
                out how systems behave under the hood. Most of my work is on the backend: APIs,
                databases, and the tooling that gets a new version live without breaking the old
                one.
              </p>
              <p>
                In 2024 I founded JHMUN. Model United Nations usually stays in big cities, and I
                wanted students in smaller places to have it too. That is why we keep going back to
                Bundu, a small town in Jharkhand, as well as Ranchi and Bokaro.
              </p>
              <div className="about-data">
                {editions.map(([year, detail]) => (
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
              [
                "EMAIL",
                "ashmitbhatt19@gmail.com",
                "SEND TRANSMISSION",
                "mailto:ashmitbhatt19@gmail.com",
              ],
              [
                "GITHUB",
                "github.com/ashmit-aryan",
                "SOURCE CODE & COMMITS",
                "https://github.com/ashmit-aryan",
              ],
              [
                "LINKEDIN",
                "linkedin.com/in/ashmit-aryan",
                "PROFESSIONAL PROFILE",
                "https://linkedin.com/in/ashmit-aryan",
              ],
              [
                "LEETCODE",
                "leetcode.com/u/ashmitaryan",
                "PROBLEM SOLVING",
                "https://leetcode.com/u/ashmitaryan",
              ],
            ].map(([a, b, c, d]) => (
              <a href={d} key={a}>
                <small>{a}</small>
                <b>{b}</b>
                <span>{c}</span>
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
