import { LangProvider } from './i18n/LangContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Process from './components/Process'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <LangProvider>
      <div className="relative min-h-screen text-cream selection:bg-gold/40">
        <Header />
        <main>
          <Hero />
          <Projects />
          <About />
          <Capabilities />
          <Process />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
