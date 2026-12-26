export function SectionHeader({ index, eyebrow, title, description, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        {index && (
          <span
            className="gradient-text font-mono text-[11px] font-medium tracking-[0.16em]"
          >
            {index}
          </span>
        )}
        <span
          className="h-px w-8"
          style={{ background: 'var(--grad-brand)', opacity: 0.7 }}
          aria-hidden="true"
        />
        <span
          className="font-mono text-[11px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--text-muted)' }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className="text-3xl font-bold tracking-[-0.035em] leading-[1.08] sm:text-[2.3rem] md:text-[2.7rem]"
        style={{ color: 'var(--text)' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-4 text-[15px] leading-[1.7] md:text-[16px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
