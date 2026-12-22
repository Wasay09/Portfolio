import { profile } from '@/data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-24 md:py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="reveal bg-forest text-paper rounded-3xl p-8 md:p-14 shadow-editorial-lg relative overflow-hidden">
          {/* Subtle organic highlights inside dark forest card */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-forest-light/45 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-terracotta/25 blur-3xl" />

          <div className="relative z-10 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-paper/10 border border-paper/20 font-mono text-[11px] uppercase tracking-widest text-paper/90 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta-soft" />
              Let&apos;s Work Together
            </span>

            <h2 className="font-display font-semibold text-3xl md:text-5xl text-paper tracking-tight leading-tight mb-4">
              Hiring for Software Engineering Co-op?
            </h2>

            <p className="font-sans text-base text-paper/80 max-w-xl mx-auto leading-relaxed mb-9">
              I&apos;m actively seeking co-op and internship opportunities where I can ship reliable software, learn from strong engineering teams, and contribute from day one. Based in {profile.location} — open to local and remote roles.
            </p>

            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-paper text-forest-dark font-sans text-sm font-bold hover:bg-linen transition-colors no-underline shadow-sm"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>{profile.email}</span>
              </a>

              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-paper/10 border border-paper/25 text-paper font-sans text-sm font-semibold hover:bg-paper/20 transition-colors no-underline"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{profile.phone}</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-paper/10 border border-paper/25 text-paper font-sans text-sm font-semibold hover:bg-paper/20 transition-colors no-underline"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub ↗</span>
              </a>

              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-paper/10 border border-paper/25 text-paper font-sans text-sm font-semibold hover:bg-paper/20 transition-colors no-underline"
                >
                  <span>LinkedIn ↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
