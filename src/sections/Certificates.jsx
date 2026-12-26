import { useMemo, useState } from 'react';
import { Award, ExternalLink, Search, Eye } from 'lucide-react';
import { certificates, certificateCategories } from '../data/certificates';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

function CertificateThumbnail({ cert }) {
  const [failed, setFailed] = useState(false);
  const hasImage =
    cert.thumbnail && /\.(png|jpe?g|webp|gif)$/i.test(cert.thumbnail) && !failed;

  if (hasImage) {
    return (
      <img
        src={cert.thumbnail}
        alt={`${cert.title} certificate preview`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5"
      style={{
        background:
          'radial-gradient(circle at 82% 20%, rgba(99,102,241,0.16), transparent 54%), radial-gradient(circle at 18% 84%, rgba(34,211,238,0.10), transparent 52%), var(--bg-secondary)',
      }}
    >
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
          style={{ color: 'var(--accent-cyan)' }}
        >
          {cert.category}
        </span>
        <Award className="h-4 w-4" style={{ color: 'var(--accent)' }} />
      </div>

      <div className="relative z-10 space-y-1.5">
        <div
          className="h-[2px] w-10 rounded-full"
          style={{ background: 'var(--grad-brand)' }}
        />
        <p
          className="line-clamp-2 font-display text-[15px] font-semibold leading-[1.3] tracking-[-0.015em]"
          style={{ color: 'var(--text)' }}
        >
          {cert.title}
        </p>
        <p
          className="line-clamp-1 font-mono text-[10px] uppercase tracking-[0.08em]"
          style={{ color: 'var(--text-muted)' }}
        >
          {cert.issuer.split('—')[0].trim()}
        </p>
      </div>
    </div>
  );
}

export function Certificates({ onSelectCertificate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const visibleCategories = useMemo(() => {
    const used = new Set(certificates.map((c) => c.category));
    const core = ['All', 'AI / ML', 'Programming', 'Cloud', 'Salesforce', 'Other'];
    return certificateCategories.filter((cat) => core.includes(cat) || used.has(cat));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certificates.filter((cert) => {
      const matchesCat =
        selectedCategory === 'All' || cert.category === selectedCategory;
      const matchesQuery =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="certificates"
      className="section-divider relative py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="editorial-container relative z-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <SectionHeader
              index="07"
              eyebrow="Certificates"
              title="Credentials & continuous learning."
              description="Filter and open full-screen certificate image previews. Add new images under public/certificates/ and register one entry in src/data/certificates.js."
            />
          </Reveal>

          <Reveal delay={0.06} variant="right" className="w-full md:w-64">
            <label className="relative block">
              <span className="sr-only">Search certificates</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search certificates…"
                className="h-10 w-full rounded-xl pr-3 pl-9 text-[13px] outline-none transition-colors focus:border-[var(--accent-cyan-border)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              />
            </label>
          </Reveal>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {visibleCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className="shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  border: active
                    ? '1px solid var(--accent-border)'
                    : '1px solid var(--border)',
                  color: active ? 'var(--text)' : 'var(--text-muted)',
                  boxShadow: active ? '0 0 18px -8px rgba(99,102,241,0.65)' : 'none',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04} variant="up">
                <article
                  className="group surface-card flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent-border)] hover:shadow-[0_18px_46px_-20px_rgba(99,102,241,0.42)]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    data-cursor-label="View"
                    className="relative aspect-[16/10] w-full overflow-hidden border-b text-left cursor-pointer"
                    style={{ borderColor: 'var(--border)' }}
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <CertificateThumbnail cert={cert} />

                    {/* Hover reveal overlay */}
                    <div
                      className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: 'rgba(7, 10, 19, 0.62)' }}
                    >
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-medium text-white"
                        style={{
                          background: 'var(--grad-brand)',
                          boxShadow: '0 8px 24px -8px rgba(99,102,241,0.7)',
                        }}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                        <span style={{ color: 'var(--accent-cyan)' }}>{cert.category}</span>
                        {cert.date && (
                          <span style={{ color: 'var(--text-muted)' }}>{cert.date}</span>
                        )}
                      </div>
                      <h3
                        className="mt-2 text-[16px] font-semibold leading-[1.35] tracking-[-0.015em]"
                        style={{ color: 'var(--text)' }}
                      >
                        {cert.title}
                      </h3>
                      <p
                        className="mt-1 text-[13px] leading-[1.5]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {cert.issuer}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between gap-3 border-t pt-3.5"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium transition-colors hover:text-[var(--accent-cyan)] cursor-pointer"
                        style={{ color: 'var(--text)' }}
                      >
                        <Eye className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        View Certificate
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-medium hover:text-[var(--accent-cyan)]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Verify
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div
            className="mt-8 rounded-2xl p-10 text-center"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
              No certificates match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="mt-3 text-[13px] font-medium underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--accent-cyan)' }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
