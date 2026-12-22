export default function ProjectCard({ project, delay = 0 }) {
  const { num, year, name, subtitle, metric, desc, tags, highlights, github } = project

  return (
    <article
      className="reveal bg-surface border border-sand rounded-2xl p-7 md:p-8 shadow-editorial hover:shadow-card-hover hover:border-forest/40 transition-all duration-300 flex flex-col justify-between group"
      style={{ transitionDelay: `${delay}s` }}
    >
      <div>
        {/* Meta row */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium text-terracotta">
              {num} / {year}
            </span>
            {metric && (
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-forest-soft text-forest">
                {metric}
              </span>
            )}
          </div>

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-stone hover:text-forest transition-colors no-underline"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>Source</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-2xl md:text-[1.75rem] text-ink tracking-tight leading-tight group-hover:text-forest transition-colors">
          {name}
        </h3>
        {subtitle && (
          <div className="font-mono text-[11px] uppercase tracking-wider text-taupe mt-1 mb-4">
            {subtitle}
          </div>
        )}

        <p className="font-sans text-sm text-stone leading-relaxed mb-5">
          {desc}
        </p>

        {/* Bullets */}
        <ul className="space-y-2.5 list-none m-0 p-0 mb-6">
          {highlights.map((h, i) => (
            <li
              key={i}
              className="font-sans text-xs text-stone leading-relaxed flex items-start gap-2.5"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-forest shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-sand">
        {tags.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-linen text-ink"
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  )
}
