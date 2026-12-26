import { Award } from 'lucide-react';
import { achievements } from '../data/achievements';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-divider relative py-24 md:py-28"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="editorial-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal variant="left">
              <SectionHeader
                index="08"
                eyebrow="Achievements"
                title="Recognition & highlights."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {achievements.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={idx * 0.05}
                  variant="up"
                  className={idx === 0 ? 'sm:col-span-2' : ''}
                >
                  <article
                    className="group surface-card flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                          style={{ color: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent)' }}
                        >
                          {item.label}
                        </span>
                        <Award
                          className="h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100"
                          style={{ color: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent)' }}
                        />
                      </div>

                      <h3
                        className="mt-2.5 text-[16.5px] font-semibold tracking-[-0.02em]"
                        style={{ color: 'var(--text)' }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="mt-1.5 text-[13.5px] leading-[1.65]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
