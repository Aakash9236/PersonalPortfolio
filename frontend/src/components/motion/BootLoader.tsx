import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BootLoaderProps {
  onComplete: () => void;
}

export function BootLoader({ onComplete }: BootLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060a] px-6 text-white"
        >
          <div className="w-full max-w-md space-y-6">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
              <span>AKG // SYSTEM BOOT</span>
              <span className="text-cyan-400">{String(progress).padStart(3, '0')}%</span>
            </div>

            <div className="overflow-hidden rounded-full bg-white/10 p-[2px]">
              <motion.div
                className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Initializing runtime & telemetry</span>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  onComplete();
                }}
                className="text-slate-400 underline-offset-4 hover:text-white hover:underline"
              >
                Skip
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
