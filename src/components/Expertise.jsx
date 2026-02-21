import { Network, Cpu, Shield, Workflow } from 'lucide-react'
import { resumeData } from '../data/resumeData'

const iconMap = {
  "HMI/SCADA Development": <Network size={28} />,
  "Industrial Protocols": <Cpu size={28} />,
  "Data & Traceability": <Workflow size={28} />,
  "Retrofit & Integration": <Shield size={28} />
}

export default function Expertise() {
  return (
    <section id="expertise" style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto', background: 'white' }}>
      <h2>Areas of Expertise</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        marginTop: '3rem'
      }}>
        {resumeData.expertise.map((item, index) => (
          <div key={index} style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            transition: 'transform 0.3s, box-shadow 0.3s',
            borderTop: '4px solid #0066cc'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)'
            e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              {iconMap[item.category]}
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: '#0a1929' }}>
              {item.category}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {item.skills.map((skill, i) => (
                <li key={i} style={{
                  padding: '0.5rem 0',
                  paddingLeft: '1.5rem',
                  position: 'relative',
                  color: '#4a5568'
                }}>
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    color: '#00a3e0',
                    fontWeight: 'bold'
                  }}>▸</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
