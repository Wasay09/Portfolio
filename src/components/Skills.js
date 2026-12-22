import SectionHeader from './SectionHeader'
import { skills } from '@/data/portfolio'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 md:py-28 px-6 md:px-10 bg-linen/55 border-y border-sand"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="02"
          eyebrow="Technical Toolkit"
          title="Technical Skills"
          subtitle="Core languages, frameworks, and development tooling from coursework, hackathons, and project delivery."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skills.map((cat, i) => (
            <div
              key={cat.cat}
              className="reveal bg-surface border border-sand rounded-2xl p-7 shadow-editorial hover:border-forest/40 transition-colors"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-semibold text-xl text-ink tracking-tight">
                  {cat.cat}
                </h3>
                <span className="font-mono text-xs text-terracotta font-medium">
                  /{cat.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-paper border border-sand text-ink hover:bg-forest-soft hover:border-forest/30 hover:text-forest-dark transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
