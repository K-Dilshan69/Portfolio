import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FolderGit2,
  Github,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { CERTIFICATES, PROFILE } from "../data/resume";
import { PROJECTS } from "../data/projects";

const CORE_STACK = ["Java", "Python 3", "Networking", "Windows CLI", "SQL"];

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto remains active.
    }
  };

  return (
    <section
      id="overview"
      className="blueprint-grid border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left column: Portfolio Introduction */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-2xs">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-verified)]"
                aria-hidden="true"
              />
              <span>
                Open to IT &amp; Junior Software Opportunities ·{" "}
                {PROFILE.locationShort}
              </span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="font-display mt-3 text-lg font-medium text-[var(--accent-primary)] sm:text-xl">
              {PROFILE.headline} · Software &amp; Systems Builder
            </p>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] shadow-xs transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                Explore Projects
              </a>
              <a
                href="https://github.com/K-Dilshan69"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Github
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right column: Portfolio Highlights Bento Card */}
          <aside
            aria-label="Portfolio highlights"
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-lg shadow-black/20 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    Portfolio Highlights
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    CLI Utilities · Networking · IT Systems
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[var(--accent-verified-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-verified)]">
                VTA 2026
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <a
                href="#projects"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center transition-colors hover:border-[var(--accent-primary)]"
              >
                <p className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                  {PROJECTS.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                  Case Studies
                </p>
              </a>
              <a
                href="#certificates"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center transition-colors hover:border-[var(--accent-primary)]"
              >
                <p className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                  {CERTIFICATES.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                  Certificates
                </p>
              </a>
              <a
                href="#education"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center transition-colors hover:border-[var(--accent-primary)]"
              >
                <p className="font-display text-2xl font-bold text-[var(--accent-verified)]">
                  ICT
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                  VTA Diploma
                </p>
              </a>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Current Program
                  </p>
                  <p className="mt-0.5 font-medium text-[var(--ink-primary)]">
                    Diploma in ICT — Vocational Training Authority (VTA)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Core Focus
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {CORE_STACK.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                  Direct Email
                </p>
                <p className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                  {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-verified)]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
