import { useEffect, useState } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile, skillCategories } from '../data/profile';
import { projects } from '../data/projects';
import { experience } from '../data/experience';
import { researchItems } from '../data/research';
import { achievements } from '../data/achievements';

export function ResumeModal({ open, onClose }) {
  const [pdfAvailable, setPdfAvailable] = useState(null);

  useEffect(() => {
    if (!open) return;
    setPdfAvailable(null);
    let cancelled = false;
    fetch(profile.resumeFile, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) {
          const ct = res.headers.get('content-type') || '';
          setPdfAvailable(res.ok && ct.includes('pdf'));
        }
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.76)', backdropFilter: 'blur(6px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl"
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <div
              className="flex items-center justify-between gap-4 border-b px-6 py-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <h3
                  id="resume-modal-title"
                  className="text-[17px] font-semibold tracking-[-0.02em]"
                  style={{ color: 'var(--text)' }}
                >
                  Resume — {profile.name}
                </h3>
                <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                  {pdfAvailable
                    ? 'Original PDF Document'
                    : 'Structured summary synced with updated resume'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {pdfAvailable ? (
                  <a
                    href={profile.resumeFile}
                    download="Padmapritha_Rajkumar_Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                    }}
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-8 w-8 items-center justify-center rounded-md cursor-pointer"
                  style={{
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              {pdfAvailable === true ? (
                <iframe
                  src={profile.resumeFile}
                  title="Padmapritha Rajkumar Resume PDF"
                  className="h-[70vh] w-full rounded-md bg-white"
                  style={{ border: '1px solid var(--border)' }}
                />
              ) : (
                <div
                  className="mx-auto max-w-3xl rounded-lg p-7 sm:p-10"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="border-b pb-5"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <h4 className="text-2xl font-semibold tracking-[-0.03em]" style={{ color: 'var(--text)' }}>
                      {profile.name}
                    </h4>
                    <p className="mt-1 text-[14px]" style={{ color: 'var(--accent)' }}>
                      {profile.roleLine}
                    </p>
                    <div
                      className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>{profile.email}</span>
                      <span>{profile.phoneDisplay}</span>
                      <span>github.com/Padmapritha0207</span>
                      <span>linkedin.com/in/padmapritha-rajkumar</span>
                      <span>leetcode.com/u/Padmapritha0207</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-6 text-[13.5px] leading-[1.6]">
                    <section>
                      <h5 className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Profile
                      </h5>
                      <p style={{ color: 'var(--text-secondary)' }}>{profile.about.lead}</p>
                    </section>

                    <section>
                      <h5 className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Education
                      </h5>
                      {profile.education.map((edu) => (
                        <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
                          <div>
                            <div className="font-medium" style={{ color: 'var(--text)' }}>
                              {edu.degree}
                            </div>
                            <div style={{ color: 'var(--text-secondary)' }}>
                              {edu.institution}, {edu.location}
                            </div>
                          </div>
                          <div className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                            {edu.grade}
                          </div>
                        </div>
                      ))}
                    </section>

                    <section>
                      <h5 className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Experience
                      </h5>
                      {experience.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap justify-between gap-2">
                            <span className="font-medium" style={{ color: 'var(--text)' }}>
                              {exp.role} — {exp.company} ({exp.parentGroup})
                            </span>
                            <span className="font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                              {exp.location} · {exp.period}
                            </span>
                          </div>
                          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </section>

                    <section>
                      <h5 className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Projects
                      </h5>
                      <div className="space-y-3">
                        {projects.map((p) => (
                          <div key={p.id}>
                            <div className="font-medium" style={{ color: 'var(--text)' }}>
                              {p.title}{' '}
                              <span className="font-normal" style={{ color: 'var(--text-muted)' }}>
                                — {p.technologies.join(', ')}
                              </span>
                            </div>
                            <p className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                              {p.shortDescription}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Technical Skills
                      </h5>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {skillCategories.map((cat) => (
                          <div key={cat.id}>
                            <span className="font-medium" style={{ color: 'var(--text)' }}>
                              {cat.title}:{' '}
                            </span>
                            <span style={{ color: 'var(--text-secondary)' }}>
                              {cat.items.join(', ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                        Research & Achievements
                      </h5>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        {researchItems[0].title} ({researchItems[0].type}, {researchItems[0].standard})
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-4" style={{ color: 'var(--text-secondary)' }}>
                        {achievements.slice(0, 4).map((a) => (
                          <li key={a.id}>
                            <span className="font-medium" style={{ color: 'var(--text)' }}>
                              {a.title}:
                            </span>{' '}
                            {a.description}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {pdfAvailable === false && (
                    <p
                      className="mt-6 border-t pt-4 font-mono text-[11px]"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                    >
                      To serve the original PDF directly, save it as{' '}
                      <code style={{ color: 'var(--accent)' }}>
                        public{profile.resumeFile}
                      </code>
                      .
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
