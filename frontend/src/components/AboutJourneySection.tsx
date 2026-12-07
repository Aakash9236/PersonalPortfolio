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
  { label: 'Production Experience', value: '1+ Years' },
  { label: 'Live Platforms Shipped', value: '5+ Apps' },
  { label: 'Core Domains', value: 'Sports • EdTech • HR' },
  { label: 'Location', value: 'Greater Noida, IN' },
];

export function AboutJourneySection() {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              01 // ENGINEERING JOURNEY
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
              From CS Foundations to <span className="text-aurora-gradient">Production Scale</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            An interactive timeline of how my stack evolved from native Android fundamentals into full-stack
            cross-platform systems running in production.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Identity Card with Photo & Live Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="surface-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-indigo-400/40 shadow-lg">
                  <img
                    src="/MyPhoto.jpg"
                    alt="Aakash Kumar Gupta"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Aakash Kumar Gupta</h3>
                  <p className="font-mono text-xs text-cyan-400">Software Development Engineer</p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Greater Noida, U.P, India</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-black/15 p-3 dark:bg-white/[0.03]"
                  >
                    <div className="font-display text-base font-bold text-[var(--text-primary)]">{s.value}</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Academic Pedigree */}
            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-indigo-500/5 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-indigo-400">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC CREDENTIALS</span>
              </div>
              <div className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[var(--text-primary)]">B.Tech Computer Science</span>
                  <span className="font-mono text-cyan-400">7.64 SGPA</span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Dronacharya Group Of Institutions • 2021–2025
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] text-[var(--text-muted)]">
                  <span>XII: 76.8% (2019)</span>
                  <span>X: 84.83% (2017)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Evolution Milestones */}
          <div className="space-y-4 lg:col-span-8">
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
                        ? 'border-cyan-400/60 bg-gradient-to-br from-indigo-500/15 to-cyan-500/10 shadow-lg'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`h-5 w-5 ${active ? 'text-cyan-400' : 'text-[var(--text-muted)]'}`} />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{m.year}</span>
                    </div>
                    <div className="mt-3 font-display text-sm font-bold">{m.phase}</div>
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
              className="surface-card rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span className="font-mono text-xs text-cyan-400">{milestones[activeIdx].year}</span>
                  <h3 className="mt-1 font-display text-2xl font-bold">{milestones[activeIdx].title}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                  <Award className="h-3.5 w-3.5" />
                  Milestone {activeIdx + 1} / {milestones.length}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {milestones[activeIdx].highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <Cpu className="mt-1 h-4 w-4 shrink-0 text-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {milestones[activeIdx].stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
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
