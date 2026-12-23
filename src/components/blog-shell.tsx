import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { build } from "@/lib/portfolio-data";
import contact from "@/content/site/contact.json";

/** Header, theme and footer shared by the archive and each post. */
export function BlogShell({
  backTo,
  backLabel,
  children,
}: {
  backTo: "/" | "/blog";
  backLabel: string;
  children: ReactNode;
}) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="blog-page">
      <header className="blog-top">
        <div className="blog-container">
          <Link to={backTo} className="blog-back">
            <ArrowLeft size={14} /> {backLabel}
          </Link>
          <button
            type="button"
            className="blog-theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          >
            THEME: {isDark ? "DARK" : "LIGHT"}
          </button>
        </div>
      </header>

      {children}

      <footer className="blog-footer">
        <div className="blog-container">
          <div className="blog-footer-grid">
            <div>
              <b>01 // COLOPHON</b>
              <p>React, TanStack Start and Tailwind CSS. Prerendered and hosted on GitHub Pages.</p>
            </div>
            <div>
              <b>02 // BUILD</b>
              <p>
                COMMIT: {build.commit}
                <br />
                DATE: {build.date}
              </p>
            </div>
            <div>
              <b>03 // CONTACT &amp; COPYRIGHT</b>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <br />© 2026 Ashmit Aryan. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
