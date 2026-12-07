import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { trackEvent } from '../lib/api';
import type { Project } from '../types/portfolio';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const flagship = projects.find((p) => p.featured) || projects[0];
  const secondary = projects.filter((p) => p.id !== flagship?.id);

  const openCaseStudy = (proj: Project) => {
    trackEvent('project_open', '/#projects', proj.slug);
    setSelectedProject(proj);
  };

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              04 // PRODUCTION CASE STUDIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
              Shipped <span className="text-aurora-gradient">Engineering Products</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Deep architectural breakdowns covering problem framing, system design, trade-offs, and production
            outcomes.
          </p>
        </div>

        {/* Flagship Project Spotlight */}
        {flagship && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-card group relative mb-10 overflow-hidden rounded-[2rem] border-indigo-500/30 p-6 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px] transition duration-500 group-hover:bg-indigo-500/25"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-400">
                    <Trophy className="h-3.5 w-3.5" />
                    FLAGSHIP PRODUCTION PROJECT
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {flagship.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold sm:text-4xl">{flagship.title}</h3>
                  <p className="mt-2 text-base font-medium text-cyan-400">{flagship.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{flagship.overview}</p>

                <div className="flex flex-wrap gap-2">
                  {flagship.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(flagship)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
                  >
                    <span>Open Full Engineering Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Metrics & Architecture Preview */}
              <div className="space-y-4 lg:col-span-5">
                {flagship.metrics && (
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(flagship.metrics).map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-black/20 p-4 dark:bg-white/[0.03]"
                      >
                        <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">{k}</div>
                        <div className="mt-1 font-display text-lg font-bold text-cyan-400">{v}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-black/30 p-4 font-mono text-[11px] leading-relaxed text-slate-300">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-indigo-300">
                    <Layers className="h-3.5 w-3.5" />
                    <span>ARCHITECTURE SNAPSHOT</span>
                  </div>
                  {flagship.architecture}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Production Portfolio Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {secondary.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
              whileHover={{ y: -5 }}
              className="surface-card flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-indigo-500/10 px-3 py-1 font-mono text-[10px] uppercase text-indigo-300">
                    <ShieldCheck className="h-3 w-3 text-cyan-400" />
                    {proj.category}
                  </span>
                  <Sparkles className="h-4 w-4 text-[var(--text-muted)]" />
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold">{proj.title}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-400">{proj.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{proj.overview}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 font-mono text-[10px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {proj.techStack.length > 6 && (
                    <span className="rounded-lg px-2 py-1 font-mono text-[10px] text-[var(--text-muted)]">
                      +{proj.techStack.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {proj.features.length} Core Modules
                </span>
                <button
                  type="button"
                  onClick={() => openCaseStudy(proj)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
