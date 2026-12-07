import { useEffect, useRef } from 'react';

export function LivingBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.setProperty('--mx', `${e.clientX}px`);
      spotlightRef.current.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle architectural dot matrix */}
      <div className="dot-grid absolute inset-0 opacity-60" />

      {/* Animated Aurora Mesh Orbs */}
      <div
        className="animate-aurora-slow absolute -left-[12%] -top-[18%] h-[58vw] w-[58vw] max-h-[760px] max-w-[760px] rounded-full opacity-35 blur-[130px] dark:opacity-25"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(99,102,241,0.58), rgba(168,85,247,0.22) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora-slow absolute -right-[10%] top-[24%] h-[48vw] w-[48vw] max-h-[680px] max-w-[680px] rounded-full opacity-30 blur-[130px] dark:opacity-20"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(34,211,238,0.48), rgba(59,130,246,0.18) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-aurora-slow absolute bottom-[-18%] left-[25%] h-[44vw] w-[44vw] max-h-[620px] max-w-[620px] rounded-full opacity-20 blur-[120px]"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.25), rgba(168,85,247,0.18) 55%, transparent 75%)',
        }}
      />

      {/* Diagonal Subtle Light Ray */}
      <div
        className="absolute left-1/2 top-0 h-[540px] w-[1400px] -translate-x-1/2 rotate-[-8deg] opacity-30 dark:opacity-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(129,140,248,0.16) 0%, rgba(34,211,238,0.05) 45%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 65% 80% at 50% 10%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 65% 80% at 50% 10%, black, transparent)',
        }}
      />

      {/* Interactive Mouse Spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(560px circle at var(--mx, 50%) var(--my, 35%), var(--glow-spotlight), transparent 72%)',
        }}
      />

      {/* Film Grain Noise Overlay */}
      <div className="noise-overlay absolute inset-0 opacity-60 mix-blend-overlay" />
    </div>
  );
}
