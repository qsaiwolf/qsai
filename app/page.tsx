import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Stats from '@/components/Stats'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import OpenSource from '@/components/OpenSource'
import Contact from '@/components/Contact'
import KeyboardShortcuts from '@/components/KeyboardShortcuts'
import ParticleBackground from '@/components/ParticleBackground'
import Preloader from '@/components/Preloader'

export default function Home() {
  return (
    <main style={{ position: "relative" }}>
      <Preloader />
      <ParticleBackground />
      <KeyboardShortcuts />
      <Navbar />

      <Hero />
      <About />
      <Stats />
      <Skills />
      <Experience />
      <Projects />
      <OpenSource />
      <Contact />
      
      <footer style={{ textAlign: 'center', padding: 'clamp(1.5rem, 4vw, 3rem) 1.25rem', borderTop: '1px solid var(--surface-border)', color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 2vw, 0.95rem)' }}>
        <p>© {new Date().getFullYear()} Qsai. Built with Next.js &amp; Modern Aesthetics.</p>
      </footer>
    </main>
  )
}

