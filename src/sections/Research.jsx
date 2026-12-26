import { BookOpen, FileText } from 'lucide-react';
import { researchItems } from '../data/research';
import { Reveal } from '../components/Reveal';

export function Research() {
  return (
    <section
      id="research"
      className="section-divider relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="editorial-container relative z-10">
        <Reveal variant="up">
          <div className="mb-10 flex items-center gap-3">
            <span className="gradient-text font-mono text-[11px] font-medium tracking-[0.16em]">
              06
            </span>
            <span
              className="h-px w-8"
              style={{ background: 'var(--grad-brand)', opacity: 0.7 }}
              aria-hidden="true"
            />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.18em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Research &amp; Manuscript
            </span>
          </div>
        </Reveal>

        <div className="space-y-6">
          {researchItems.map((paper) => (
            <Reveal key={paper.id} variant="blur" delay={0.06}>
              <article
                className="relative overflow-hidden rounded-2xl p-8 sm:p-11 md:p-14"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(17,23,42,0.92) 0%, rgba(12,16,32,0.96) 100%)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                {/* Ruled academic margin accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 w-1"
                  style={{ background: 'var(--grad-brand)' }}
                />

                {/* Subtle manuscript corner watermark icon */}
                <FileText
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-6 h-48 w-48 opacity-[0.03]"
                  style={{ color: 'var(--text)' }}
                />

                <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <div
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {paper.type}
                    </div>
                    <p
                      className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Prepared to {paper.standard}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h2
                      className="text-[2rem] font-normal italic leading-[1.18] tracking-[-0.015em] sm:text-[2.5rem]"
                      style={{
                        fontFamily: 'var(--font-serif)',
                        color: '#F8FAFC',
                      }}
                    >
                      {paper.title}
                    </h2>

                    <div
                      className="my-6 h-px w-20"
                      style={{ background: 'var(--grad-brand)', opacity: 0.6 }}
                    />

                    <p
                      className="max-w-[64ch] text-[15.5px] leading-[1.78]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      &ldquo;{paper.summary}&rdquo;
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {paper.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md px-3 py-1 font-mono text-[11px]"
                          style={{
                            backgroundColor: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
