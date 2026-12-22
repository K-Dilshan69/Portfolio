import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { PROFILE, REFERENCE } from "../data/resume";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links remain active.
    }
  };

  return (
    <section id="contact" className="bg-[var(--bg-canvas)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            Reference &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Available for entry-level IT support, networking, and junior
            software development opportunities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Verified Academic Reference */}
          <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-verified-soft)] text-[var(--accent-verified)]">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Academic Reference
                </p>
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {REFERENCE.name}
                </h3>
              </div>
            </div>

            <div className="mt-4 space-y-1 text-sm text-[var(--ink-secondary)]">
              <p className="font-medium text-[var(--ink-primary)]">
                {REFERENCE.role}
              </p>
              <p>{REFERENCE.organization}</p>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm">
              <a
                href={`tel:${REFERENCE.phone.replace(/[^\d+]/g, "")}`}
                className="flex min-h-[40px] items-center gap-2.5 rounded-lg px-2 text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-canvas)] hover:text-[var(--accent-primary)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="font-mono-data">{REFERENCE.phone}</span>
              </a>
              <a
                href={`mailto:${REFERENCE.email}`}
                className="flex min-h-[40px] items-center gap-2.5 rounded-lg px-2 text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-canvas)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="break-all">{REFERENCE.email}</span>
              </a>
            </div>
          </article>

          {/* Direct Contact Card */}
          <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Direct Contact Details
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Reach out directly by email or phone for interviews, internships,
              or technical support roles.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email")}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {copiedField === "email" ? (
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

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="font-mono-data text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone")}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {copiedField === "phone" ? (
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

              <div className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Address
                  </p>
                  <p className="text-sm font-medium text-[var(--ink-primary)]">
                    {PROFILE.address}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
