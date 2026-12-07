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
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            03 // PRODUCTION TRACK RECORD
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
            Engineering <span className="text-aurora-gradient">Timeline</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--text-secondary)]">
            Click any milestone to inspect system architecture, engineering ownership, production challenges,
            and measurable business outcomes.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-500/40 before:to-transparent sm:before:left-8">
          {experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Beacon */}
                <span
                  className={`absolute left-2.5 top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:left-[22px] ${
                    isOpen
                      ? 'border-cyan-400 bg-cyan-400/20 shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                      : 'border-indigo-400/50 bg-[var(--bg-elevated)]'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-cyan-400' : 'bg-indigo-400'}`} />
                </span>

                <div className="surface-card overflow-hidden rounded-3xl">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-col justify-between gap-4 p-6 text-left sm:flex-row sm:items-center sm:p-7"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-0.5 font-mono text-[11px] text-indigo-300">
                          <Briefcase className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">{exp.location}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-bold sm:text-2xl">{exp.role}</h3>
                      <div className="mt-1 text-sm font-medium text-cyan-400">{exp.company}</div>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5"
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
                        <div className="space-y-6 border-t border-[var(--border-subtle)] px-6 pb-7 pt-6 sm:px-7">
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{exp.overview}</p>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/15 p-4 dark:bg-white/[0.02]">
                              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
                                <Wrench className="h-3.5 w-3.5" />
                                RESPONSIBILITIES
                              </div>
                              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                                {exp.responsibilities.map((r) => (
                                  <li key={r} className="flex gap-2">
                                    <span className="text-cyan-400">▸</span>
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-4">
                              <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/15 p-4 dark:bg-white/[0.02]">
                                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold text-indigo-400">
                                  <Layers className="h-3.5 w-3.5" />
                                  ARCHITECTURE &amp; CONTRIBUTION
                                </div>
                                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                  {exp.architecture}
                                </p>
                                <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]">
                                  {exp.contribution}
                                </p>
                              </div>

                              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                                <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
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
                            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                              <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-amber-400">
                                <ShieldAlert className="h-3.5 w-3.5" />
                                CHALLENGES
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{exp.challenges}</p>
                            </div>
                            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                              <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
                                <Cpu className="h-3.5 w-3.5" />
                                ENGINEERING SOLUTIONS
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{exp.solutions}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 font-mono text-[11px]"
                              >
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
