import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Github,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { apiUrl } from '../lib/api';
import type { Project } from '../types/portfolio';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

function InteractiveMockupCanvas({ code }: { code: string }) {
  if (code.startsWith('http') || code.startsWith('/uploads/')) {
    return (
      <img
        src={apiUrl(code)}
        alt="Project screenshot"
        className="h-52 w-full rounded-2xl border border-[var(--border-subtle)] object-cover sm:h-64"
      />
    );
  }

  return (
    <div className="code-surface relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:h-64 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-blue-400 sm:text-[11px]">
        <span>INTERACTIVE MODULE // {code.replace('mockup://', '').replace('demo://', '').toUpperCase()}</span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">PRODUCTION UI</span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-2.5 sm:gap-3">
        {[1, 2, 3].map((item) => (
          <motion.div
            key={item}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.6, delay: item * 0.25, repeat: Infinity }}
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 sm:p-3"
          >
            <div className="h-2 w-8 rounded bg-blue-400/70 sm:w-10" />
            <div className="mt-2 h-2 w-12 rounded bg-white/25 sm:w-16" />
            <div className="mt-3 h-5 rounded-lg bg-blue-500/25 sm:h-6" />
          </motion.div>
        ))}
      </div>
      <div className="font-mono text-[10px] text-slate-400">
        Upload real screenshots or walkthrough MP4 videos anytime via the Admin CMS (/admin).
      </div>
    </div>
  );
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'challenges' | 'media'>('overview');
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);

  useEffect(() => {
    setActiveTab('overview');
    setSelectedMediaIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const mediaList = project ? [...project.screenshots, ...project.videos] : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sage-badge rounded-full px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-amber-600/30 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-amber)]">
                      FLAGSHIP CASE STUDY
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)] transition hover:border-[var(--accent-rose)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Metrics Bar */}
            {project.metrics && Object.keys(project.metrics).length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Object.entries(project.metrics).map(([k, v]) => (
                  <div key={k} className="card-inset min-w-0 rounded-2xl p-3">
                    <div className="truncate font-mono text-[10px] uppercase text-[var(--text-muted)]">{k}</div>
                    <div className="mt-1 font-display text-sm font-bold text-[var(--accent-primary)]">{v}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Tabs */}
            <div className="mt-6 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
              {[
                { id: 'overview', label: 'Overview & Problem/Solution' },
                { id: 'architecture', label: 'Architecture & Contributions' },
                { id: 'challenges', label: 'Challenges & Lessons' },
                { id: 'media', label: `Gallery & Video (${mediaList.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition ${
                    activeTab === t.id
                      ? 'btn-primary'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab Body */}
            <div className="mt-6 space-y-6">
              {activeTab === 'overview' && (
                <>
                  <div>
                    <h4 className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-primary)]">
                      <Compass className="h-4 w-4" /> Overview
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.overview}</p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-rose-600/25 bg-rose-500/[0.06] p-4">
                      <h4 className="mb-2 font-mono text-xs font-semibold uppercase text-[var(--accent-rose)]">
                        Problem Statement
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="sage-badge rounded-2xl p-4">
                      <h4 className="mb-2 font-mono text-xs font-semibold uppercase text-[var(--accent-emerald)]">
                        Engineered Solution
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{project.solution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase text-[var(--accent-secondary)]">
                      Key Features Shipped
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="card-inset flex items-start gap-2.5 rounded-xl p-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'architecture' && (
                <>
                  <div className="accent-badge rounded-2xl p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-primary)]">
                      <Layers className="h-4 w-4" /> System Architecture
                    </h4>
                    <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                      {project.architecture}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-secondary)]">
                      <Code2 className="h-4 w-4" /> My Direct Engineering Contributions
                    </h4>
                    <ul className="space-y-2.5">
                      {project.contributions.map((c, idx) => (
                        <li
                          key={c}
                          className="card-inset flex items-start gap-3 rounded-xl p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="font-mono font-semibold text-[var(--accent-primary)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2.5 font-mono text-xs uppercase text-[var(--text-muted)]">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="pill-tag rounded-xl px-3 py-1 font-mono text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-amber-600/25 bg-amber-500/[0.07] p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-amber)]">
                      <AlertTriangle className="h-4 w-4" /> Production Challenges
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.challenges.map((ch) => (
                        <li key={ch} className="flex gap-2">
                          <span className="text-[var(--accent-amber)]">•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sage-badge rounded-2xl p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-secondary)]">
                      <Lightbulb className="h-4 w-4" /> Lessons Learned
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.lessonsLearned.map((l) => (
                        <li key={l} className="flex gap-2">
                          <span className="text-[var(--accent-secondary)]">•</span>
                          <span>{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="accent-badge rounded-2xl p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--accent-primary)]">
                      <Sparkles className="h-4 w-4" /> Future Improvements
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.futureImprovements.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-[var(--accent-primary)]">→</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'media' && (
                <div className="space-y-4">
                  {mediaList.length > 0 ? (
                    <>
                      {mediaList[selectedMediaIdx]?.match(/\.(mp4|webm|mov)$/i) ? (
                        <video
                          controls
                          src={apiUrl(mediaList[selectedMediaIdx])}
                          className="h-52 w-full rounded-2xl border border-[var(--border-subtle)] bg-black object-contain sm:h-64"
                        />
                      ) : (
                        <InteractiveMockupCanvas code={mediaList[selectedMediaIdx] || 'mockup://preview'} />
                      )}

                      <div className="flex flex-wrap gap-2">
                        {mediaList.map((item, idx) => (
                          <button
                            key={`${item}-${idx}`}
                            type="button"
                            onClick={() => setSelectedMediaIdx(idx)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                              selectedMediaIdx === idx
                                ? 'accent-badge font-medium'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)]'
                            }`}
                          >
                            {item.startsWith('demo://') || item.match(/\.(mp4|webm|mov)$/i) ? (
                              <Play className="h-3 w-3" />
                            ) : null}
                            <span>Asset #{idx + 1}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <InteractiveMockupCanvas code={`mockup://${project.slug}`} />
                  )}
                </div>
              )}
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  <Github className="h-4 w-4" />
                  <span>Source / Profile</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <span>Explore Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
