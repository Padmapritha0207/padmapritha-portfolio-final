import { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Code2,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <section
      id="contact"
      className="section-divider relative overflow-hidden py-28 md:py-36"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      {/* Pre-softened ambient backdrop (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(560px circle at 24% 88%, rgba(99,102,241,0.18), transparent 70%),
            radial-gradient(460px circle at 86% 14%, rgba(34,211,238,0.12), transparent 70%)
          `,
        }}
      />

      <div className="editorial-container relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="blur">
              <div className="mb-5 flex items-center gap-3">
                <span className="gradient-text font-mono text-[11px] font-medium tracking-[0.16em]">
                  09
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
                  Get In Touch
                </span>
              </div>

              <h2
                className="text-[2.4rem] font-bold tracking-[-0.04em] leading-[1.04] sm:text-[3.4rem] lg:text-[3.8rem]"
                style={{ color: 'var(--text)' }}
              >
                Let&apos;s build something{' '}
                <span className="gradient-text">meaningful.</span>
              </h2>

              <p
                className="mt-5 max-w-[48ch] text-[16px] leading-[1.72]"
                style={{ color: 'var(--text-secondary)' }}
              >
                Open to AI, software, research and technology-driven opportunities.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(99,102,241,0.72)]"
                  style={{ background: 'var(--grad-brand)' }}
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14.5px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                  style={{
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--surface-glass)',
                    color: 'var(--text)',
                  }}
                >
                  <Linkedin className="h-4 w-4" style={{ color: 'var(--accent-cyan)' }} />
                  LinkedIn
                </a>

                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14.5px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                  style={{
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--surface-glass)',
                    color: 'var(--text)',
                  }}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1} variant="right">
              <div
                className="surface-card divide-y overflow-hidden rounded-2xl"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div className="flex items-center justify-between gap-3 px-5 py-4" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-cyan)' }} />
                    <a
                      href={`mailto:${profile.email}`}
                      className="truncate text-[13.5px] font-medium hover:text-[var(--accent-cyan)]"
                      style={{ color: 'var(--text)' }}
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer"
                    style={{
                      border: copied ? '1px solid var(--accent-cyan-border)' : '1px solid var(--border)',
                      color: copied ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    }}
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center gap-3 px-5 py-4" style={{ borderColor: 'var(--border)' }}>
                  <Phone className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <a
                    href={`tel:+91${profile.phone}`}
                    className="text-[13.5px] font-medium hover:text-[var(--accent-cyan)]"
                    style={{ color: 'var(--text)' }}
                  >
                    {profile.phoneDisplay}
                  </a>
                </div>

                {[
                  {
                    href: profile.socials.linkedin,
                    label: 'linkedin.com/in/padmapritha-rajkumar',
                    Icon: Linkedin,
                  },
                  {
                    href: profile.socials.github,
                    label: 'github.com/Padmapritha0207',
                    Icon: Github,
                  },
                  {
                    href: profile.socials.leetcode,
                    label: 'leetcode.com/u/Padmapritha0207',
                    Icon: Code2,
                  },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-white/[0.03]"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <span className="flex items-center gap-3 text-[13.5px] font-medium" style={{ color: 'var(--text)' }}>
                      <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                      <span className="truncate">{label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
