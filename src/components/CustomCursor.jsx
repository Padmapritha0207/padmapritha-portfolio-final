import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Zero-jank GPU-composited desktop pointer.
 * Animates ONLY transform + opacity (never width/height or backdrop-filter),
 * and only triggers React state when hover target changes.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const visibleRef = useRef(false);
  const hoveredRef = useRef(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 420, damping: 36, mass: 0.3 });
  const ringY = useSpring(dotY, { stiffness: 420, damping: 36, mass: 0.3 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const isInteractive = Boolean(e.target?.closest?.('a, button, input, [data-cursor-label]'));
      if (isInteractive !== hoveredRef.current) {
        hoveredRef.current = isInteractive;
        setHovered(isInteractive);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          marginLeft: -15,
          marginTop: -15,
          width: 30,
          height: 30,
          willChange: 'transform, opacity',
        }}
        animate={{
          opacity: visible ? (hovered ? 0.9 : 0.45) : 0,
          scale: hovered ? 1.4 : 1,
          borderColor: hovered ? 'rgba(34, 211, 238, 0.72)' : 'rgba(99, 102, 241, 0.48)',
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border"
      />

      <motion.div
        style={{
          x: dotX,
          y: dotY,
          marginLeft: -3,
          marginTop: -3,
          width: 6,
          height: 6,
          backgroundColor: hovered ? '#22D3EE' : '#6366F1',
          willChange: 'transform, opacity',
        }}
        animate={{
          opacity: visible ? 0.95 : 0,
          scale: hovered ? 0.75 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 rounded-full"
      />
    </div>
  );
}
