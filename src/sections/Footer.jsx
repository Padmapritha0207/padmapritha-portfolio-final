import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer
      className="section-divider relative py-10"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="editorial-container relative z-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div
            className="font-display text-[15px] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--text)' }}
          >
            {profile.name}
          </div>
          <div
            className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em]"
            style={{ color: 'var(--text-muted)' }}
          >
            AI • Software • Innovation
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-[var(--accent-cyan)]">
            GitHub
          </a>
          <span style={{ color: 'var(--border-strong)' }} aria-hidden="true">·</span>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-[var(--accent-cyan)]">
            LinkedIn
          </a>
          <span style={{ color: 'var(--border-strong)' }} aria-hidden="true">·</span>
          <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" className="transition-colors hover:text-[var(--accent-cyan)]">
            LeetCode
          </a>
          <span style={{ color: 'var(--border-strong)' }} aria-hidden="true">·</span>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-[var(--accent-cyan)]">
            Email
          </a>
        </div>

        <div className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
          © 2026 {profile.name}
        </div>
      </div>
    </footer>
  );
}
