import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  MapPin,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { apiUrl, trackEvent } from '../lib/api';
import { MagneticButton } from './motion/MagneticButton';
import { TextReveal } from './motion/TextReveal';

const HeroScene3D = lazy(() =>
  import('./motion/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

interface HeroSectionProps {
  onExploreProjects: () => void;
  onContact: () => void;
}

const roles = [
  'Software Development Engineer',
  'Flutter & React Native Architect',
  'Go & Node.js Backend Engineer',
  'Production Systems Builder',
];

const demoSlots = [
  { id: '18:00', label: '06:00 PM', status: 'booked' },
  { id: '19:00', label: '07:00 PM', status: 'available' },
  { id: '20:00', label: '08:00 PM', status: 'available' },
];

export function HeroSection({ onExploreProjects, onContact }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState('19:00');
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 lg:pt-32"
    >
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Engineering Identity & CTAs */}
        <div className="space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wide text-indigo-300 dark:text-indigo-200">
              1+ YRS PRODUCTION SDE • AVAILABLE FOR HIGH-IMPACT ROLES
            </span>
          </motion.div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-[4.25rem]">
              <TextReveal text="Engineering" />{' '}
              <span className="text-aurora-gradient">
                <TextReveal text="Production" delay={0.14} />
              </span>{' '}
              <br className="hidden sm:block" />
              <TextReveal text="Mobile & Cloud Systems." delay={0.25} />
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="flex h-9 items-center gap-3 overflow-hidden">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                ~/aakash-gupta $
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: 18, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -18, opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-sm font-semibold text-[var(--text-primary)] sm:text-base"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            I’m <strong className="font-semibold text-[var(--text-primary)]">Aakash Kumar Gupta</strong>. I
            architect and ship full-cycle production software—from <span className="text-cyan-400">Flutter</span> &amp;{' '}
            <span className="text-indigo-400">React Native</span> mobile ecosystems to resilient{' '}
            <span className="text-purple-400">Go / Node.js / PostgreSQL</span> backends with real-time maps,
            biometric face verification, and payment pipelines.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition hover:shadow-indigo-500/40"
            >
              <span>Inspect Case Studies</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={onContact}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition hover:border-cyan-400/50"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span>Start a Conversation</span>
            </MagneticButton>

            <MagneticButton
              href={apiUrl('/api/resume/download')}
              onClick={() => trackEvent('resume_download', '/hero', 'resume_pdf')}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-transparent px-4 py-3.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-indigo-400/40 hover:text-[var(--text-primary)]"
            >
              <Download className="h-4 w-4 text-indigo-400" />
              <span>Resume.pdf</span>
            </MagneticButton>
          </motion.div>

          {/* Social & Quick Production Proof Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap items-center gap-6 pt-3 text-xs text-[var(--text-muted)]"
          >
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Aakash9236"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-indigo-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/aakash-kumar-gupta-720090230"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <div className="h-5 w-px bg-[var(--border-subtle)]" />

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
              <span>5+ Production Platforms</span>
              <span className="text-indigo-400">•</span>
              <span>SportsTech • EdTech • HRMS • PropTech</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Flagship Device & Telemetry Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Floating Tech Badges */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -left-4 top-8 z-20 hidden rounded-xl px-3 py-2 font-mono text-[11px] sm:flex sm:items-center sm:gap-2"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span>Flutter + Go API</span>
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -right-3 bottom-16 z-20 hidden rounded-xl px-3 py-2 font-mono text-[11px] sm:flex sm:items-center sm:gap-2"
          >
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            <span>RBAC + Atomic Lock</span>
          </motion.div>

          {/* Interactive Sports Booking Flagship Phone + Backend Console */}
          <div className="surface-card relative mx-auto max-w-[400px] overflow-hidden rounded-[2rem] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-cyan-400" />
                <span className="font-display text-sm font-semibold">Sports Booking Engine</span>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                FLAGSHIP LIVE
              </span>
            </div>

            {/* Interactive Map Venue Header */}
            <div className="relative mb-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-indigo-950/80 via-slate-900 to-cyan-950/60 p-4 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-300">
                    <MapPin className="h-3 w-3" />
                    <span>2.4 km • Turf Arena Alpha</span>
                  </div>
                  <div className="mt-1 font-display text-base font-bold">7-a-Side FIFA Pro Turf</div>
                </div>
                <span className="rounded-lg bg-white/10 px-2 py-1 font-mono text-xs font-semibold text-amber-300">
                  ₹1,400/hr
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-slate-300">
                <span className="rounded bg-white/10 px-1.5 py-0.5">Floodlights</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">UPI / Cards</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">Instant FCM</span>
              </div>
            </div>

            {/* Interactive Slot Selector */}
            <div className="mb-4 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                <span>SELECT EVENING SLOT</span>
                <span>TXN LOCK: 05:00</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {demoSlots.map((slot) => {
                  const isBooked = slot.status === 'booked';
                  const isSelected = selectedSlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={isBooked}
                      onClick={() => {
                        setSelectedSlot(slot.id);
                        setLocked(false);
                      }}
                      className={`rounded-xl border px-2 py-2.5 font-mono text-xs transition ${
                        isBooked
                          ? 'cursor-not-allowed border-white/5 bg-white/5 text-slate-500 line-through'
                          : isSelected
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300 shadow-lg shadow-cyan-500/10'
                          : 'border-[var(--border-subtle)] hover:border-indigo-400/50'
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLocked((prev) => !prev)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              {locked ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Slot {selectedSlot} Locked in PostgreSQL!</span>
                </>
              ) : (
                <span>Simulate Atomic Slot Lock ({selectedSlot})</span>
              )}
            </button>

            {/* Live Code Telemetry Snippet */}
            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-slate-300">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-slate-400">
                <Terminal className="h-3 w-3 text-indigo-400" />
                <span>slot_lock.go // atomic reservation</span>
              </div>
              <pre className="overflow-x-auto text-[10px] text-cyan-300">
{`tx.Exec("INSERT INTO slot_locks (court_id, slot, ttl)
  VALUES ($1, $2, NOW() + '5 min')
  ON CONFLICT DO NOTHING") // status: ${locked ? 'LOCKED' : 'READY'}`}
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
