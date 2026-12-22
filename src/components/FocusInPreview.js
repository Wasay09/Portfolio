'use client'

import { useState } from 'react'

const OPTIONS = [
  { id: 'a', label: 'O(n²)',       correct: false },
  { id: 'b', label: 'O(log n)',    correct: true  },
  { id: 'c', label: 'O(n log n)',  correct: false },
]

export default function FocusInPreview() {
  const [selected, setSelected] = useState(null)

  const chosen = OPTIONS.find((o) => o.id === selected)
  const unlocked = Boolean(chosen?.correct)

  return (
    <div className="bg-paper border border-sand rounded-xl p-5 md:p-6 h-full flex flex-col justify-between">
      {/* Fake Browser Chrome */}
      <div>
        <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-sand">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-terracotta/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-ochre/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-forest/70" />
          </div>
          <div className="flex-1 max-w-[230px] px-3 py-1 rounded-full bg-surface border border-sand font-mono text-[10px] text-taupe text-center truncate">
            {unlocked ? 'youtube.com · Unlocked' : 'youtube.com · Blocked'}
          </div>
          <span className="font-mono text-[10px] text-forest font-semibold uppercase tracking-wide">
            FocusIn
          </span>
        </div>

        {/* Popup card */}
        <div className="bg-surface border border-sand rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium uppercase tracking-wide ${
                unlocked
                  ? 'bg-forest-soft text-forest'
                  : 'bg-terracotta-soft text-terracotta'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  unlocked ? 'bg-forest' : 'bg-terracotta'
                }`}
              />
              {unlocked ? 'Session Unlocked' : 'Distraction Intercepted'}
            </span>
            <span className="font-mono text-[10px] text-taupe">
              Gemini AI Quiz
            </span>
          </div>

          <h4 className="font-sans text-sm font-bold text-ink mb-1.5 leading-snug">
            {unlocked
              ? 'Great recall — take your quick break.'
              : 'Quick check before browsing:'}
          </h4>
          <p className="font-sans text-xs text-stone mb-4 leading-relaxed">
            {unlocked
              ? 'FocusIn logs your completed quiz to Chrome Storage and resumes your block timer automatically.'
              : 'What is the worst-case time complexity of binary search on a sorted array of size n?'}
          </p>

          <div className="space-y-2">
            {OPTIONS.map((opt) => {
              const isSelected = selected === opt.id
              let style = 'bg-paper border-sand text-ink hover:border-forest'
              if (isSelected && opt.correct) {
                style = 'bg-forest-soft border-forest text-forest-dark font-semibold'
              } else if (isSelected && !opt.correct) {
                style = 'bg-crimson-soft border-crimson text-crimson font-semibold'
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelected(opt.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border font-mono text-xs transition-all flex items-center justify-between ${style}`}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <span className="text-[11px]">
                      {opt.correct ? '✓ Correct' : '✕ Try again'}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-sand">
        <span className="font-sans text-[11px] text-taupe">
          Interactive concept preview · Click an option
        </span>
        {selected && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="font-mono text-[11px] text-terracotta hover:underline"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
