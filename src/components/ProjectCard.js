export default function ProjectCard({ project, delay = 0 }) {
	const { num, year, name, desc, tags, highlights, github, githubLabel = 'View Code' } = project
  
	return (
	  <div
		className="reveal relative overflow-hidden group transition-colors duration-300 p-9 hover:bg-navy flex flex-col"
		style={{ background: '#0a0f1e', transitionDelay: `${delay}s` }}
	  >
		{/* Bottom accent on hover */}
		<div
		  className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
		  style={{ background: 'linear-gradient(90deg,#3b82f6,#38bdf8)' }}
		/>
  
		{/* Number + link row */}
		<div className="flex justify-between items-center mb-4">
		  <div className="font-mono text-white-muted text-xs tracking-widest uppercase">
			Project — {num} / {year}
		  </div>
		  {github && (
			<a
			  href={github}
			  target="_blank"
			  rel="noreferrer"
			  className="inline-flex items-center gap-1.5 font-mono text-xs text-white-muted hover:text-blue-glow transition-colors duration-200 no-underline group/link"
			>
			  <svg
				xmlns="http://www.w3.org/2000/svg"
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="currentColor"
			  >
				<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
			  </svg>
			  <span>{githubLabel}</span>
			  <span className="opacity-0 group-hover/link:opacity-100 transition-opacity duration-200">↗</span>
			</a>
		  )}
		</div>
  
		<h3 className="font-syne font-bold text-2xl text-white mb-3 tracking-tight leading-tight">{name}</h3>
		<p className="font-mono text-white-dim text-xs leading-relaxed mb-5">{desc}</p>
  
		<div className="flex flex-wrap gap-1.5 mb-6">
		  {tags.map((t, i) => (
			<span key={i} className="font-mono text-cyan text-xs px-2.5 py-1 border border-cyan/25">{t}</span>
		  ))}
		</div>
  
		<ul className="space-y-2 list-none m-0 p-0">
		  {highlights.map((h, i) => (
			<li key={i} className="font-mono text-white-dim text-xs leading-relaxed flex gap-3">
			  <span className="text-blue-bright shrink-0 mt-0.5">—</span>
			  {h}
			</li>
		  ))}
		</ul>
	  </div>
	)
  }