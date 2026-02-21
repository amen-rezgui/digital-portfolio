import { useState, useEffect } from 'react'
import { Home, FolderKanban, Heart, Lightbulb, Code, GraduationCap, Trophy, Award, Mail } from 'lucide-react'

const sections = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'projects', label: 'Professional Projects', icon: FolderKanban },
  { id: 'opensource', label: 'Personal Contributions', icon: Heart },
  { id: 'expertise', label: 'Expertise', icon: Lightbulb },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'awards', label: 'Awards', icon: Trophy },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail }
]

export default function SectionNavigator() {
  const [currentSection, setCurrentSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      
      // Si on est tout en haut
      if (scrollY < 100) {
        setCurrentSection(0)
        return
      }
      
      // Si on est tout en bas (dans les derniers 50px)
      if (scrollY + windowHeight >= documentHeight - 50) {
        setCurrentSection(sections.length - 1)
        return
      }
      
      // Sinon, trouver la section active basée sur scrollPosition
      const scrollPosition = scrollY + 300
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id)
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(i)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 1000,
      display: 'flex',
      gap: 'clamp(4px, 1vw, 8px)',
      background: 'rgba(255, 255, 255, 0.95)',
      padding: 'clamp(6px, 1.5vw, 8px)',
      borderRadius: '30px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      maxWidth: 'calc(100vw - 20px)',
      overflowX: 'auto',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }}>
      {sections.map((section, index) => {
        const Icon = section.icon
        return (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            title={section.label}
            style={{
              padding: 'clamp(8px, 2vw, 10px)',
              background: currentSection === index ? 'linear-gradient(135deg, #0066cc, #00a3e0)' : 'transparent',
              color: currentSection === index ? 'white' : '#0066cc',
              border: 'none',
              borderRadius: '50%',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 'clamp(32px, 8vw, 40px)',
              minHeight: 'clamp(32px, 8vw, 40px)',
              flexShrink: 0
            }}
            onMouseOver={(e) => {
              if (currentSection !== index) {
                e.currentTarget.style.background = '#e6f2ff'
              }
            }}
            onMouseOut={(e) => {
              if (currentSection !== index) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <Icon size={window.innerWidth < 480 ? 16 : 20} />
          </button>
        )
      })}
    </nav>
  )
}
