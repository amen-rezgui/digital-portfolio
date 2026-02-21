import { Trophy } from 'lucide-react'
import { resumeData } from '../data/resumeData'

export default function Awards() {
  return (
    <section id="awards" style={{ padding: '80px 20px', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Awards & Recognition</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {resumeData.awards.map((award, index) => (
            <div
              key={index}
              style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  padding: '12px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Trophy size={24} color="white" />
                </div>
                <span style={{
                  background: '#fef3c7',
                  color: '#92400e',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  {award.year}
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#0a1929' }}>
                {award.title}
              </h3>
              <p style={{ color: '#0066cc', fontWeight: '600', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                {award.issuer}
              </p>
              <p style={{ color: '#4a5568', lineHeight: '1.6', fontSize: '0.95rem' }}>
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
