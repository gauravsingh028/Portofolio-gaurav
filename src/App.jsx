import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Education from './components/sections/Education'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Certificates from './components/sections/Certificates'
import Achievements from './components/sections/Achievements'
import Competitive from './components/sections/Competitive'
import Training from './components/sections/Training'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Global grid bg */}
      <div className="fixed inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none z-0" />
      <div className="relative z-10">
        <Navbar dark={dark} toggle={toggle} />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certificates />
          <Achievements />
          <Competitive />
          <Training />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
