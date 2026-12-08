import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Database, Server, ShieldCheck, Smartphone } from 'lucide-react';

const scenarios = [
  {
    id: 'booking',
    label: 'Sports Booking Checkout',
    latency: '142 ms end-to-end',
    payload: 'POST /api/v1/bookings/lock -> { courtId: "turf-07", ttlSec: 300, payment: "captured" }',
    nodes: [
      { title: 'Flutter', sub: 'Mobile Client', detail: 'Slot grid + Maps SDK', icon: Smartphone },
      { title: 'REST APIs', sub: 'JWT + RBAC', detail: 'Idempotent Gateway', icon: ShieldCheck },
      { title: 'Go Backend', sub: 'Goroutine Pool', detail: 'Slot Lock & Webhook', icon: Server },
      { title: 'PostgreSQL', sub: 'ACID Ledger', detail: 'Unique Constraint Txn', icon: Database },
      { title: 'Firebase', sub: 'FCM Fanout', detail: 'Instant Receipt Push', icon: Bell },
    ],
  },
  {
    id: 'hrms',
    label: 'HRMS Face + Geo Check-In',
    latency: '210 ms verification',
    payload: 'POST /api/v1/attendance/verify -> { faceScore: 0.992, geoFence: "INSIDE_50M" }',
    nodes: [
      { title: 'Flutter', sub: 'Camera + GPS', detail: 'On-device face gate', icon: Smartphone },
      { title: 'REST APIs', sub: 'TLS + RBAC', detail: 'Shift & role check', icon: ShieldCheck },
      { title: 'Go Backend', sub: 'Matcher Service', detail: 'Geo + Face validation', icon: Server },
      { title: 'PostgreSQL', sub: 'Audit Store', detail: 'Immutable shift log', icon: Database },
      { title: 'Firebase', sub: 'Manager Alert', detail: 'Late/Exception alert', icon: Bell },
    ],
  },
  {
    id: 'knpis',
    label: 'KNPIS Attendance Fanout',
    latency: '95 ms batch dispatch',
    payload: 'POST /api/v1/classes/4B/attendance -> { present: 38, absent: 2, fcmQueued: 2 }',
    nodes: [
      { title: 'Flutter', sub: 'Teacher App', detail: 'Batch tap checklist', icon: Smartphone },
      { title: 'REST APIs', sub: 'Faculty RBAC', detail: 'Classroom validation', icon: ShieldCheck },
      { title: 'Go Backend', sub: 'Batch Worker', detail: 'Diff absent students', icon: Server },
      { title: 'PostgreSQL', sub: 'Academic DB', detail: 'Daily register commit', icon: Database },
      { title: 'Firebase', sub: 'Parent Push', detail: 'Instant absent notice', icon: Bell },
    ],
  },
];

export function ArchitectureSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = scenarios[activeIdx];

  return (
    <section id="architecture" className="section-shell">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              05 // SYSTEM ARCHITECTURE
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Live <span className="text-aurora-gradient">Data-Flow Pipeline</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {scenarios.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`min-h-[38px] rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                  i === activeIdx
                    ? 'accent-badge font-semibold shadow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-3xl p-5 sm:p-8 lg:p-10">
          {/* Desktop Horizontal (wide nodes, compact connectors) / Mobile Vertical Animated Pipeline */}
          <div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)_36px_minmax(0,1fr)_36px_minmax(0,1fr)_36px_minmax(0,1fr)]">
            {current.nodes.map((node, index) => {
              const Icon = node.icon;
              return (
                <div key={node.title} className="contents">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="card-inset relative rounded-2xl p-4 text-center sm:p-5"
                  >
                    <div className="accent-badge mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {node.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] font-medium text-[var(--accent-secondary)]">
                      {node.sub}
                    </div>
                    <div className="mt-1.5 text-[11px] text-[var(--text-muted)]">{node.detail}</div>
                  </motion.div>

                  {index < current.nodes.length - 1 && (
                    <div className="relative flex h-8 items-center justify-center lg:h-auto">
                      {/* Animated horizontal connector on desktop, vertical on mobile */}
                      <div className="relative h-7 w-0.5 overflow-hidden rounded-full bg-[var(--border-strong)] lg:h-0.5 lg:w-full">
                        <motion.div
                          animate={{ x: ['-40%', '140%'] }}
                          transition={{
                            duration: 1.4,
                            delay: index * 0.25,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="hidden h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-[var(--accent-secondary)] lg:block"
                        />
                        <motion.div
                          animate={{ y: ['-40%', '140%'] }}
                          transition={{
                            duration: 1.4,
                            delay: index * 0.25,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="h-1/2 w-full rounded-full bg-gradient-to-b from-transparent via-[var(--accent-primary)] to-[var(--accent-secondary)] lg:hidden"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Live Wire Inspector Bar */}
          <div className="code-surface mt-6 flex flex-col justify-between gap-3 rounded-2xl px-4 py-3 font-mono text-xs sm:mt-8 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span className="whitespace-nowrap text-slate-200">{current.payload}</span>
            </div>
            <span className="w-fit shrink-0 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
              {current.latency}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
