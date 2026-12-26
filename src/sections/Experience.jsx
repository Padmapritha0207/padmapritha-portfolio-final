import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lock, MapPin, Calendar } from 'lucide-react';
import { experience } from '../data/experience';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

export function Experience() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="experience"
      className="section-divider relative py-24 md:py-28"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="editorial-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal variant="left">
              <SectionHeader index="04" eyebrow="Experience" title="Professional Experience" />
            </Reveal>
          </div>

          <div ref={railRef} className="relative lg:col-span-8">
            <div className="relative pl-7 sm:pl-10">
              {/* Base muted rail */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px"
                style={{ backgroundColor: 'var(--border)' }}
              />
              {/* Scroll-drawn gradient rail */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: lineScale,
                  transformOrigin: '50% 0%',
                  background: 'var(--grad-brand)',
                }}
                className="absolute top-2 bottom-2 left-0 w-[1.5px]"
              />

              {experience.map((item) => (
                <Reveal key={item.id} variant="right">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-7 h-3 w-3 rounded-full sm:-left-[45px]"
                      style={{
                        background: 'var(--grad-brand)',
                        boxShadow: '0 0 0 5px var(--bg), 0 0 18px rgba(99,102,241,0.55)',
                      }}
                    />

                    <div
                      className="group surface-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-8"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ background: 'var(--grad-brand)' }}
                      />

                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3
                            className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
                            style={{ color: 'var(--text)' }}
                          >
                            {item.role}
                          </h3>
                          <p className="mt-1 text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                            {item.company}{' '}
                            <span style={{ color: 'var(--text-muted)' }}>({item.parentGroup})</span>
                          </p>
                        </div>

                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            border: '1px solid var(--accent-border)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Lock className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                          {item.tag}
                        </span>
                      </div>

                      <div
                        className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11.5px]"
                        style={{ color: 'var(--accent-cyan)' }}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>

                      <p
                        className="mt-5 max-w-[64ch] text-[14.5px] leading-[1.74]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        &ldquo;{item.description}&rdquo;
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
