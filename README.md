# Wasayuddin Syed — Portfolio

Personal software engineering portfolio website designed for hiring managers and recruiters, highlighting featured projects (**Cura** and **FocusIn**), systems and data engineering work, technical skills, experience, and education.

**Live Site:** [wasayuddinsyed.me](https://wasayuddinsyed.me)

---

## Highlights

- **Warm Editorial Theme** — Alabaster paper (`#F7F4EE`), ivory surfaces (`#FFFCF7`), linen section bands (`#EFEAE0`), deep espresso ink (`#1C1B18`), botanical forest green (`#1E4D3B`), and burnished terracotta (`#C05A37`).
- **Recruiter-First Hero** — Availability status badge, one-click email copy, and a **Recruiter Snapshot** card with direct jump links to flagship projects, education, and core stack.
- **Interactive Project Showcases**
  - **Cura** — Full case study of the mobile-first ER triage platform with an interactive **Live Queue Simulation** demonstrating dynamic CTAS priority aging (`baseScore + minsWaiting × WAIT_WEIGHT[ctas]`).
  - **FocusIn** — GDSC Hackathon AI study-blocker extension with an interactive **Gemini AI quiz gate** preview.
  - **More Engineering Projects** — Dedicated cards for **Treasure Runner** (C / Python MVC dungeon game) and **Job Vacancies Data Project** (10GB+ → 30KB Pandas pipeline).
- **Responsive Navigation & Scroll Reveal** — Sticky glass header with mobile drawer menu, subtle IntersectionObserver reveal animations, and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer      | Technology                                               |
|------------|----------------------------------------------------------|
| Framework  | Next.js 16 (App Router, Turbopack)                       |
| UI         | React 19                                                 |
| Styling    | Tailwind CSS v3                                          |
| Fonts      | Fraunces, Plus Jakarta Sans & JetBrains Mono (`next/font/google`) |
| Language   | JavaScript                                               |
| Hosting    | Vercel (auto-deploys on push to `main`)                  |

---

## Project Structure

```
Portfolio/
├── next.config.js
├── tailwind.config.js        # Custom warm palette, typography, shadows & animations
├── postcss.config.js
├── jsconfig.json             # @/ → ./src/ path alias
├── package.json
└── src/
    ├── app/
    │   ├── layout.js         # Root layout, Google Fonts & metadata
    │   ├── page.js           # Home page composing all sections
    │   └── globals.css       # Tailwind directives, dot grid, slider & reveal styles
    ├── data/
    │   └── portfolio.js      # Centralized profile, projects, skills, experience & courses
    └── components/
        ├── Nav.js            # Sticky navbar with scroll state & mobile drawer
        ├── Hero.js           # Headline, CTAs, email copy & Recruiter Snapshot card
        ├── StatsBar.js       # Key highlights strip
        ├── SectionHeader.js  # Numbered editorial section headers
        ├── Projects.js       # Cura & FocusIn flagships + additional projects grid
        ├── CuraPreview.js    # Interactive CTAS dynamic priority queue simulator
        ├── FocusInPreview.js # Interactive Chrome extension quiz gate mockup
        ├── ProjectCard.js    # Reusable card for Treasure Runner & Job Vacancies
        ├── Skills.js         # Categorized technical skills grid
        ├── Experience.js     # Work experience timeline card
        ├── Education.js      # University of Guelph degree, Dean's List & coursework
        ├── Contact.js        # Featured contact CTA card (Email, Phone, GitHub, LinkedIn)
        ├── Footer.js         # Site footer
        └── RevealInit.js     # Client-side scroll-reveal IntersectionObserver
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# → http://localhost:3000

# 3. Build & run the production server locally
npm run build
npm start

# 4. Lint
npm run lint
```

---

## Updating Content

All portfolio copy and links live in [`src/data/portfolio.js`](src/data/portfolio.js):

- `profile` — Name, role, university, contact info, GitHub/LinkedIn URLs, and bio summary.
- `stats` — Metrics shown in the bar below the hero.
- `featuredProjects` — Full details, metrics, highlights, tech tags, and links for **Cura** and **FocusIn**.
- `otherProjects` — Cards for **Treasure Runner** and **Job Vacancies Data Project**.
- `skills`, `experience`, and `courses` — Technical toolkit, work history, and relevant coursework.

Edit `src/data/portfolio.js` and push to `main` — no component changes needed.

---

## Deployment

Hosted on **Vercel** and connected directly to `Wasay09/Portfolio`:

1. Commit and push changes to the `main` branch on GitHub.
2. Vercel automatically builds (`next build`) and deploys to [wasayuddinsyed.me](https://wasayuddinsyed.me).

---

## Contact

- **Website:** [wasayuddinsyed.me](https://wasayuddinsyed.me)
- **GitHub:** [github.com/Wasay09](https://github.com/Wasay09)
- **LinkedIn:** [linkedin.com/in/wasay-syed-2b3500331](https://www.linkedin.com/in/wasay-syed-2b3500331/)
- **Email:** [wasaysyed09@outlook.com](mailto:wasaysyed09@outlook.com)
