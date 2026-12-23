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
export const localProjects: Project[] = [
  {
    year: "2026",
    title: "DeployGuard",
    stack: "Python, FastAPI, PostgreSQL, Docker/Podman, Nginx, React",
    domain: "DevOps / Backend",
    desc: "Blue-green deployment platform. It starts the new version in the idle environment, runs health and smoke tests, then reloads Nginx to switch traffic over. If the error rate passes the threshold, it switches back to the previous version and removes the failed container.",
    metric: "ROLLBACK: Triggered when more than 5% of monitored requests fail.",
    repo: "Deploy-Guard",
  },
  {
    year: "2026",
    title: "Student Management System",
    stack: "Java, Servlets, JSP, JDBC, MySQL",
    domain: "Backend / Web",
    desc: "Java web application for managing student records, built with MVC and the DAO pattern. Includes session login behind an authentication filter, hashed passwords, prepared SQL statements, and a dashboard of students by course.",
    repo: "Students-Management-System-JAVA",
  },
  {
    year: "2026",
    title: "WebSocket Chat Application",
    stack: "Node.js, Express, Socket.IO, MongoDB, React",
    domain: "Real-Time / Full Stack",
    desc: "One-to-one chat with live message delivery and online presence. Socket connections are authenticated with JWT, messages are stored in MongoDB, and images are uploaded through Cloudinary.",
    repo: "WebSocket-Chat-Application",
  },
  {
    year: "2025",
    title: "JHMUN Conference Website",
    stack: "React, TypeScript, Tailwind CSS",
    domain: "Event / Web",
    desc: "Public website for Jharkhand Model United Nations, covering the conference, its committees and delegate registration.",
    metric: "JHMUN: 5 editions and about 1,350 participants since 2024.",
  },
  {
    year: "2020",
    title: "NASA APOD Photo Viewer",
    stack: "Java, Android SDK, Retrofit, RxJava, Glide",
    domain: "Mobile Client",
    desc: "Android app that shows NASA's Astronomy Picture of the Day, with a search for pictures from earlier dates.",
    repo: "Nasa-Apod-Photo-Viewer",
  },
];

export const localStack: StackGroup[] = [
  {
    group: "GROUP 01 // LANGUAGES",
    tag: "[CORE]",
    title: "Languages",
    items: "Python, Java, JavaScript, TypeScript, SQL",
    focus: "Backend services and web applications.",
  },
  {
    group: "GROUP 02 // BACKEND",
    tag: "[SERVER]",
    title: "Frameworks & APIs",
    items: "FastAPI, Node.js, Express, Socket.IO, Java Servlets, JSP",
    focus: "REST APIs, authentication, real-time messaging.",
  },
  {
    group: "GROUP 03 // STORAGE",
    tag: "[PERSISTENCE]",
    title: "Databases",
    items: "PostgreSQL, MySQL, MongoDB",
    focus: "Schema design and data access layers.",
  },
  {
    group: "GROUP 04 // INFRA",
    tag: "[HOST]",
    title: "DevOps & Cloud",
    items: "Docker, Linux, Nginx, GitHub Actions, AWS (EC2, VPC), Grafana, Prometheus",
    focus: "Safe deployments, networking, monitoring.",
  },
  {
    group: "GROUP 05 // CLIENT",
    tag: "[SURFACE]",
    title: "Frontend",
    items: "React, Tailwind CSS, Vite",
    focus: "Interfaces for the services above.",
  },
];
