import SectionHeader from './SectionHeader'
import { profile, courses } from '@/data/portfolio'

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 py-24 md:py-28 px-6 md:px-10 bg-linen/55 border-y border-sand"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="04"
          eyebrow="Academic Foundation"
          title="Education"
        />

        <div className="reveal bg-surface border border-sand rounded-2xl p-7 md:p-10 shadow-editorial-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-forest to-terracotta" />

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-soft text-terracotta font-mono text-[11px] font-semibold">
                ★ {profile.honor}
              </span>
              <span className="font-mono text-xs text-taupe">
                {profile.graduation}
              </span>
            </div>

            <h3 className="font-display font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
              Bachelor of Computing, Software Engineering (Co-op)
            </h3>

            <div className="font-sans text-base font-medium text-forest mt-2">
              {profile.specialization}
            </div>
            <div className="font-sans text-sm text-stone mt-1 mb-7">
              {profile.university} · {profile.campusLocation}
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-taupe mb-3">
                Relevant Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {courses.map((c) => (
                  <span
                    key={c}
                    className="font-sans text-xs font-medium text-ink px-3.5 py-1.5 rounded-full bg-paper border border-sand"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right callout */}
          <div className="lg:col-span-4 bg-paper border border-sand rounded-xl p-6 lg:mt-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-taupe mb-2">
              Program Focus
            </div>
            <p className="font-sans text-sm text-stone leading-relaxed mb-4">
              Combining rigorous software engineering fundamentals with co-op industry preparation and a dedicated specialization in cybersecurity.
            </p>
            <div className="pt-4 border-t border-sand flex items-center justify-between">
              <span className="font-mono text-[11px] text-taupe uppercase tracking-wide">
                Standing
              </span>
              <span className="font-display font-semibold text-lg text-forest">
                {profile.honor}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
