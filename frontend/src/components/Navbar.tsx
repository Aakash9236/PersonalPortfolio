import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import { apiUrl, trackEvent } from '../lib/api';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'hero', label: 'Overview' },
  { id: 'about', label: 'Journey' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled ? 'glass-panel' : 'border border-transparent bg-transparent'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="group flex shrink-0 items-center gap-2.5 text-left"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--btn-bg)] font-display text-sm font-bold text-white shadow-sm">
            AK
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-base)] bg-[var(--accent-emerald)]" />
          </span>
          <div className="hidden sm:block">
            <div className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              Aakash Gupta
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
              SDE // Production
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors xl:px-3 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="accent-badge absolute inset-0 -z-10 rounded-xl"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={apiUrl('/api/resume/download')}
            onClick={() => trackEvent('resume_download', '/navbar', 'resume_pdf')}
            className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Resume</span>
          </a>

          <Link
            to="/admin"
            title="Admin CMS & Analytics"
            className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] md:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>CMS</span>
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-amber)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent-primary)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                    activeSection === item.id
                      ? 'accent-badge font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-3 sm:flex-row">
              <a
                href={apiUrl('/api/resume/download')}
                className="btn-primary flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                Admin CMS
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
