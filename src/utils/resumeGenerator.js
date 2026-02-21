import { resumeData } from '../data/resumeData'

export const generateATSFriendlyText = () => {
  const { personal, expertise, projects, skills } = resumeData
  
  let text = `${personal.name}\n`
  text += `${personal.title}\n`
  text += `Email: ${personal.email}\n`
  text += `LinkedIn: ${personal.linkedin}\n`
  text += `GitHub: ${personal.github}\n\n`
  
  text += `PROFESSIONAL SUMMARY\n`
  text += `${personal.summary}\n\n`
  
  text += `AREAS OF EXPERTISE\n`
  expertise.forEach(area => {
    text += `\n${area.category}\n`
    area.skills.forEach(skill => {
      text += `• ${skill}\n`
    })
  })
  
  text += `\nPROFESSIONAL EXPERIENCE & PROJECTS\n`
  projects.forEach(project => {
    text += `\n${project.title}\n`
    text += `Situation: ${project.situation}\n`
    text += `Task: ${project.task}\n`
    text += `Action: ${project.action}\n`
    text += `Result: ${project.result}\n`
    text += `Technologies: ${project.technologies.join(', ')}\n`
  })
  
  text += `\nTECHNICAL SKILLS\n`
  Object.entries(skills).forEach(([category, items]) => {
    text += `\n${category}\n`
    text += `${items.join(' • ')}\n`
  })
  
  text += `\nEDUCATION\n`
  resumeData.education.forEach(edu => {
    text += `\n${edu.degree} - ${edu.field}\n`
    text += `${edu.institution} (${edu.year})\n`
  })
  
  text += `\nCERTIFICATIONS\n`
  resumeData.certifications.forEach(cert => {
    text += `\n${cert.name}\n`
    text += `${cert.issuer} - ${cert.year}\n`
  })
  
  return text
}

export const downloadTextFile = (content, filename) => {
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const downloadResume = (format = 'txt') => {
  const content = generateATSFriendlyText()
  const filename = `${resumeData.personal.name.replace(/\s+/g, '_')}_Resume.${format}`
  downloadTextFile(content, filename)
}
