import SectionHeader from './SectionHeader'
import CuraPreview from './CuraPreview'
import FocusInPreview from './FocusInPreview'
import ProjectCard from './ProjectCard'
import { featuredProjects, otherProjects } from '@/data/portfolio'

function ExternalBtn({ href, label, primary }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs font-semibold transition-all no-underline ${
        primary
          ? 'bg-forest text-paper hover:bg-forest-dark shadow-sm'
          : 'bg-paper border border-sand-dark text-ink hover:border-forest hover:text-forest'
      }`}
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  )
}

export default function Projects() {
  const { cura, focusIn } = featuredProjects

  return (
    <section id="projects" className="relative z-10 py-24 md:py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="01"
          eyebrow="Selected Engineering Work"
          title="Featured Projects"
          subtitle="Spotlighting Cura and FocusIn — shipped products combining real-time architecture, AI integration, and thoughtful user experience — alongside systems and data engineering work."
        />

        {/* FLAGSHIP 1: CURA */}
        <article
          id="cura"
          className="reveal scroll-mt-24 bg-surface border border-sand rounded-2xl shadow-editorial-lg overflow-hidden mb-10"
        >
          <div className="h-1.5 bg-gradient-to-r from-forest via-forest-light to-terracotta" />

          <div className="p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left content */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-soft text-forest font-mono text-[11px] font-semibold uppercase tracking-wide">
                    ★ {cura.badge}
                  </span>
                  <span className="font-mono text-xs text-taupe">
                    {cura.year}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-4xl md:text-5xl text-ink tracking-tight leading-none mb-3">
                  {cura.name}
                </h3>
                <p className="font-sans text-base md:text-lg text-stone leading-relaxed mb-6">
                  {cura.tagline}
                </p>

                {/* Metrics row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {cura.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-paper border border-sand px-3.5 py-3"
                    >
                      <div className="font-display font-semibold text-xl text-forest leading-none">
                        {m.value}
                      </div>
                      <div className="font-sans text-[11px] text-taupe mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem / Solution concise grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-linen/60 border border-sand">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta font-semibold mb-1.5">
                      The Problem
                    </div>
                    <p className="font-sans text-xs text-stone leading-relaxed">
                      {cura.problem}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-forest-soft/50 border border-forest/20">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-forest font-semibold mb-1.5">
                      The Solution
                    </div>
                    <p className="font-sans text-xs text-stone leading-relaxed">
                      {cura.solution}
                    </p>
                  </div>
                </div>

                {/* Engineering highlights */}
                <ul className="space-y-2.5 list-none m-0 p-0 mb-6">
                  {cura.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="font-sans text-sm text-stone leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-sand">
                  {cura.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-linen text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-2.5">
                  {cura.links.map((link) => (
                    <ExternalBtn
                      key={link.label}
                      href={link.href}
                      label={link.label}
                      primary={link.primary}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right interactive preview */}
            <div className="lg:col-span-5">
              <CuraPreview />
            </div>
          </div>
        </article>

        {/* FLAGSHIP 2: FOCUSIN */}
        <article
          id="focusin"
          className="reveal scroll-mt-24 bg-surface border border-sand rounded-2xl shadow-editorial-lg overflow-hidden mb-14"
        >
          <div className="h-1.5 bg-gradient-to-r from-terracotta via-ochre to-forest" />

          <div className="p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left interactive preview (flips visual rhythm!) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <FocusInPreview />
            </div>

            {/* Right content */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-soft text-terracotta font-mono text-[11px] font-semibold uppercase tracking-wide">
                    ★ {focusIn.badge}
                  </span>
                  <span className="font-mono text-xs text-taupe">
                    {focusIn.year}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-4xl md:text-5xl text-ink tracking-tight leading-none mb-3">
                  {focusIn.name}
                </h3>
                <p className="font-sans text-base md:text-lg text-stone leading-relaxed mb-6">
                  {focusIn.tagline}
                </p>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {focusIn.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-paper border border-sand px-3.5 py-3"
                    >
                      <div className="font-display font-semibold text-lg md:text-xl text-terracotta leading-none">
                        {m.value}
                      </div>
                      <div className="font-sans text-[11px] text-taupe mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-3 list-none m-0 p-0 mb-6">
                  {focusIn.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="font-sans text-sm text-stone leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-forest shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-sand">
                  {focusIn.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-linen text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {focusIn.links.map((link) => (
                    <ExternalBtn
                      key={link.label}
                      href={link.href}
                      label={link.label}
                      primary={link.primary}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* MORE PROJECTS (FROM RESUME) */}
        <div className="mb-6 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-taupe">
            More Engineering Projects
          </span>
          <div className="flex-1 h-px bg-sand" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((p, i) => (
            <ProjectCard key={p.name} project={p} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
