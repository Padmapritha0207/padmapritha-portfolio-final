import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { hackathons } from '../data/hackathons';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

export function Hackathons() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 82%', 'end 68%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="hackathons"
      className="section-divider relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="editorial-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal variant="blur">
              <SectionHeader
                index="05"
                eyebrow="Hackathons & Innovation"
                title="Building under real constraints."
                description="Verified hackathons and innovation milestones spanning national competitions, engineering challenges, and AI prototyping events."
              />
            </Reveal>
          </div>

          <div ref={railRef} className="relative lg:col-span-8">
            <div className="relative pl-7 sm:pl-10">
              {/* Base rail */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-0 w-px"
                style={{ backgroundColor: 'var(--border)' }}
              />
              {/* Animated scroll-drawn rail */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: lineScale,
                  transformOrigin: '50% 0%',
                  background: 'var(--grad-brand)',
                }}
                className="absolute top-3 bottom-3 left-0 w-[1.5px]"
              />

              <div className="space-y-5">
                {hackathons.map((event, idx) => {
                  const isHighlighted = event.statusTone === 'accent';
                  return (
                    <Reveal
                      key={event.id}
                      delay={idx * 0.05}
                      variant="up"
                    >
                      <article className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[32px] top-6 h-2.5 w-2.5 rounded-full sm:-left-[44px]"
                          style={{
                            background: isHighlighted ? 'var(--accent-cyan)' : 'var(--text-muted)',
                            boxShadow: isHighlighted
                              ? '0 0 0 4px var(--bg-secondary), 0 0 14px rgba(34,211,238,0.55)'
                              : '0 0 0 4px var(--bg-secondary)',
                          }}
                        />

                        <div
                          className="group surface-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-6"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h3
                                className="text-[17.5px] font-semibold tracking-[-0.02em]"
                                style={{ color: 'var(--text)' }}
                              >
                                {event.name}
                              </h3>
                              <p
                                className="mt-0.5 text-[13.5px]"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {event.subtitle}
                              </p>
                            </div>

                            <span
                              className="inline-flex shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                              style={{
                                backgroundColor: isHighlighted
                                  ? 'var(--accent-cyan-soft)'
                                  : 'rgba(255,255,255,0.03)',
                                border: isHighlighted
                                  ? '1px solid var(--accent-cyan-border)'
                                  : '1px solid var(--border)',
                                color: isHighlighted ? 'var(--accent-cyan)' : 'var(--text-muted)',
                              }}
                            >
                              {event.status}
                            </span>
                          </div>

                          <p
                            className="mt-3 text-[14px] leading-[1.68]"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {event.description}
                          </p>

                          <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            <span>{event.focus}</span>
                            {event.technologies.length > 0 && (
                              <span>· {event.technologies.join(' / ')}</span>
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
