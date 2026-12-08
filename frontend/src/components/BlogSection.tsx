import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Clock, X } from 'lucide-react';
import type { BlogPost } from '../types/portfolio';

interface BlogSectionProps {
  blogs: BlogPost[];
}

export function BlogSection({ blogs }: BlogSectionProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  if (!blogs.length) return null;

  return (
    <section id="notes" className="section-shell">
      <div className="section-container">
        <div className="section-header">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              07 // ENGINEERING NOTES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Architecture <span className="text-aurora-gradient">Write-Ups</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Deep dives managed dynamically from the Admin CMS covering slot locking, biometric verification, and
            production lessons.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {blogs.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setActivePost(post)}
              className="surface-card flex cursor-pointer flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-1 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    ENGINEERING NOTE
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{post.excerpt}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="pill-tag rounded-lg px-2.5 py-0.5 font-mono text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                    {activePost.readTime}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {activePost.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)] transition hover:border-[var(--accent-rose)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)]">
                {activePost.content}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
