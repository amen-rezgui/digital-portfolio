import { Mail, Linkedin, Github } from 'lucide-react'
import { resumeData } from '../data/resumeData'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact</h2>
      <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
        Interested in a collaboration or project? Feel free to contact me.
      </p>
      <div className="contact-info">
        <div className="contact-item">
          <div className="icon">
            <Mail size={24} />
          </div>
          <a href={`mailto:${resumeData.personal.email}`}>{resumeData.personal.email}</a>
        </div>
        <div className="contact-item">
          <div className="icon">
            <Linkedin size={24} />
          </div>
          <a href={`https://${resumeData.personal.linkedin}`} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="contact-item">
          <div className="icon">
            <Github size={24} />
          </div>
          <a href={`https://${resumeData.personal.github}`} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
