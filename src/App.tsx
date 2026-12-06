import { navItems } from './data/cv'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useTheme } from './hooks/useTheme'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { SpaceBackdrop } from './components/SpaceBackdrop'

const SECTION_IDS = navItems.map((item) => item.id)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useScrollSpy(SECTION_IDS)

  return (
    <>
      <SpaceBackdrop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header theme={theme} activeSection={activeSection} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
