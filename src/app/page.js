import Nav        from '@/components/Nav'
import Hero       from '@/components/Hero'
import StatsBar   from '@/components/StatsBar'
import Projects   from '@/components/Projects'
import Skills     from '@/components/Skills'
import Experience from '@/components/Experience'
import Education  from '@/components/Education'
import Contact    from '@/components/Contact'
import Footer     from '@/components/Footer'
import RevealInit from '@/components/RevealInit'

export default function Home() {
  return (
    <main className="relative bg-paper text-ink min-h-screen">
      <RevealInit />

      <Nav />
      <Hero />
      <StatsBar />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
