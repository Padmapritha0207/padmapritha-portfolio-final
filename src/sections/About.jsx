import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Code2 } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

const CONSTELLATION = [
  { label: 'AI', size: 'text-4xl sm:text-5xl', align: 'self-start', accent: true },
  { label: 'SOFTWARE', size: 'text-3xl sm:text-4xl', align: 'self-end' },
  { label: 'DSA', size: 'text-4xl sm:text-5xl', align: 'self-center', cyan: true },
  { label: 'INNOVATION', size: 'text-2xl sm:text-4xl', align: 'self-start' },
  { label: 'RESEARCH', size: 'text-3xl sm:text-4xl', align: 'self-end', muted: true },
];

export function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const shiftEven = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const shiftOdd = useTransform(scrollYProgress, [0, 1], [18, -22]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-divider relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="editorial-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Who I Am */}
          <div className="lg:col-span-7">
            <Reveal variant="blur">
              <SectionHeader
                index="01"
                eyebrow="Who I Am"
                title="Engineering rigor, turned toward real problems."
              />

              <p
                className="mt-7 text-[18px] font-medium leading-[1.58] tracking-[-0.015em] sm:text-[20px]"
                style={{ color: 'var(--text)' }}
              >
                {profile.about.lead}
              </p>

              <div className="mt-5 space-y-4">
                {profile.about.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="max-w-[60ch] text-[15px] leading-[1.76]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Problem Solving & Education inline editorial rows */}
            <Reveal delay={0.1} variant="up">
              <div
                className="mt-10 grid gap-4 sm:grid-cols-2"
              >
                {/* Problem Solving Highlight */}
                <div
                  className="group rounded-xl p-5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[var(--accent-cyan-border)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent-cyan)' }}>
                    <Code2 className="h-3.5 w-3.5" />
                    Problem Solving
                  </div>
                  <div className="mt-2.5 font-display text-[19px] font-semibold tracking-[-0.02em]" style={{ color: 'var(--text)' }}>
                    60+ LeetCode Problems
                  </div>
                  <a
                    href={profile.problemSolving.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium transition-colors hover:text-[var(--accent-cyan)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    View Profile
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Education Highlight */}
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl p-5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </div>
                    <div className="mt-2.5 font-display text-[15.5px] font-semibold leading-[1.3]" style={{ color: 'var(--text)' }}>
                      {edu.degree}
                    </div>
                    <div className="mt-1 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                      {edu.institution}
                    </div>
                    <div className="mt-2 font-mono text-[12px] font-medium" style={{ color: 'var(--accent-cyan)' }}>
                      {edu.grade}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Scroll-Reactive Editorial Typographic Composition */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8"
              style={{
                background:
                  'radial-gradient(closest-side at 50% 50%, rgba(99,102,241,0.14), rgba(34,211,238,0.05) 55%, transparent 85%)',
              }}
            />

            <div className="relative flex flex-col gap-5 py-6">
              {CONSTELLATION.map((word, idx) => (
                <motion.div
                  key={word.label}
                  style={{ x: idx % 2 === 0 ? shiftEven : shiftOdd }}
                  className={`${word.align} flex items-center gap-3 select-none`}
                >
                  <span
                    className={`font-display font-bold tracking-[-0.04em] leading-none ${word.size} ${
                      word.accent ? 'gradient-text' : ''
                    }`}
                    style={
                      word.accent
                        ? undefined
                        : word.cyan
                        ? { color: 'var(--accent-cyan)', opacity: 0.9 }
                        : word.muted
                        ? {
                            color: 'transparent',
                            WebkitTextStroke: '1px rgba(148, 163, 184, 0.45)',
                          }
                        : { color: 'var(--text)', opacity: 0.88 }
                    }
                  >
                    {word.label}
                  </span>
                  <span
                    className="h-px w-8 opacity-40"
                    style={{ background: 'var(--grad-brand)' }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
