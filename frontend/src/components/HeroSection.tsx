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

const proofMetrics = [
  { value: '5+', label: 'Live Platforms' },
  { value: '1+ Yr', label: 'Production SDE' },
  { value: '4 Domains', label: 'Sports · EdTech · HR · PropTech' },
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
      className="relative flex min-h-screen items-center overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-28 lg:pt-32"
    >
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      <div className="section-container relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Engineering Identity & CTAs */}
        <div className="min-w-0 space-y-6 sm:space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sage-badge inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full px-3.5 py-1.5 sm:px-4"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-wide sm:text-xs">
              1+ YRS PRODUCTION SDE • AVAILABLE FOR HIGH-IMPACT ROLES
            </span>
          </motion.div>

          <div className="space-y-3.5">
            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]">
              <TextReveal text="Engineering" />{' '}
              <span className="text-aurora-gradient">
                <TextReveal text="Production" delay={0.14} />
              </span>{' '}
              <br className="hidden sm:block" />
              <TextReveal text="Mobile & Cloud Systems." delay={0.25} />
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="flex min-h-[2.25rem] flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                ~/aakash-gupta $
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: 12, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -12, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
            className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-lg"
          >
            I’m <strong className="font-semibold text-[var(--text-primary)]">Aakash Kumar Gupta</strong>. I
            architect and ship full-cycle production software—from{' '}
            <span className="font-semibold text-[var(--accent-primary)]">Flutter</span> &amp;{' '}
            <span className="font-semibold text-[var(--accent-secondary)]">React Native</span> mobile ecosystems
            to resilient{' '}
            <span className="font-semibold text-[var(--text-primary)]">Go / Node.js / PostgreSQL</span> backends
            with real-time maps, biometric face verification, and payment pipelines.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              onClick={onExploreProjects}
              className="btn-primary group inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold sm:px-6 sm:py-3.5"
            >
              <span>Inspect Case Studies</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={onContact}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] sm:py-3.5"
            >
              <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Start a Conversation</span>
            </MagneticButton>

            <MagneticButton
              href={apiUrl('/api/resume/download')}
              onClick={() => trackEvent('resume_download', '/hero', 'resume_pdf')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:py-3.5"
            >
              <Download className="h-4 w-4 text-[var(--accent-secondary)]" />
              <span>Resume.pdf</span>
            </MagneticButton>
          </motion.div>

          {/* Organized Social & Quick Proof Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4"
          >
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-sm">
                <img
                  src="/MyPhoto.jpg"
                  alt="Aakash Kumar Gupta"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <a
                href="https://github.com/Aakash9236"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/aakash-kumar-gupta-720090230"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent-secondary)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <div className="hidden h-5 w-px bg-[var(--border-subtle)] sm:block" />

            <div className="flex flex-wrap items-center gap-2">
              {proofMetrics.map((m) => (
                <div
                  key={m.label}
                  className="pill-tag inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 font-mono text-[11px]"
                >
                  <span className="font-semibold text-[var(--accent-primary)]">{m.value}</span>
                  <span className="text-[var(--text-muted)]">{m.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Flagship Device & Telemetry Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 lg:col-span-5"
        >
          {/* Floating Tech Badges */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -left-4 top-8 z-20 hidden rounded-xl px-3 py-2 font-mono text-[11px] text-[var(--text-primary)] lg:flex lg:items-center lg:gap-2"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span>Flutter + Go API</span>
          </motion.div>

          <motion.div
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -right-2 bottom-16 z-20 hidden rounded-xl px-3 py-2 font-mono text-[11px] text-[var(--text-primary)] xl:-right-4 lg:flex lg:items-center lg:gap-2"
          >
            <Shield className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>RBAC + Atomic Lock</span>
          </motion.div>

          {/* Interactive Sports Booking Flagship Card */}
          <div className="surface-card relative mx-auto w-full max-w-[410px] overflow-hidden rounded-3xl p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-[var(--accent-primary)]" />
                <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Sports Booking Engine
                </span>
              </div>
              <span className="sage-badge rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                FLAGSHIP LIVE
              </span>
            </div>

            {/* Interactive Map Venue Header */}
            <div className="code-surface relative mb-4 overflow-hidden rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-blue-400">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">2.4 km • Turf Arena Alpha</span>
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-white">
                    7-a-Side FIFA Pro Turf
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-white/10 px-2 py-1 font-mono text-xs font-semibold text-amber-300">
                  ₹1,400/hr
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-300">
                <span className="rounded bg-white/10 px-2 py-0.5">Floodlights</span>
                <span className="rounded bg-white/10 px-2 py-0.5">UPI / Cards</span>
                <span className="rounded bg-white/10 px-2 py-0.5">Instant FCM</span>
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
                      className={`min-h-[40px] rounded-xl border px-1.5 py-2 font-mono text-[11px] transition sm:px-2 sm:text-xs ${
                        isBooked
                          ? 'cursor-not-allowed border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] line-through opacity-55'
                          : isSelected
                          ? 'accent-badge font-semibold shadow-sm'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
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
              className="btn-primary flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold"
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
            <div className="code-surface mt-4 rounded-xl p-3 font-mono text-[11px] leading-relaxed">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-slate-400">
                <Terminal className="h-3 w-3 text-blue-400" />
                <span>slot_lock.go // atomic reservation</span>
              </div>
              <pre className="overflow-x-auto text-[10px] text-slate-200">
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
