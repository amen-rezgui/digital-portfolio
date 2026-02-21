import { GraduationCap } from 'lucide-react'
import { resumeData } from '../data/resumeData'

export default function Education() {
  return (
    <section id="education" style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Education</h2>
      <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
        {resumeData.education.map((edu, index) => (
          <div key={index} style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            borderLeft: '4px solid #0066cc'
          }}>
            <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0
              }}>
                <GraduationCap size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#0a1929' }}>
                  {edu.degree}
                </h3>
                <p style={{ fontSize: '1.1rem', color: '#0066cc', marginBottom: '0.5rem' }}>
                  {edu.field}
                </p>
                <p style={{ color: '#4a5568', marginBottom: '0.25rem' }}>
                  {edu.institution}
                </p>
                <p style={{ color: '#718096', fontSize: '0.95rem' }}>
                  {edu.year}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
