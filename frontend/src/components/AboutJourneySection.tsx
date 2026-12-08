import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Cpu, GraduationCap, Layers, MapPin, Rocket } from 'lucide-react';

const milestones = [
  {
    year: '2021 — 2023',
    phase: 'CS Core & Native Android',
    title: 'Systems Thinking & Mobile Foundations',
    icon: Code2,
    highlights: [
      'B.Tech CSE at Dronacharya Group Of Institutions (SGPA 7.64/10.0)',
      'Mastered Java, Kotlin, SQL, Data Structures & Android RecyclerView/CardView UIs',
      'Shipped foundational mobile apps with public REST API integrations',
    ],
    stack: ['Java', 'Kotlin', 'XML', 'SQL', 'Firebase'],
  },
  {
    year: '2023 — 2024',
    phase: 'Cross-Platform & Full-Stack Expansion',
    title: 'Flutter, React.js & Backend Architecture',
    icon: Layers,
    highlights: [
      'Adopted Flutter & React Native for single-codebase iOS/Android velocity',
      'Built React.js admin dashboards backed by Node.js, Express.js & PostgreSQL',
      'Implemented JWT authentication, RBAC permissions & cloud notifications',
    ],
    stack: ['Flutter', 'React Native', 'React.js', 'Node.js', 'PostgreSQL'],
  },
  {
    year: '2025 — Present',
    phase: 'Production Software Development Engineer',
    title: 'Shipping Multi-Domain Production Platforms',
    icon: Rocket,
    highlights: [
      '1+ years production SDE delivering Sports Booking Platform, KNPIS, HRMS, Rotary Club & HomeHive',
      'Integrated Payment Gateways, Google Maps SDK, Biometric Face Verification & Go APIs',
      'Direct client communication, requirement gathering, bug fixing & live production support',
    ],
    stack: ['Go', 'Flutter', 'PostgreSQL', 'Google Maps', 'Face Verification', 'Payments'],
  },
];

const stats = [
  { label: 'Production Exp', value: '1+ Years' },
  { label: 'Live Platforms', value: '5+ Apps' },
  { label: 'Core Domains', value: 'Sports · EdTech · HR' },
  { label: 'Location', value: 'Greater Noida, IN' },
];

export function AboutJourneySection() {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              01 // ENGINEERING JOURNEY
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              From CS Foundations to <span className="text-aurora-gradient">Production Scale</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            An interactive timeline of how my stack evolved from native Android fundamentals into full-stack
            cross-platform systems running in production.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity Card with Photo, Organized Stats & Academic Pedigree */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="surface-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-4"
          >
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-md sm:h-24 sm:w-24">
                  <img
                    src="/MyPhoto.jpg"
                    alt="Aakash Kumar Gupta"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    Aakash Kumar Gupta
                  </h3>
                  <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                    Software Development Engineer
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                    <span className="truncate">Greater Noida, U.P, India</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="card-inset flex min-w-0 flex-col justify-between rounded-2xl p-3.5">
                    <div className="truncate font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {s.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Academic Pedigree */}
            <div className="card-inset mt-6 rounded-2xl p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC CREDENTIALS</span>
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[var(--text-primary)]">B.Tech Computer Science</span>
                  <span className="shrink-0 font-mono font-semibold text-[var(--accent-secondary)]">
                    7.64 SGPA
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Dronacharya Group Of Institutions • 2021–2025
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  <span>Class XII: 76.8% (2019)</span>
                  <span>Class X: 84.83% (2017)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Evolution Milestones */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-3">
              {milestones.map((m, idx) => {
                const Icon = m.icon;
                const active = activeIdx === idx;
                return (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'accent-badge shadow-sm'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon
                        className={`h-5 w-5 ${
                          active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                        }`}
                      />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{m.year}</span>
                    </div>
                    <div className="mt-3 font-display text-sm font-bold text-[var(--text-primary)]">
                      {m.phase}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail Canvas */}
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="surface-card flex flex-1 flex-col justify-between rounded-3xl p-5 sm:p-7 lg:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                      {milestones[activeIdx].year}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {milestones[activeIdx].title}
                    </h3>
                  </div>
                  <span className="sage-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium">
                    <Award className="h-3.5 w-3.5" />
                    Milestone {activeIdx + 1} / {milestones.length}
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {milestones[activeIdx].highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Cpu className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
                {milestones[activeIdx].stack.map((tech) => (
                  <span
                    key={tech}
                    className="pill-tag rounded-xl px-3 py-1 font-mono text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
