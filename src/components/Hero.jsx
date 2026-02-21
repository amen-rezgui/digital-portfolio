import { resumeData } from '../data/resumeData'
import { getImagePath } from '../utils/getImagePath'

export default function Hero() {
  const profileImage = getImagePath('/images/profile.jpeg')

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <img 
          src={profileImage} 
          alt="Profile"
          style={{
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '4px solid rgba(0, 163, 224, 0.5)',
            marginBottom: '2rem',
            boxShadow: '0 8px 30px rgba(0, 102, 204, 0.3)'
          }}
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <h1>{resumeData.personal.name}</h1>
        <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', marginTop: '1rem' }}>{resumeData.personal.title}</h2>
        <p className="subtitle">{resumeData.personal.subtitle}</p>
        <p>
          {resumeData.personal.summary}
        </p>
      </div>
    </section>
  )
}
