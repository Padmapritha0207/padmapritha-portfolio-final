import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_PREMIUM } from '../lib/motion';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 520);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: EASE_PREMIUM } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--bg)' }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="flex flex-col items-center"
          >
            <div className="portrait-animated-frame flex h-16 w-16 items-center justify-center rounded-2xl p-[1px]">
              <div
                className="flex h-full w-full items-center justify-center rounded-[15px] font-mono text-xl font-semibold tracking-[-0.04em]"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
              >
                PR
              </div>
            </div>

            <div
              className="mt-5 h-[1.5px] w-24 overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--border)' }}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.42, ease: EASE_PREMIUM }}
                style={{ transformOrigin: '0% 50%', background: 'var(--grad-brand)' }}
                className="h-full w-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
