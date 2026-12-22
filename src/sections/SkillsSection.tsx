import { useState } from "react";
import { Code2, Cpu, Network, Users } from "lucide-react";
import { SKILLS } from "../data/resume";
import type { SkillCategory } from "../types/resume";

type FilterKind = "all" | "technical" | "soft";

const CATEGORY_ICONS: Record<SkillCategory, typeof Code2> = {
  "Programming & Data": Code2,
  "Systems & Hardware": Cpu,
  "Networking & Security": Network,
  "Soft Skills": Users,
};

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterKind>("all");

  const technicalCount = SKILLS.filter((s) => s.kind === "technical").length;
  const softCount = SKILLS.filter((s) => s.kind === "soft").length;

  const filteredSkills =
    filter === "all" ? SKILLS : SKILLS.filter((s) => s.kind === filter);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Technical &amp; Soft Skills
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Foundational capabilities across software development, computer
              hardware, networking, and collaborative problem solving.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by type"
            className="inline-flex w-fit rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
          >
            {(
              [
                { id: "all", label: `All (${SKILLS.length})` },
                { id: "technical", label: `Technical (${technicalCount})` },
                { id: "soft", label: `Soft (${softCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-2xs"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const Icon = CATEGORY_ICONS[skill.category];
            const isTechnical = skill.kind === "technical";
            return (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        isTechnical
                          ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                          : "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 text-base font-semibold text-[var(--ink-primary)]">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {skill.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
