import { stats } from '@/data/portfolio'

export default function StatsBar() {
  return (
    <section
      aria-label="Key highlights"
      className="relative z-10 border-y border-sand bg-linen/70"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:divide-x md:divide-sand-dark">
          {stats.map((s, i) => (
            <div key={i} className="text-center md:px-4">
              <div className="font-display font-semibold text-3xl md:text-4xl text-forest tracking-tight leading-none">
                {s.num}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-stone mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
