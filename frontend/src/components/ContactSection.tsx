import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Copy, Download, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { apiUrl, fetchJson, trackEvent } from '../lib/api';
import { MagneticButton } from './motion/MagneticButton';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText('guptaakash9236@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.message.trim().length < 10) {
      setError('Please include at least 10 characters in your message.');
      return;
    }

    setSubmitting(true);
    try {
      await fetchJson('/api/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      // Fallback to Formspree if the Node backend isn't running
      try {
        const res = await fetch('https://formspree.io/f/mrbeqndw', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to send message right now.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="relative border-t border-[var(--border-subtle)] pb-14 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                08 // LET’S BUILD TOGETHER
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
                Ready for <span className="text-aurora-gradient">Production Impact</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Looking for a Software Development Engineer who owns mobile &amp; backend architecture end-to-end?
                Reach out directly or drop a brief below.
              </p>
            </div>

            <div className="space-y-3">
              <div className="surface-card flex items-center justify-between rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Direct Email</div>
                    <a
                      href="mailto:guptaakash9236@gmail.com"
                      className="text-sm font-medium hover:text-cyan-400"
                    >
                      guptaakash9236@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-xs transition hover:border-cyan-400"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="surface-card flex items-center gap-3 rounded-2xl p-4">
                <Phone className="h-5 w-5 text-indigo-400" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Phone</div>
                  <div className="text-sm font-medium">+91-9236556807</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href="https://linkedin.com/in/aakash-kumar-gupta-720090230"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold transition hover:border-cyan-400/50"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                LinkedIn
              </MagneticButton>

              <MagneticButton
                href="https://github.com/Aakash9236"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold transition hover:border-indigo-400/50"
              >
                <Github className="h-4 w-4 text-indigo-400" />
                GitHub
              </MagneticButton>

              <MagneticButton
                href={apiUrl('/api/resume/download')}
                onClick={() => trackEvent('resume_download', '/contact', 'resume_pdf')}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-xs font-semibold text-white shadow-lg"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </MagneticButton>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400"
                  >
                    <CheckCircle2 className="h-9 w-9" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold">Transmission Received</h3>
                  <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                    Thank you for reaching out. Your inquiry has been logged and I will respond promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-[var(--border-subtle)] px-4 py-2 font-mono text-xs hover:border-cyan-400"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block font-mono text-xs text-[var(--text-muted)]">
                        YOUR NAME *
                      </label>
                      <input
                        id="c-name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Recruiter"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:bg-white/[0.03]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block font-mono text-xs text-[var(--text-muted)]">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:bg-white/[0.03]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block font-mono text-xs text-[var(--text-muted)]">
                        PHONE (OPTIONAL)
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91-..."
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:bg-white/[0.03]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="mb-1.5 block font-mono text-xs text-[var(--text-muted)]">
                        TOPIC / ROLE
                      </label>
                      <input
                        id="c-subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="SDE Opportunity / Architecture"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:bg-white/[0.03]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block font-mono text-xs text-[var(--text-muted)]">
                      MESSAGE *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the engineering team, product, or challenge..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/20 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 dark:bg-white/[0.03]"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/20 transition hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Dispatching...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 font-mono text-xs text-[var(--text-muted)] sm:flex-row">
          <div>© {new Date().getFullYear()} Aakash Kumar Gupta • Crafted as a Full-Stack Engineering Product.</div>
          <div>React • Framer Motion • GSAP • Three.js • Node.js • Prisma • PostgreSQL</div>
        </div>
      </div>
    </footer>
  );
}
