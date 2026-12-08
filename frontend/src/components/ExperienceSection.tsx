import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, Cpu, Layers, ShieldAlert, TrendingUp, Wrench } from 'lucide-react';
import type { Experience } from '../types/portfolio';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(experiences[0]?.id || '');

  return (
    <section id="experience" className="section-shell">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              03 // PRODUCTION TRACK RECORD
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Engineering <span className="text-aurora-gradient">Timeline</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Click any milestone to inspect system architecture, engineering ownership, production challenges,
            and measurable business outcomes.
          </p>
        </div>

        <div className="relative space-y-5 before:absolute before:bottom-4 before:left-3 before:top-4 before:w-px before:bg-gradient-to-b before:from-[var(--accent-primary)] before:via-[var(--border-strong)] before:to-transparent sm:space-y-6 sm:before:left-6">
          {experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-14"
              >
                {/* Timeline Beacon */}
                <span
                  className={`absolute left-0.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:left-[14px] sm:top-7 ${
                    isOpen
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpen ? 'bg-[var(--accent-primary)]' : 'bg-[var(--text-muted)]'
                    }`}
                  />
                </span>

                <div className="surface-card overflow-hidden rounded-3xl">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:items-center sm:p-6 lg:p-7"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="accent-badge inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-medium">
                          <Briefcase className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">{exp.location}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl lg:text-2xl">
                        {exp.role}
                      </h3>
                      <div className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                        {exp.company}
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)]"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 border-t border-[var(--border-subtle)] px-5 pb-6 pt-5 sm:px-6 sm:pb-7 sm:pt-6 lg:px-7">
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{exp.overview}</p>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="card-inset rounded-2xl p-4 sm:p-5">
                              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                                <Wrench className="h-3.5 w-3.5" />
                                RESPONSIBILITIES
                              </div>
                              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                                {exp.responsibilities.map((r) => (
                                  <li key={r} className="flex gap-2">
                                    <span className="text-[var(--accent-primary)]">▸</span>
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-col gap-4">
                              <div className="card-inset rounded-2xl p-4 sm:p-5">
                                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                                  <Layers className="h-3.5 w-3.5" />
                                  ARCHITECTURE &amp; CONTRIBUTION
                                </div>
                                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                  {exp.architecture}
                                </p>
                                <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--text-primary)]">
                                  {exp.contribution}
                                </p>
                              </div>

                              <div className="sage-badge rounded-2xl p-4 sm:p-5">
                                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                                  <TrendingUp className="h-3.5 w-3.5" />
                                  BUSINESS IMPACT
                                </div>
                                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                  {exp.businessImpact}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-2xl border border-amber-600/25 bg-amber-500/[0.07] p-4 sm:p-5">
                              <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-amber)]">
                                <ShieldAlert className="h-3.5 w-3.5" />
                                CHALLENGES
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                {exp.challenges}
                              </p>
                            </div>
                            <div className="accent-badge rounded-2xl p-4 sm:p-5">
                              <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                                <Cpu className="h-3.5 w-3.5" />
                                ENGINEERING SOLUTIONS
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                {exp.solutions}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {exp.technologies.map((tech) => (
                              <span key={tech} className="pill-tag rounded-lg px-2.5 py-1 font-mono text-[11px]">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
