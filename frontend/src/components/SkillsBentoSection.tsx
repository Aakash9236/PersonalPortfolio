import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellRing,
  CreditCard,
  Database,
  Lock,
  MapPin,
  ScanFace,
  Server,
  Smartphone,
  Workflow,
} from 'lucide-react';

function FlutterAnimation() {
  const [screen, setScreen] = useState(0);
  const screens = ['Feed', 'Slot', 'Pay'];
  return (
    <div
      onMouseEnter={() => setScreen((s) => (s + 1) % 3)}
      className="code-surface relative flex h-28 items-center justify-center rounded-2xl p-3"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="flex h-[84px] w-16 flex-col justify-between rounded-xl border border-blue-400/40 bg-slate-900 p-1.5 shadow-md"
      >
        <div className="mx-auto h-1 w-5 rounded-full bg-white/25" />
        <motion.div
          key={screen}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-lg bg-blue-500/20 px-1 py-1.5 text-center font-mono text-[9px] text-blue-200"
        >
          {screens[screen]} UI
        </motion.div>
        <div className="flex justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1 w-1 rounded-full ${i === screen ? 'bg-blue-400' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </motion.div>
      <span className="ml-3 font-mono text-[10px] text-slate-300">60 FPS Dart Widgets</span>
    </div>
  );
}

function ReactNativeAnimation() {
  return (
    <div className="code-surface flex h-28 items-center justify-between rounded-2xl px-4">
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-blue-400/50"
      >
        <span className="h-3 w-3 rounded-full bg-blue-400" />
      </motion.div>
      <div className="space-y-1.5 text-right font-mono text-[10px]">
        <div className="rounded bg-blue-500/20 px-2 py-0.5 text-blue-200">iOS Bridge</div>
        <div className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-200">Android JSI</div>
      </div>
    </div>
  );
}

function GoApiFlowAnimation() {
  return (
    <div className="code-surface relative flex h-28 flex-col justify-center gap-2 overflow-hidden rounded-2xl px-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>req</span>
        <span className="text-blue-400">goroutine pool</span>
        <span>200 OK</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
        {[0, 0.7, 1.4].map((delay) => (
          <motion.span
            key={delay}
            animate={{ x: ['-20%', '460%'] }}
            transition={{ duration: 1.8, delay, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 h-2 w-10 rounded-full bg-blue-500"
          />
        ))}
      </div>
      <div className="font-mono text-[10px] text-emerald-400">p99: 14ms • zero alloc hotpath</div>
    </div>
  );
}

function PostgresAnimation() {
  return (
    <div className="code-surface flex h-28 items-center justify-between gap-2 rounded-2xl px-3">
      <div className="w-1/2 rounded-lg border border-blue-400/30 bg-blue-500/10 p-2 font-mono text-[9px] text-slate-200">
        <div className="border-b border-white/10 pb-1 text-blue-400">bookings</div>
        <div className="mt-1">id • slot_ts</div>
      </div>
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="h-0.5 w-8 shrink-0 bg-gradient-to-r from-blue-400 to-emerald-400"
      />
      <div className="w-1/2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-2 font-mono text-[9px] text-slate-200">
        <div className="border-b border-white/10 pb-1 text-emerald-400">payments</div>
        <div className="mt-1">fk_id • ACID</div>
      </div>
    </div>
  );
}

function FirebasePushAnimation() {
  return (
    <div className="code-surface relative flex h-28 flex-col justify-center overflow-hidden rounded-2xl px-3">
      <motion.div
        animate={{ y: [10, 0, 0, -10], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3.4, repeat: Infinity }}
        className="flex items-center gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-2.5"
      >
        <BellRing className="h-4 w-4 shrink-0 text-amber-400" />
        <div className="font-mono text-[10px]">
          <div className="font-semibold text-white">Slot Confirmed • 7:00 PM</div>
          <div className="text-amber-300/90">FCM Topic Dispatched</div>
        </div>
      </motion.div>
    </div>
  );
}

function GoogleMapsAnimation() {
  return (
    <div className="code-surface relative h-28 overflow-hidden rounded-2xl p-3">
      <svg viewBox="0 0 200 90" className="h-full w-full">
        <path
          d="M15 70 Q 65 20, 115 50 T 185 22"
          fill="none"
          stroke="rgba(96,165,250,0.55)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <motion.circle
          r="4"
          fill="#3b82f6"
          animate={{ cx: [15, 70, 125, 185], cy: [70, 35, 50, 22] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
      <div className="absolute bottom-2.5 left-3 flex items-center gap-1 font-mono text-[10px] text-blue-300">
        <MapPin className="h-3 w-3" />
        <span>Geo-Fence &amp; Venue Clusters</span>
      </div>
    </div>
  );
}

function PaymentFlowAnimation() {
  const steps = ['Intent', '3DS', 'Captured'];
  const [step, setStep] = useState(2);
  return (
    <div
      onMouseEnter={() => setStep((s) => (s + 1) % 3)}
      className="code-surface flex h-28 flex-col justify-center gap-3 rounded-2xl px-4"
    >
      <div className="flex items-center justify-between">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <motion.span
              animate={{ scale: i === step ? 1.2 : 1 }}
              className={`h-2.5 w-2.5 rounded-full ${i <= step ? 'bg-emerald-400' : 'bg-white/20'}`}
            />
            <span className="font-mono text-[10px] text-slate-200">{label}</span>
          </div>
        ))}
      </div>
      <div className="font-mono text-[10px] text-emerald-400">HMAC Webhook Verified • Idempotent</div>
    </div>
  );
}

function FaceVerificationAnimation() {
  return (
    <div className="code-surface relative flex h-28 items-center justify-center gap-4 rounded-2xl px-4">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/10">
        <ScanFace className="h-8 w-8 text-blue-400" />
        <motion.div
          animate={{ y: [-24, 24, -24] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-1 h-0.5 bg-emerald-400"
        />
      </div>
      <div className="font-mono text-[10px]">
        <div className="text-emerald-400">Liveness: PASS</div>
        <div className="text-slate-300">Match Score: 99.2%</div>
      </div>
    </div>
  );
}

function RestRbacAnimation() {
  return (
    <div className="code-surface flex h-28 flex-col justify-center gap-2 rounded-2xl px-4 font-mono text-[10px]">
      <div className="flex items-center justify-between text-blue-400">
        <span>JWT + RBAC Guard</span>
        <Lock className="h-3.5 w-3.5 text-emerald-400" />
      </div>
      <div className="grid grid-cols-3 gap-1.5 text-center">
        {['Admin', 'Manager', 'User'].map((role, i) => (
          <motion.div
            key={role}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
            className="rounded border border-white/15 bg-white/5 py-1 text-slate-200"
          >
            {role}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

type SkillCategory = 'all' | 'mobile' | 'backend' | 'integrations';

const categories: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Systems (9)' },
  { id: 'mobile', label: 'Mobile & Frontend' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'integrations', label: 'Integrations & Security' },
];

const bentoCards = [
  {
    title: 'Flutter',
    tag: 'Cross-Platform Mobile',
    category: 'mobile' as const,
    desc: 'Production iOS & Android apps with custom state orchestration, smooth 60 FPS animations, and offline caching.',
    icon: Smartphone,
    renderViz: () => <FlutterAnimation />,
  },
  {
    title: 'Go (Golang)',
    tag: 'Concurrent Backend',
    category: 'backend' as const,
    desc: 'Fast, strongly-typed REST handlers, slot-locking routines, and low-latency API services.',
    icon: Server,
    renderViz: () => <GoApiFlowAnimation />,
  },
  {
    title: 'PostgreSQL',
    tag: 'Relational ACID Store',
    category: 'backend' as const,
    desc: 'Normalized schemas, partial unique constraints, transactional integrity, and indexed reporting.',
    icon: Database,
    renderViz: () => <PostgresAnimation />,
  },
  {
    title: 'React Native & React.js',
    tag: 'Web & Mobile UI',
    category: 'mobile' as const,
    desc: 'Interactive admin consoles, booking portals, and cross-platform native mobile modules.',
    icon: Workflow,
    renderViz: () => <ReactNativeAnimation />,
  },
  {
    title: 'Google Maps Integration',
    tag: 'Spatial Discovery',
    category: 'integrations' as const,
    desc: 'Custom clustered venue pins, radius filtering, and GPS geo-fenced attendance verification.',
    icon: MapPin,
    renderViz: () => <GoogleMapsAnimation />,
  },
  {
    title: 'Payment Gateways',
    tag: 'Checkout & Webhooks',
    category: 'integrations' as const,
    desc: 'Idempotent order creation, UPI/card flows, signature verification, and automated refunds.',
    icon: CreditCard,
    renderViz: () => <PaymentFlowAnimation />,
  },
  {
    title: 'Firebase & FCM Push',
    tag: 'Real-Time Messaging',
    category: 'integrations' as const,
    desc: 'Topic-segmented push notifications for instant booking receipts, attendance, and chapter alerts.',
    icon: BellRing,
    renderViz: () => <FirebasePushAnimation />,
  },
  {
    title: 'Face Detection & Verification',
    tag: 'Biometric Security',
    category: 'integrations' as const,
    desc: 'Guided mobile camera capture paired with facial match scoring for tamper-proof HRMS check-ins.',
    icon: ScanFace,
    renderViz: () => <FaceVerificationAnimation />,
  },
  {
    title: 'Node.js, Express, REST & RBAC',
    tag: 'API & Access Control',
    category: 'backend' as const,
    desc: 'Stateless JWT middleware, multi-tenant role permissions, client delivery, and production support.',
    icon: Lock,
    renderViz: () => <RestRbacAnimation />,
  },
];

export function SkillsBentoSection() {
  const [filter, setFilter] = useState<SkillCategory>('all');

  const visibleCards =
    filter === 'all' ? bentoCards : bentoCards.filter((card) => card.category === filter);

  return (
    <section id="skills" className="section-shell">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              02 // TECHNICAL CAPABILITIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Interactive <span className="text-aurora-gradient">Systems Bento</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Zero static progress bars—every tile demonstrates live production mechanics across mobile, backend,
            spatial, biometric, and payment pipelines.
          </p>
        </div>

        {/* Organized Domain Filter Tabs */}
        <div className="mb-5 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`min-h-[38px] rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? 'accent-badge font-semibold shadow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {visibleCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                whileHover={{ y: -4 }}
                className="surface-card group flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="sage-badge inline-flex items-center gap-2 rounded-xl px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {card.tag}
                    </span>
                  </div>

                  {card.renderViz()}

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{card.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Engineering Delivery Practices Strip */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 font-mono text-xs text-[var(--text-secondary)] lg:flex-row lg:items-center">
          <span className="font-semibold text-[var(--accent-primary)]">PRODUCTION DELIVERY PRACTICES:</span>
          <div className="flex flex-wrap gap-2">
            {[
              'Client Communication',
              'Requirement Gathering',
              'Feature Development',
              'Root-Cause Bug Fixing',
              'Production Support',
            ].map((item) => (
              <span key={item} className="pill-tag rounded-lg px-2.5 py-1 text-[11px] font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
