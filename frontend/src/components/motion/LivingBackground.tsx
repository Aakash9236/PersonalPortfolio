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
      {/* Clean architectural dot matrix */}
      <div className="dot-grid absolute inset-0 opacity-60" />

      {/* Crisp single studio top radial light (like Linear / Vercel) */}
      <div
        className="absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% -5%, rgba(37,99,235,0.11), transparent 72%)',
        }}
      />

      {/* Interactive Mouse Spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 50%) var(--my, 35%), var(--glow-spotlight), transparent 72%)',
        }}
      />
    </div>
  );
}
