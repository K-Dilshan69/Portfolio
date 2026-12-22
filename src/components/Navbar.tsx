import { useState } from "react";
import { Github, Mail, Menu, X } from "lucide-react";
import { PROFILE } from "../data/resume";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#09111E]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-primary)]"
        >
          <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-sm font-bold tracking-tight text-[var(--accent-on-primary)]">
            {PROFILE.monogram}
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            {PROFILE.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/K-Dilshan69"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-on-primary)] shadow-xs transition-colors hover:bg-[var(--accent-primary-hover)] sm:inline-flex"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Hire / Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://github.com/K-Dilshan69"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm font-semibold text-[var(--ink-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Profile
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-on-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
