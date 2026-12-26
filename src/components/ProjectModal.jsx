import { useEffect } from 'react';
import { X, Github, ExternalLink, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectSchematic } from './ProjectSchematic';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:p-10"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)', backdropFilter: 'blur(6px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="my-auto w-full max-w-4xl overflow-hidden rounded-xl"
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span style={{ color: 'var(--accent)' }}>{project.index}</span>
                  <span style={{ color: 'var(--border-strong)' }}>/</span>
                  <span style={{ color: 'var(--text-muted)' }}>{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl"
                  style={{ color: 'var(--text)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="mt-1 text-[14px] sm:text-[15px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors hover:opacity-80 cursor-pointer"
                style={{
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[76vh] overflow-y-auto px-6 py-7 sm:px-8 sm:py-8">
              {/* Visual / Schematic */}
              <div
                className="mb-8 overflow-hidden rounded-lg"
                style={{ border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <ProjectSchematic
                  type={project.schematic}
                  image={project.image}
                  title={project.title}
                />
              </div>

              {project.disclaimer && (
                <div
                  className="mb-8 flex items-start gap-2.5 rounded-lg px-4 py-3 text-[13px]"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                  />
                  <span>{project.disclaimer}</span>
                </div>
              )}

              <div className="space-y-8">
                {/* Overview */}
                <section>
                  <h4
                    className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Overview
                  </h4>
                  <p
                    className="text-[15px] leading-[1.7]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.caseStudy.overview}
                  </p>
                </section>

                {/* Problem / Solution */}
                <div
                  className="grid gap-6 border-y py-6 md:grid-cols-2"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <h4
                      className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Problem
                    </h4>
                    <p
                      className="text-[14.5px] leading-[1.68]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.caseStudy.problem}
                    </p>
                  </div>
                  <div>
                    <h4
                      className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Solution
                    </h4>
                    <p
                      className="text-[14.5px] leading-[1.68]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture / Workflow */}
                <section>
                  <h4
                    className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Architecture / Workflow
                  </h4>
                  <ol className="grid gap-2.5 sm:grid-cols-2">
                    {project.caseStudy.workflow.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-lg p-3.5 text-[13.5px] leading-[1.55]"
                        style={{
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span
                          className="mt-0.5 font-mono text-[11px]"
                          style={{ color: 'var(--accent)' }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Technologies */}
                <section>
                  <h4
                    className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2.5 py-1 font-mono text-[12px]"
                        style={{
                          backgroundColor: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Key Features + My Contribution */}
                <div className="grid gap-8 md:grid-cols-2">
                  <section>
                    <h4
                      className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Key Features
                    </h4>
                    <ul className="space-y-2.5">
                      {project.caseStudy.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.6]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <ArrowRight
                            className="mt-1 h-3.5 w-3.5 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4
                      className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      My Contribution
                    </h4>
                    <p
                      className="text-[14px] leading-[1.68]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.caseStudy.contribution}
                    </p>
                  </section>
                </div>

                {/* Results */}
                <section
                  className="rounded-lg p-5"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <h4
                    className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Results
                  </h4>
                  <ul className="space-y-2">
                    {project.caseStudy.results.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6]"
                        style={{ color: 'var(--text)' }}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* Footer Links */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 sm:px-8"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {project.github ? 'Repository available on GitHub' : 'Repository link coming soon'}
              </span>
              <div className="flex items-center gap-2.5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                    }}
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors"
                    style={{
                      border: '1px solid var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
