import { useState } from "react";
import { ChevronDown, ChevronUp, GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/resume";

export function EducationSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "al-2025": true,
    "ol-2022": false,
  });

  const toggleSubjects = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Education &amp; Academic Record
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Academic progression from Ordinary Level foundations through A/L
            Technology Stream into vocational ICT training.
          </p>
        </div>

        <ol className="relative mt-10 space-y-6 border-l-2 border-[var(--border-subtle)] pl-6 sm:pl-8">
          {EDUCATION.map((entry) => {
            const hasSubjects = Boolean(entry.subjects && entry.subjects.length > 0);
            const isExpanded = Boolean(expandedIds[entry.id]);

            return (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[var(--bg-canvas)] sm:-left-[41px] ${
                    entry.status === "Currently Following"
                      ? "border-[var(--accent-verified)]"
                      : "border-[var(--accent-primary)]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      entry.status === "Currently Following"
                        ? "bg-[var(--accent-verified)]"
                        : "bg-[var(--accent-primary)]"
                    }`}
                  />
                </span>

                <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-data rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                          {entry.year}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            entry.status === "Currently Following"
                              ? "bg-[var(--accent-verified-soft)] text-[var(--accent-verified)]"
                              : "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                        {entry.title}
                        {entry.stream ? ` — ${entry.stream}` : ""}
                      </h3>

                      {entry.institution && (
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--ink-secondary)]">
                          <GraduationCap
                            className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          {entry.institution}
                        </p>
                      )}
                    </div>

                    {hasSubjects && (
                      <button
                        type="button"
                        onClick={() => toggleSubjects(entry.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                      >
                        {isExpanded ? "Hide Results" : `View ${entry.subjects?.length} Subjects`}
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>

                  {hasSubjects && isExpanded && (
                    <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2 lg:grid-cols-3">
                      {entry.subjects?.map((item) => (
                        <div
                          key={item.subject}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                        >
                          <span className="text-sm text-[var(--ink-primary)]">
                            {item.subject}
                          </span>
                          <span
                            className={`font-mono-data inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                              item.grade === "A"
                                ? "bg-[var(--accent-verified-soft)] text-[var(--accent-verified)]"
                                : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-subtle)]"
                            }`}
                          >
                            {item.grade}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
