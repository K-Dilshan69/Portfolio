import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FolderGit2,
  Github,
  Layers,
  ShieldAlert,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "../data/projects";

type CategoryFilter = "All" | ProjectCaseStudy["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Networking",
  "Security Utility",
  "System Automation",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-data inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              Selected Work &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Hands-on CLI utilities and system automation tools built in Java
              and Python—documented with verified architectures, edge-case
              audits, and execution captures.
            </p>
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-md shadow-black/15 transition-colors hover:border-[var(--border-strong)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open case study for ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-left"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="font-mono-data absolute left-3 top-3 rounded-full border border-[var(--border-strong)] bg-[#09111E]/85 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-primary)] backdrop-blur-xs">
                  {project.category}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--ink-secondary)]">
                  {project.keyFeatures.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-verified)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Read Case Study
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    Code
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono-data text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {selectedProject.category} · Case Study
                </p>
                <h3
                  id="case-study-modal-title"
                  className="font-display mt-0.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-data rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <h4 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <h4 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                <h4 className="font-display flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <Layers
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  Architecture &amp; Execution Flow
                </h4>
                <ol className="mt-3 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {selectedProject.architectureFlow.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono-data mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--accent-primary)]">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <h4 className="font-display flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                    <ShieldAlert
                      className="h-4 w-4 text-[var(--accent-verified)]"
                      aria-hidden="true"
                    />
                    Security &amp; Edge Cases
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.securityAndEdgeCases.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-verified)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <h4 className="font-display flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                    <Wrench
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    Challenges &amp; Fixes
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.challengesAndFixes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                <h4 className="font-display flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <Sparkles
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  Future Improvements
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {selectedProject.futureImprovements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
