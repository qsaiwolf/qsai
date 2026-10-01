import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Stats from '@/components/Stats'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import OpenSource from '@/components/OpenSource'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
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
      
      <Footer />
    </main>
  )
}

