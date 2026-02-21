import { Award } from 'lucide-react'
import { resumeData } from '../data/resumeData'

export default function Certifications() {
  return (
    <section id="certifications" style={{ 
      padding: '80px 20px', 
      maxWidth: '1200px', 
      margin: '0 auto'
    }}>
      <h2>Certifications</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        {resumeData.certifications.map((cert, index) => (
          <div key={index} style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            transition: 'transform 0.3s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #ff6b35, #f7931e)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              marginBottom: '1.5rem'
            }}>
              <Award size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: '#0a1929' }}>
              {cert.name}
            </h3>
            <p style={{ color: '#4a5568', marginBottom: '0.5rem' }}>
              {cert.issuer}
            </p>
            <p style={{ 
              color: 'white',
              background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              display: 'inline-block',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              {cert.year}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
