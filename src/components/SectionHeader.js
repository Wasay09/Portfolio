export default function SectionHeader({ num, eyebrow, title, subtitle }) {
  return (
    <div className="reveal mb-12 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-medium text-terracotta tracking-widest">
          {num}
        </span>
        <span className="w-8 h-px bg-terracotta/50" />
        <span className="font-mono text-xs uppercase tracking-widest text-taupe">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink tracking-[-0.02em] leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-base text-stone max-w-2xl mt-3 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
