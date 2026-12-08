import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, textarea, [data-cursor="interactive"]'));
      setHoveringInteractive(interactive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: hoveringInteractive ? 42 : 20,
          height: hoveringInteractive ? 42 : 20,
          opacity: hoveringInteractive ? 0.9 : 0.55,
          borderColor: hoveringInteractive ? 'rgba(59,130,246,0.85)' : 'rgba(161,161,170,0.55)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px]"
      />
    </motion.div>
  );
}
