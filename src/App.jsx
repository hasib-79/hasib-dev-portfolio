
import Navbar from "./layout/Navbar"
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Highlights from './sections/Highlights'
import Contact from './sections/Contact'
import Footer from "./layout/Footer"
import Skills from "./sections/Skills"

function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Main content sections are rendered in the order they appear on the page. */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Highlights />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
