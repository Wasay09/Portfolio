import SectionHeader from './SectionHeader'
import { experience } from '@/data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 md:py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="03"
          eyebrow="Professional Background"
          title="Work Experience"
        />

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <article
              key={i}
              className="reveal bg-surface border border-sand rounded-2xl p-7 md:p-9 shadow-editorial grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-forest" />

              <div className="md:col-span-4 md:border-r md:border-sand md:pr-8">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-forest-soft text-forest font-mono text-[11px] font-medium mb-3">
                  {exp.period}
                </div>
                <div className="font-sans text-base font-bold text-ink">
                  {exp.company}
                </div>
                <div className="font-sans text-xs text-taupe mt-1">
                  {exp.location}
                </div>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display font-semibold text-2xl md:text-3xl text-ink tracking-tight mb-4">
                  {exp.role}
                </h3>

                <ul className="space-y-3 list-none m-0 p-0">
                  {exp.bullets.map((b, bi) => (
                    <li
                      key={bi}
                      className="font-sans text-sm text-stone leading-relaxed flex items-start gap-3"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
