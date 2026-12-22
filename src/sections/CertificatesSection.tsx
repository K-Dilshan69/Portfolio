import { Award, BarChart3, Code2, Database, ShieldCheck } from "lucide-react";
import { CERTIFICATES } from "../data/resume";
import type { CertificateEntry } from "../types/resume";

const DOMAIN_ICONS: Record<CertificateEntry["domain"], typeof ShieldCheck> = {
  Cybersecurity: ShieldCheck,
  Programming: Code2,
  "Data Science": BarChart3,
  "Information Management": Database,
};

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Certificates &amp; Additional Qualifications
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Verified coursework in cybersecurity, Python programming, data
              science, and structured information management.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)]">
            <Award className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            {CERTIFICATES.length} Credentials
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CERTIFICATES.map((cert) => {
            const Icon = DOMAIN_ICONS[cert.domain];
            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 transition-colors hover:border-[var(--accent-primary)]/40 hover:bg-[var(--bg-subtle)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-data rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-bold leading-snug text-[var(--ink-primary)]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <span className="font-semibold text-[var(--ink-secondary)]">
                    {cert.issuer}
                  </span>
                  <span className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 font-medium text-[var(--ink-muted)] border border-[var(--border-subtle)]">
                    {cert.domain}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
