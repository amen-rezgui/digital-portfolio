import { Download } from 'lucide-react'
import { resumeData } from '../data/resumeData'
import jsPDF from 'jspdf'

export default function DownloadResume() {
  const generatePDFResume = () => {
    const { personal, professionalProjects, personalContributions, skills, education, certifications, awards } = resumeData
    const doc = new jsPDF()
    
    let y = 20
    const margin = 20
    const pageWidth = doc.internal.pageSize.width
    const maxWidth = pageWidth - 2 * margin
    
    // Helper function to add text with auto page break
    const addText = (text, fontSize, isBold = false, color = [0, 0, 0]) => {
      doc.setFontSize(fontSize)
      doc.setFont('helvetica', isBold ? 'bold' : 'normal')
      doc.setTextColor(...color)
      
      const lines = doc.splitTextToSize(text, maxWidth)
      lines.forEach(line => {
        if (y > 270) {
          doc.addPage()
          y = 20
        }
        doc.text(line, margin, y)
        y += fontSize * 0.5
      })
    }
    
    const addSpace = (space = 5) => {
      y += space
    }
    
    // Header
    addText(personal.name.toUpperCase(), 20, true, [0, 102, 204])
    addText(personal.title, 14, false, [0, 102, 204])
    addText(personal.subtitle, 10, false, [100, 100, 100])
    addSpace(8)
    
    // Contact
    addText('CONTACT', 12, true)
    addSpace(2)
    addText(`Email: ${personal.email}`, 10)
    addText(`LinkedIn: ${personal.linkedin}`, 10)
    addText(`GitHub: ${personal.github}`, 10)
    if (personal.portfolioUrl) {
      addText(`Portfolio: ${personal.portfolioUrl}`, 10)
    }
    addSpace(8)
    
    // Professional Summary
    addText('PROFESSIONAL SUMMARY', 12, true)
    addSpace(2)
    addText(personal.summary, 10)
    addSpace(8)
    
    // Technical Skills
    addText('TECHNICAL SKILLS', 12, true)
    addSpace(2)
    Object.entries(skills).forEach(([category, data]) => {
      addText(`${category}: ${data.items.join(', ')}`, 10)
    })
    addSpace(8)
    
    // Professional Experience
    addText('PROFESSIONAL EXPERIENCE', 12, true)
    addSpace(4)
    
    const projectsByCompany = {}
    professionalProjects.filter(p => p.visible !== false).forEach(project => {
      if (!projectsByCompany[project.company]) {
        projectsByCompany[project.company] = []
      }
      projectsByCompany[project.company].push(project)
    })
    
    Object.entries(projectsByCompany).forEach(([company, projects]) => {
      const allYears = []
      projects.forEach(p => {
        const yearParts = p.year.split('-').map(y => y.trim())
        allYears.push(parseInt(yearParts[0]))
        if (yearParts.length > 1) {
          allYears.push(parseInt(yearParts[1]))
        }
      })
      
      const startYear = Math.min(...allYears)
      const endYear = Math.max(...allYears)
      const yearRange = startYear === endYear ? `${startYear}` : `${startYear} - ${endYear}`
      
      addText(company, 11, true)
      addText(yearRange, 10, false, [100, 100, 100])
      addSpace(3)
      
      // Condense all projects into STAR format
      const allTechnologies = [...new Set(projects.flatMap(p => p.technologies))]
      
      addText('Situation:', 10, true)
      projects.forEach(p => {
        addText(`• ${p.situation}`, 10)
      })
      addSpace(2)
      
      addText('Task:', 10, true)
      projects.forEach(p => {
        addText(`• ${p.task}`, 10)
      })
      addSpace(2)
      
      addText('Action:', 10, true)
      projects.forEach(p => {
        addText(`• ${p.action}`, 10)
      })
      addSpace(2)
      
      addText('Result:', 10, true)
      projects.forEach(p => {
        addText(`• ${p.title}: ${p.result}`, 10)
      })
      addSpace(2)
      
      addText(`Technologies: ${allTechnologies.join(', ')}`, 9, false, [100, 100, 100])
      addSpace(2)
      addText(`For detailed project information, visit: ${personal.portfolioUrl}`, 9, false, [0, 102, 204])
      addSpace(6)
    })
    
    // Personal Contributions
    if (personalContributions.filter(p => p.visible !== false).length > 0) {
      addText('PERSONAL PROJECTS & CONTRIBUTIONS', 12, true)
      addSpace(4)
      
      personalContributions.filter(p => p.visible !== false).forEach(project => {
        addText(project.title, 11, true)
        addText(`${project.company} | ${project.year}`, 10, false, [100, 100, 100])
        addSpace(2)
        addText(project.task, 10)
        addSpace(2)
        addText('Key Achievements:', 10, true)
        addText(`• ${project.result}`, 10)
        if (project.award) addText(`• ${project.award}`, 10)
        if (project.patent) addText(`• ${project.patent}`, 10)
        addSpace(2)
        addText(`Technologies: ${project.technologies.join(', ')}`, 9, false, [100, 100, 100])
        addSpace(4)
      })
    }
    
    // Education
    addText('EDUCATION', 12, true)
    addSpace(2)
    education.forEach(edu => {
      addText(`${edu.degree} in ${edu.field}`, 10, true)
      addText(`${edu.institution} | ${edu.year}`, 10, false, [100, 100, 100])
      addSpace(3)
    })
    addSpace(5)
    
    // Awards
    if (awards.length > 0) {
      addText('AWARDS & RECOGNITION', 12, true)
      addSpace(2)
      awards.forEach(award => {
        addText(`${award.title} | ${award.issuer} | ${award.year}`, 10, true)
        addText(award.description, 10)
        addSpace(3)
      })
      addSpace(5)
    }
    
    // Certifications
    addText('CERTIFICATIONS', 12, true)
    addSpace(2)
    certifications.forEach(cert => {
      addText(`${cert.name} | ${cert.issuer} | ${cert.year}`, 10)
    })
    
    return doc
  }

  const handleDownload = () => {
    const doc = generatePDFResume()
    doc.save(`${resumeData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`)
  }

  return (
    <button
      onClick={handleDownload}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: 'clamp(0.75rem, 2vw, 1rem) clamp(1rem, 3vw, 1.5rem)',
        background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        fontSize: 'clamp(0.85rem, 2vw, 1rem)',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(0, 102, 204, 0.4)',
        transition: 'all 0.3s',
        zIndex: 1000,
        whiteSpace: 'nowrap'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 6px 25px rgba(0, 102, 204, 0.5)'
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 102, 204, 0.4)'
      }}
    >
      <Download size={20} />
      Download Resume
    </button>
  )
}
