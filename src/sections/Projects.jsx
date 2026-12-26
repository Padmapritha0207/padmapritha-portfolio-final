import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectSchematic } from '../components/ProjectSchematic';
import { Reveal } from '../components/Reveal';

const FEATURED_ORDER = [
  'ai-ess-guardian',
  'samadhan',
  'ailearn',
  'salesgenie-ai',
  'smart-soil-iot',
];

export function Projects({ onSelectProject }) {
  const orderedProjects = [...projects].sort(
    (a, b) => FEATURED_ORDER.indexOf(a.id) - FEATURED_ORDER.indexOf(b.id)
  );

  return (
    <section
      id="projects"
      className="section-divider relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      {/* Pre-softened section accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at 6% 18%, rgba(99,102,241,0.10), transparent 72%)',
        }}
      />

      <div className="editorial-container relative z-10">
        <Reveal variant="blur">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Engineering work, art-directed."
            description="Alternating showcases across AI anomaly detection, civic technology, generative learning, multilingual NLP, and IoT systems."
          />
        </Reveal>

        <div className="mt-16 space-y-12 md:space-y-20">
          {orderedProjects.map((project, idx) => {
            const isHeroProject = project.id === 'ai-ess-guardian';
            const visualFirst = idx % 2 === 1;
            const displayIndex = String(idx + 1).padStart(2, '0');

            return (
              <Reveal
                key={project.id}
                variant={visualFirst ? 'right' : 'left'}
                delay={0.04}
              >
                <article
                  className="group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: isHeroProject
                      ? '1px solid var(--accent-border)'
                      : '1px solid var(--border)',
                    boxShadow: isHeroProject ? 'var(--shadow-glow-indigo)' : 'var(--shadow-card)',
                  }}
                >
                  {/* Top animated accent edge */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300 ${
                      isHeroProject ? 'opacity-90' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{ background: 'var(--grad-brand)' }}
                  />

                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* CONTENT */}
                    <div
                      className={`flex flex-col justify-between p-7 sm:p-9 lg:p-11 ${
                        isHeroProject ? 'lg:col-span-5' : 'lg:col-span-6'
                      } ${visualFirst ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className="gradient-text font-semibold">{displayIndex}</span>
                          <span style={{ color: 'var(--border-strong)' }}>/</span>
                          <span style={{ color: 'var(--text-muted)' }}>{project.category}</span>
                        </div>

                        {isHeroProject && (
                          <div
                            className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
                            style={{
                              backgroundColor: 'var(--accent-cyan-soft)',
                              border: '1px solid var(--accent-cyan-border)',
                              color: 'var(--accent-cyan)',
                            }}
                          >
                            <Sparkles className="h-3 w-3" />
                            Flagship Highlight
                          </div>
                        )}

                        <h3
                          className="mt-4 text-2xl font-bold tracking-[-0.03em] sm:text-[2rem]"
                          style={{ color: 'var(--text)' }}
                        >
                          {project.title}
                        </h3>

                        <p
                          className="mt-1.5 text-[14.5px] font-medium"
                          style={{ color: isHeroProject ? 'var(--accent-cyan)' : 'var(--accent)' }}
                        >
                          {project.subtitle}
                        </p>

                        <p
                          className="mt-4 text-[14.5px] leading-[1.72]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {project.shortDescription}
                        </p>

                        {/* Special metric highlight for AI-ESS Guardian */}
                        {isHeroProject ? (
                          <div
                            className="mt-5 rounded-xl px-4 py-3.5"
                            style={{
                              backgroundColor: 'rgba(34, 211, 238, 0.06)',
                              border: '1px solid var(--accent-cyan-border)',
                            }}
                          >
                            <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                              Benchmark Evaluation
                            </div>
                            <div className="mt-1 font-display text-[17px] font-semibold" style={{ color: 'var(--text)' }}>
                              0% defect escape rate
                            </div>
                            <p className="mt-1 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                              AI-ESS / SIH-related prototype — not an official ISRO production system.
                            </p>
                          </div>
                        ) : (
                          <p
                            className="mt-4 border-l-2 pl-3.5 text-[13.5px] leading-[1.55]"
                            style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
                          >
                            {project.keyHighlight}
                          </p>
                        )}

                        {/* Tech stack chips */}
                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md px-2.5 py-1 font-mono text-[11px]"
                              style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid var(--border)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div
                        className="mt-8 flex flex-wrap items-center gap-3 border-t pt-5"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          data-cursor-label="View"
                          className="group/btn inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:shadow-[0_10px_28px_-10px_rgba(99,102,241,0.65)] cursor-pointer"
                          style={{ background: 'var(--grad-brand)' }}
                        >
                          View Case Study
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-medium transition-colors hover:border-[var(--accent-cyan-border)]"
                            style={{
                              border: '1px solid var(--border-strong)',
                              backgroundColor: 'rgba(255,255,255,0.02)',
                              color: 'var(--text)',
                            }}
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>

                    {/* VISUAL */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor-label="Open"
                      aria-label={`Open ${project.title} case study`}
                      className={`relative overflow-hidden text-left cursor-pointer ${
                        isHeroProject ? 'lg:col-span-7' : 'lg:col-span-6'
                      } ${
                        visualFirst
                          ? 'lg:order-1 lg:border-r'
                          : 'lg:order-2 lg:border-l'
                      }`}
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.025]">
                        <ProjectSchematic
                          type={project.schematic}
                          image={project.image}
                          title={project.title}
                        />
                      </div>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
