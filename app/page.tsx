import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import OpenSource from '@/components/OpenSource'
import Contact from '@/components/Contact'
import ParticleBackground from '@/components/ParticleBackground'

export default function Home() {
  return (
    <main style={{ position: "relative" }}>
      <ParticleBackground />
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        padding: '1.5rem 2rem', 
        background: 'rgba(9, 10, 15, 0.8)', 
        backdropFilter: 'blur(12px)',
        zIndex: 100,
        borderBottom: '1px solid var(--surface-border)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.5rem', letterSpacing: '-0.05em' }}>
            Qsai<span style={{ color: 'var(--primary)' }}>.</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#about" style={{ fontSize: '0.9rem', fontWeight: 500 }}>About</a>
            <a href="#experience" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Experience</a>
            <a href="#projects" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Projects</a>
            <a href="#open-source" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Open Source</a>
            <a href="#contact" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Contact</a>
          </div>
        </div>
      </nav>

      <Hero />
      <About />
      <Experience />
      <Projects />
      <OpenSource />
      <Contact />
      
      <footer style={{ textAlign: 'center', padding: '3rem 2rem', borderTop: '1px solid var(--surface-border)', color: 'var(--text-muted)' }}>
        <p>© {new Date().getFullYear()} Qsai. Built with Next.js & Modern Aesthetics.</p>
      </footer>
    </main>
  )
}
