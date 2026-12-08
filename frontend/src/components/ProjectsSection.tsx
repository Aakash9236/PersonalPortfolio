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
    <section id="projects" className="section-shell">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              04 // PRODUCTION CASE STUDIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Shipped <span className="text-aurora-gradient">Engineering Products</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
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
            className="surface-card group relative mb-6 overflow-hidden rounded-3xl border-[var(--accent-primary-border)] p-5 sm:mb-8 sm:p-8 lg:p-10"
          >
            <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-amber)]">
                    <Trophy className="h-3.5 w-3.5" />
                    FLAGSHIP PRODUCTION PROJECT
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {flagship.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[var(--accent-primary)] sm:text-base">
                    {flagship.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{flagship.overview}</p>

                <div className="flex flex-wrap gap-2">
                  {flagship.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="pill-tag rounded-xl px-2.5 py-1 font-mono text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(flagship)}
                    className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold"
                  >
                    <span>Open Full Engineering Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Metrics & Architecture Preview */}
              <div className="min-w-0 space-y-4 lg:col-span-5">
                {flagship.metrics && (
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(flagship.metrics).map(([k, v]) => (
                      <div key={k} className="card-inset min-w-0 rounded-2xl p-3.5 sm:p-4">
                        <div className="truncate font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {k}
                        </div>
                        <div className="mt-1 font-display text-sm font-bold text-[var(--accent-primary)] sm:text-lg">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="code-surface rounded-2xl p-4 font-mono text-[11px] leading-relaxed">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-blue-400">
                    <Layers className="h-3.5 w-3.5" />
                    <span>ARCHITECTURE SNAPSHOT</span>
                  </div>
                  <div className="text-slate-200">{flagship.architecture}</div>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Production Portfolio Grid */}
        <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:gap-6">
          {secondary.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
              whileHover={{ y: -4 }}
              className="surface-card flex flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="sage-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase">
                    <ShieldCheck className="h-3 w-3 text-[var(--accent-primary)]" />
                    {proj.category}
                  </span>
                  <Sparkles className="h-4 w-4 text-[var(--text-muted)]" />
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {proj.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">{proj.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{proj.overview}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 6).map((tech) => (
                    <span key={tech} className="pill-tag rounded-lg px-2.5 py-1 font-mono text-[10px]">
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-80"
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
