import { profile } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-sand bg-linen/60">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
        <div className="font-sans text-sm text-stone">
          © 2026 <span className="font-semibold text-ink">{profile.fullName}</span>
          <span className="mx-2 text-sand-dark">·</span>
          {profile.location}
        </div>
        <div className="font-mono text-xs text-taupe">
          {profile.university} · Software Engineering (Co-op)
        </div>
      </div>
    </footer>
  )
}
