import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Code2,
} from 'lucide-react';
import { profile } from '../data/profile';
import { HeroVisual } from '../components/HeroVisual';
import { EASE_PREMIUM } from '../lib/motion';

const ROLES = [
  'AI Developer',
  'Software Developer',
  'Problem Solver',
  'Student Innovator',
];

export function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax: portrait glides slightly slower than headline text
  const textY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24"
    >
      {/* Pre-softened hero ambient wash (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at 76% 42%, rgba(99,102,241,0.16), transparent 72%)',
        }}
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="editorial-container relative z-10"
      >
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — Editorial Identity */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE_PREMIUM }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
              style={{
                backgroundColor: 'var(--accent-soft)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-cyan)' }}
                aria-hidden="true"
              />
              <span
                className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em]"
                style={{ color: 'var(--text)' }}
              >
                Computer Science • AI • Software
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: EASE_PREMIUM }}
              className="text-[2.8rem] font-bold tracking-[-0.045em] leading-[1.02] sm:text-[4rem] lg:text-[4.55rem]"
              style={{ color: 'var(--text)' }}
            >
              Padmapritha{' '}
              <span className="block gradient-text pb-1">Rajkumar</span>
            </motion.h1>

            {/* Sophisticated animated role transition */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.44, ease: EASE_PREMIUM }}
              className="mt-5 flex h-9 items-center gap-3 overflow-hidden"
            >
              <span
                className="h-px w-6 shrink-0"
                style={{ backgroundColor: 'var(--accent-cyan)' }}
                aria-hidden="true"
              />
              <div className="relative h-8 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.34, ease: EASE_PREMIUM }}
                    className="absolute inset-0 flex items-center font-display text-[19px] font-medium tracking-[-0.02em] sm:text-[22px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.54, ease: EASE_PREMIUM }}
              className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.72] sm:text-[17px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Building AI-powered applications, intelligent systems and practical technology solutions.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.64, ease: EASE_PREMIUM }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                data-cursor-label="Explore"
                className="group inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-12px_rgba(99,102,241,0.68)]"
                style={{ background: 'var(--grad-brand)' }}
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-cyan-border)] cursor-pointer"
                style={{
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--surface-glass)',
                  color: 'var(--text)',
                }}
              >
                <Download className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} />
                Download Resume
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.74, ease: EASE_PREMIUM }}
              className="mt-11 flex flex-wrap items-center gap-4 border-t pt-6"
              style={{ borderColor: 'var(--border)' }}
            >
              {[
                { label: 'GitHub', href: profile.socials.github, Icon: Github },
                { label: 'LinkedIn', href: profile.socials.linkedin, Icon: Linkedin },
                { label: 'LeetCode', href: profile.socials.leetcode, Icon: Code2 },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                  style={{
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--surface-glass)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Creative Interactive System Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE_PREMIUM }}
            style={{ y: portraitY }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
