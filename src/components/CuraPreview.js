'use client'

import { useState, useMemo } from 'react'

const WAIT_WEIGHT = {
  1: 0,
  2: 0.3,
  3: 0.6,
  4: 1.0,
  5: 1.2,
}

const TIER_STYLES = {
  1: { label: 'CTAS 1 · Critical',    bg: 'bg-crimson-soft',    text: 'text-crimson',    dot: 'bg-crimson' },
  2: { label: 'CTAS 2 · Emergent',    bg: 'bg-terracotta-soft', text: 'text-terracotta', dot: 'bg-terracotta' },
  3: { label: 'CTAS 3 · Urgent',      bg: 'bg-ochre-soft',      text: 'text-ochre',      dot: 'bg-ochre' },
  4: { label: 'CTAS 4 · Semi-urgent', bg: 'bg-forest-soft',     text: 'text-forest',     dot: 'bg-forest' },
  5: { label: 'CTAS 5 · Non-urgent',  bg: 'bg-linen',           text: 'text-stone',      dot: 'bg-taupe' },
}

// Illustrative patient queue matching Cura's README formula
const INITIAL_PATIENTS = [
  { id: 'P-104', complaint: 'Acute chest pain',         ctas: 1, baseScore: 98, arrivedAgo: 2,  summary: 'Crushing substernal pain radiating to left arm.' },
  { id: 'P-102', complaint: 'Moderate asthma flare',    ctas: 2, baseScore: 81, arrivedAgo: 10, summary: 'Shortness of breath, wheezing at rest.' },
  { id: 'P-109', complaint: 'High fever & dehydration', ctas: 3, baseScore: 64, arrivedAgo: 0,  summary: '39.4°C fever for 24h, reduced fluid intake.' },
  { id: 'P-101', complaint: 'Minor laceration',         ctas: 4, baseScore: 36, arrivedAgo: 45, summary: 'Shallow forearm cut, bleeding controlled.' },
]

export default function CuraPreview() {
  const [elapsed, setElapsed] = useState(0)

  const ranked = useMemo(() => {
    return INITIAL_PATIENTS.map((p) => {
      const wait = p.arrivedAgo + elapsed
      const dynamic = p.ctas === 1
        ? 999
        : Number((p.baseScore + wait * WAIT_WEIGHT[p.ctas]).toFixed(1))
      return { ...p, wait, dynamic }
    }).sort((a, b) => b.dynamic - a.dynamic)
  }, [elapsed])

  return (
    <div className="bg-paper border border-sand rounded-xl p-5 md:p-6 flex flex-col justify-between h-full">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-sand">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-forest animate-pulse-dot" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
              Live Queue Simulation
            </span>
          </div>
          <span className="font-mono text-[10px] text-taupe uppercase tracking-wide">
            Supabase Realtime Concept
          </span>
        </div>

        {/* Formula snippet */}
        <div className="mb-4 px-3 py-2 rounded-lg bg-surface border border-sand font-mono text-[11px] text-stone overflow-x-auto">
          <span className="text-forest font-semibold">priority</span> = baseScore + minsWaiting ×{' '}
          <span className="text-terracotta font-semibold">WAIT_WEIGHT[ctas]</span>
        </div>

        {/* Queue rows */}
        <div className="space-y-2.5">
          {ranked.map((p, idx) => {
            const tier = TIER_STYLES[p.ctas]
            return (
              <div
                key={p.id}
                className="bg-surface border border-sand rounded-lg p-3 transition-all duration-300 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-display font-semibold text-base text-taupe w-5 text-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-sans text-xs font-bold text-ink truncate">
                        {p.complaint}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium ${tier.bg} ${tier.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${tier.dot}`} />
                        {tier.label}
                      </span>
                    </div>
                    <div className="font-sans text-[11px] text-stone mt-0.5 truncate">
                      {p.summary}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 pl-2">
                  <div className="font-mono text-xs font-semibold text-ink">
                    {p.ctas === 1 ? 'TOP' : p.dynamic.toFixed(1)}
                  </div>
                  <div className="font-mono text-[10px] text-taupe">
                    {p.wait}m wait
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Interactive Wait Time Slider */}
      <div className="mt-5 pt-4 border-t border-sand">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="cura-elapsed"
            className="font-mono text-[11px] uppercase tracking-wider text-stone font-medium"
          >
            Advance waiting room time
          </label>
          <span className="font-mono text-xs font-semibold text-forest bg-forest-soft px-2 py-0.5 rounded">
            +{elapsed} min
          </span>
        </div>
        <input
          id="cura-elapsed"
          type="range"
          min={0}
          max={90}
          step={5}
          value={elapsed}
          onChange={(e) => setElapsed(Number(e.target.value))}
          className="cura-slider w-full"
        />
        <p className="font-sans text-[11px] text-taupe mt-2 leading-snug">
          Slide to +45m to watch the <strong className="text-forest">CTAS 4</strong> patient automatically overtake the newly arrived <strong className="text-ochre">CTAS 3</strong>, while <strong className="text-crimson">CTAS 1</strong> remains locked at #1.
        </p>
      </div>
    </div>
  )
}
