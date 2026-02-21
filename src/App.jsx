import Hero from './components/Hero'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import OpenSource from './components/OpenSource'
import Skills from './components/Skills'
import Education from './components/Education'
import Awards from './components/Awards'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import SectionNavigator from './components/SectionNavigator'
import DownloadResume from './components/DownloadResume'

function App() {
  return (
    <div className="app">
      <Hero />
      <Projects />
      <OpenSource />
      <Expertise />
      <Skills />
      <Education />
      <Awards />
      <Certifications />
      <Contact />
      <SectionNavigator />
      <DownloadResume />
    </div>
  )
}

export default App
