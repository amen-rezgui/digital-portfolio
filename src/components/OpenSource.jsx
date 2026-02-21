import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Loader, Github, Heart } from 'lucide-react'
import { resumeData } from '../data/resumeData'
import { getImagePath } from '../utils/getImagePath'

export default function OpenSource() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  
  const visibleProjects = resumeData.personalContributions.filter(p => p.visible !== false)
  const project = visibleProjects[currentIndex]
  
  const images = project.files 
    ? (Array.isArray(project.files) ? project.files.map(getImagePath) : [getImagePath(project.files)])
    : (project.image ? [getImagePath(project.image)] : [])
  
  const hasDefaultIcon = images.length === 0

  const isVideo = (url) => {
    return url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.ogg')
  }

  useEffect(() => {
    if (hasDefaultIcon || images.length === 0) {
      setIsLoading(false)
      return
    }
    
    setIsLoading(true)
    const currentFile = images[currentImageIndex]
    
    if (!currentFile || isVideo(currentFile)) {
      setIsLoading(false)
      return
    }
    
    const img = new Image()
    img.src = currentFile
    img.onload = () => setIsLoading(false)
    img.onerror = () => setIsLoading(false)
  }, [currentIndex, currentImageIndex])

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % visibleProjects.length)
    setCurrentImageIndex(0)
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + visibleProjects.length) % visibleProjects.length)
    setCurrentImageIndex(0)
  }

  return (
    <section id="opensource" style={{ padding: '80px 20px', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Personal Contributions</h2>
        
        <div style={{
          display: 'flex',
          flexDirection: 'row-reverse',
          gap: '2rem',
          alignItems: 'center',
          marginTop: '3rem',
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
          minHeight: '400px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            flex: '1 1 300px',
            minWidth: '300px',
            maxWidth: '500px',
            position: 'relative',
            minHeight: '300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {hasDefaultIcon ? (
              <div style={{
                width: '100%',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
              }}>
                <Heart size={120} color="white" strokeWidth={1.5} fill="white" />
              </div>
            ) : (
              <>
                {isLoading && (
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10
                  }}>
                    <Loader size={48} style={{ animation: 'spin 1s linear infinite', color: '#0066cc' }} />
                  </div>
                )}
                {isVideo(images[currentImageIndex]) ? (
                  <video
                    src={images[currentImageIndex]}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                      opacity: isLoading ? 0 : 1,
                      transition: 'opacity 0.3s'
                    }}
                  />
                ) : (
                  <img 
                    src={images[currentImageIndex]} 
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: 'auto',
                      objectFit: 'contain',
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                      opacity: isLoading ? 0 : 1,
                      transition: 'opacity 0.3s'
                    }}
                  />
                )}
              </>
            )}
          </div>

          <div style={{ flex: '1 1 400px', minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', margin: 0, color: '#0a1929' }}>
                {project.title}
              </h3>
              <span style={{
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '600',
                background: project.status === 'Deployed' ? '#d4edda' : '#fff3cd',
                color: project.status === 'Deployed' ? '#155724' : '#856404',
                border: `1px solid ${project.status === 'Deployed' ? '#c3e6cb' : '#ffeaa7'}`,
                whiteSpace: 'nowrap'
              }}>
                {project.status}
              </span>
            </div>
            
            {(project.company || project.year) && (
              <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#4a5568' }}>
                {project.company && <span><strong>Context:</strong> {project.company}</span>}
                {project.year && <span><strong>Year:</strong> {project.year}</span>}
              </div>
            )}
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                <strong style={{ color: '#0066cc' }}>Situation:</strong> {project.situation}
              </p>
              <p style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                <strong style={{ color: '#0066cc' }}>Task:</strong> {project.task}
              </p>
              <p style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                <strong style={{ color: '#0066cc' }}>Action:</strong> {project.action}
              </p>
              <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem', color: '#2c5282', fontWeight: '600' }}>
                <strong>Result:</strong> {project.result}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {project.technologies.map((tech, i) => (
                <span key={i} style={{
                  background: '#f5f7fa',
                  color: '#0066cc',
                  padding: '0.4rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  border: '1px solid #e2e8f0'
                }}>
                  {tech}
                </span>
              ))}
            </div>

            {(project.patent || project.award) && (
              <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                {project.patent && (
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#1e40af' }}>
                    <strong>🏆 Patent:</strong> {project.patent}
                  </p>
                )}
                {project.award && (
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#1e40af' }}>
                    <strong>🥇 Award:</strong> {project.award}
                  </p>
                )}
              </div>
            )}

            {project.github && (
              <a 
                href={`https://${project.github}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: '#24292e',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#000'}
                onMouseOut={(e) => e.currentTarget.style.background = '#24292e'}
              >
                <Github size={20} />
                View on GitHub
              </a>
            )}
          </div>
        </div>

        {visibleProjects.length > 1 && (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 'clamp(1rem, 3vw, 2rem)',
              marginTop: '3rem',
              flexWrap: 'wrap'
            }}>
              <button onClick={prevProject} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                background: 'white',
                color: '#0066cc',
                border: '2px solid #0066cc',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}>
                <ChevronLeft size={20} />
                Previous
              </button>

              <div style={{ color: '#4a5568', fontSize: '1rem', fontWeight: '600' }}>
                {currentIndex + 1} / {visibleProjects.length}
              </div>

              <button onClick={nextProject} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                background: 'linear-gradient(135deg, #0066cc, #00a3e0)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 4px 12px rgba(0, 102, 204, 0.3)'
              }}>
                Next
                <ChevronRight size={20} />
              </button>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '2rem'
            }}>
              {visibleProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    background: index === currentIndex ? '#0066cc' : '#cbd5e0',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
