import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Technology from './components/Technology'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Stats from './components/Stats'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Education from './components/Education'
import ScrollProgress from './components/animations/ScrollProgress'
import AnimatedBackground from './components/animations/AnimatedBackground'

const App = () => {
  return (
    // reducedMotion="user" turns off transform animations for visitors who
    // enabled "reduce motion" in their OS settings.
    <MotionConfig reducedMotion='user'>
      <div className='overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900'>
        <ScrollProgress />
        <AnimatedBackground />
        <div className='container mx-auto px-8'>
          <header>
            <Navbar/>
          </header>
          <main>
          <Hero/>
          <Stats/>
          <About/>
          <Technology/>
          <Skills/>
          <Experience/>
          <Projects/>
          <Achievements/>
          <Education/>
          <Contact/>
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
