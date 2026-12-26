import { motion } from 'framer-motion';
import { EASE_PREMIUM, MOTION_DURATION, VIEWPORT_ONCE } from '../lib/motion';

// Pure compositor-only transforms + opacity (ZERO filter: blur() animations!)
const VARIANTS = {
  up: { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } },
  left: { initial: { opacity: 0, x: -18 }, animate: { opacity: 1, x: 0 } },
  right: { initial: { opacity: 0, x: 18 }, animate: { opacity: 1, x: 0 } },
  blur: { initial: { opacity: 0, y: 14, scale: 0.99 }, animate: { opacity: 1, y: 0, scale: 1 } },
};

export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  duration = MOTION_DURATION.reveal,
  className = '',
}) {
  const chosen = VARIANTS[variant] || VARIANTS.up;
  return (
    <motion.div
      initial={chosen.initial}
      whileInView={chosen.animate}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
