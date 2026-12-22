'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { profile } from '@/data/portfolio'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const revealCls = `transition-all duration-700 ease-out ${
    mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
  }`

  return (
    <section
      id="hero"
      className="relative pt-32 md:pt-40 pb-20 md:pb-24 px-6 md:px-10 overflow-hidden paper-grid"
    >
      {/* Subtle warm radial washes */}
      <div className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full wash-forest" />
      <div className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full wash-terracotta" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial headline & CTA */}
        <div className="lg:col-span-7">
          {/* Status badge */}
          <div
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-sand shadow-sm mb-8 ${revealCls}`}
            style={{ transitionDelay: '0.05s' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-forest opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-forest" />
            </span>
            <span className="font-mono text-[11px] font-medium text-stone tracking-wide uppercase">
              Open to Software Engineering Co-op · {profile.location}
            </span>
          </div>

          {/* Name */}
          <h1
            className={`font-display font-semibold text-ink tracking-[-0.03em] leading-[0.98] mb-6 ${revealCls}`}
            style={{ fontSize: 'clamp(3rem, 6.8vw, 5.6rem)', transitionDelay: '0.15s' }}
          >
            {profile.firstName}{' '}
            <span className="italic font-normal text-forest block sm:inline">
              {profile.lastName}
              <span className="text-terracotta not-italic">.</span>
            </span>
          </h1>

          {/* Concise value prop */}
          <p
            className={`font-sans text-lg md:text-xl text-stone leading-relaxed max-w-xl mb-9 ${revealCls}`}
            style={{ transitionDelay: '0.25s' }}
          >
            <span className="text-ink font-semibold">{profile.role}</span> at the{' '}
            {profile.university}, specializing in Cybersecurity. {profile.summary}
          </p>

          {/* Actions */}
          <div
            className={`flex flex-wrap items-center gap-3.5 ${revealCls}`}
            style={{ transitionDelay: '0.35s' }}
          >
            <Link
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-forest text-paper font-sans text-sm font-semibold hover:bg-forest-dark transition-all shadow-sm hover:shadow-md no-underline group"
            >
              <span>View Featured Work</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface border border-sand-dark text-ink font-sans text-sm font-semibold hover:border-forest hover:text-forest transition-colors no-underline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-stone hover:text-forest font-mono text-xs transition-colors"
              title="Copy email address"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>{copied ? 'Copied!' : profile.email}</span>
            </button>
          </div>
        </div>

        {/* Right: Recruiter Quick-Scan Card */}
        <div
          className={`lg:col-span-5 ${revealCls}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <div className="bg-surface border border-sand rounded-2xl p-6 md:p-7 shadow-editorial-lg relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-forest via-forest-light to-terracotta" />

            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-taupe">
                Recruiter Snapshot
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-terracotta-soft text-terracotta font-mono text-[11px] font-medium">
                ★ {profile.honor}
              </span>
            </div>

            <div className="space-y-4">
              {/* Highlighted Projects */}
              <div className="pb-4 border-b border-sand">
                <div className="font-mono text-[10px] uppercase tracking-widest text-taupe mb-2.5">
                  Spotlight Projects
                </div>
                <div className="space-y-2.5">
                  <Link
                    href="#cura"
                    className="flex items-center justify-between p-3 rounded-xl bg-paper border border-sand hover:border-forest transition-colors no-underline group"
                  >
                    <div>
                      <div className="font-sans text-sm font-bold text-ink group-hover:text-forest transition-colors">
                        Cura
                      </div>
                      <div className="font-sans text-xs text-stone">
                        AI ER Triage · React Native & Supabase
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-forest font-medium shrink-0">
                      Jump →
                    </span>
                  </Link>

                  <Link
                    href="#focusin"
                    className="flex items-center justify-between p-3 rounded-xl bg-paper border border-sand hover:border-terracotta transition-colors no-underline group"
                  >
                    <div>
                      <div className="font-sans text-sm font-bold text-ink group-hover:text-terracotta transition-colors">
                        FocusIn
                      </div>
                      <div className="font-sans text-xs text-stone">
                        GDSC Hackathon · Gemini AI Chrome Extension
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-terracotta font-medium shrink-0">
                      Jump →
                    </span>
                  </Link>
                </div>
              </div>

              {/* Education */}
              <div className="pb-4 border-b border-sand">
                <div className="font-mono text-[10px] uppercase tracking-widest text-taupe mb-1">
                  Education
                </div>
                <div className="font-sans text-sm font-semibold text-ink">
                  B.Comp, Software Engineering (Co-op)
                </div>
                <div className="font-sans text-xs text-stone mt-0.5">
                  {profile.university} · {profile.graduation}
                </div>
              </div>

              {/* Core Stack */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-taupe mb-2">
                  Primary Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Python', 'C', 'JavaScript', 'Java', 'SQL', 'Docker', 'REST APIs'].map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-linen text-ink font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
