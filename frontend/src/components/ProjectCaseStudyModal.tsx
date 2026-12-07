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
        className="h-64 w-full rounded-2xl border border-[var(--border-subtle)] object-cover"
      />
    );
  }

  return (
    <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-indigo-950/90 via-slate-900 to-cyan-950/80 p-5 text-white">
      <div className="flex items-center justify-between font-mono text-[11px] text-cyan-300">
        <span>INTERACTIVE MODULE // {code.replace('mockup://', '').replace('demo://', '').toUpperCase()}</span>
        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">PRODUCTION UI</span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-3">
        {[1, 2, 3].map((item) => (
          <motion.div
            key={item}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.6, delay: item * 0.25, repeat: Infinity }}
            className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
          >
            <div className="h-2 w-10 rounded bg-cyan-400/70" />
            <div className="mt-2 h-2 w-16 rounded bg-white/30" />
            <div className="mt-3 h-6 rounded-lg bg-indigo-500/30" />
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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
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
            className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                      FLAGSHIP CASE STUDY
                    </span>
                  )}
                </div>
                <h3 id="case-study-title" className="mt-2.5 font-display text-2xl font-bold sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:border-rose-400/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Metrics Bar */}
            {project.metrics && Object.keys(project.metrics).length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Object.entries(project.metrics).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-3"
                  >
                    <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">{k}</div>
                    <div className="mt-1 font-display text-sm font-bold text-cyan-400">{v}</div>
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
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs transition ${
                    activeTab === t.id
                      ? 'bg-indigo-600 text-white'
                      : 'border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] hover:text-white'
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
                    <h4 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase text-cyan-400">
                      <Compass className="h-4 w-4" /> Overview
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.overview}</p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
                      <h4 className="mb-2 font-mono text-xs font-semibold uppercase text-rose-400">
                        Problem Statement
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                      <h4 className="mb-2 font-mono text-xs font-semibold uppercase text-emerald-400">
                        Engineered Solution
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{project.solution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-mono text-xs uppercase text-indigo-400">Key Features Shipped</h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] p-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'architecture' && (
                <>
                  <div className="rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase text-cyan-400">
                      <Layers className="h-4 w-4" /> System Architecture
                    </h4>
                    <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                      {project.architecture}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-indigo-400">
                      <Code2 className="h-4 w-4" /> My Direct Engineering Contributions
                    </h4>
                    <ul className="space-y-2.5">
                      {project.contributions.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] p-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="font-mono text-cyan-400">01</span>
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
                        <span
                          key={tech}
                          className="rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3 py-1 font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-amber-400">
                      <AlertTriangle className="h-4 w-4" /> Production Challenges
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.challenges.map((ch) => (
                        <li key={ch} className="flex gap-2">
                          <span className="text-amber-400">•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-indigo-400">
                      <Lightbulb className="h-4 w-4" /> Lessons Learned
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.lessonsLearned.map((l) => (
                        <li key={l} className="flex gap-2">
                          <span className="text-indigo-400">•</span>
                          <span>{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-cyan-400">
                      <Sparkles className="h-4 w-4" /> Future Improvements
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.futureImprovements.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-cyan-400">→</span>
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
                          className="h-64 w-full rounded-2xl border border-[var(--border-subtle)] bg-black object-contain"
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
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs ${
                              selectedMediaIdx === idx
                                ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                                : 'border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)]'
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold transition hover:border-indigo-400"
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
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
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
