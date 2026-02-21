import { resumeData } from '../data/resumeData'

const RadarChart = ({ data }) => {
  const size = 700
  const center = size / 2
  const maxRadius = size / 2 - 120
  const levels = 5
  const categories = Object.keys(data)
  const angleStep = (2 * Math.PI) / categories.length

  const getPoint = (index, value) => {
    const angle = angleStep * index - Math.PI / 2
    const radius = (value / 100) * maxRadius
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle)
    }
  }

  const getLabelPoint = (index) => {
    const angle = angleStep * index - Math.PI / 2
    const radius = maxRadius + 80
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle)
    }
  }

  const dataPoints = categories.map((cat, i) => getPoint(i, data[cat].level))
  const pathData = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'

  return (
    <svg viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', height: 'auto', maxWidth: '700px' }}>
      {[...Array(levels)].map((_, i) => {
        const r = ((i + 1) / levels) * maxRadius
        return (
          <circle
            key={i}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
          />
        )
      })}

      {categories.map((_, i) => {
        const point = getPoint(i, 100)
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={point.x}
            y2={point.y}
            stroke="#cbd5e0"
            strokeWidth="2"
          />
        )
      })}

      <path
        d={pathData}
        fill="rgba(0, 102, 204, 0.3)"
        stroke="#0066cc"
        strokeWidth="4"
      />

      {dataPoints.map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r="8"
          fill="#0066cc"
          stroke="white"
          strokeWidth="3"
        />
      ))}

      {categories.map((cat, i) => {
        const labelPoint = getLabelPoint(i)
        const level = data[cat].level
        const angle = angleStep * i - Math.PI / 2
        const isTop = Math.abs(angle + Math.PI / 2) < 0.1
        const isBottom = Math.abs(angle - Math.PI / 2) < 0.1
        
        // Split long labels
        const words = cat.split(' ')
        const lines = []
        if (words.length > 2) {
          lines.push(words.slice(0, 2).join(' '))
          lines.push(words.slice(2).join(' '))
        } else {
          lines.push(cat)
        }
        
        return (
          <g key={i}>
            {lines.map((line, idx) => (
              <text
                key={idx}
                x={labelPoint.x}
                y={(isTop ? labelPoint.y - 20 : isBottom ? labelPoint.y + 20 : labelPoint.y - 10) + (idx * 16)}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#2d3748"
                fontSize="13"
                fontWeight="700"
              >
                {line}
              </text>
            ))}
            <text
              x={labelPoint.x}
              y={(isTop ? labelPoint.y - 20 : isBottom ? labelPoint.y + 20 : labelPoint.y - 10) + (lines.length * 16) + 8}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#0066cc"
              fontSize="16"
              fontWeight="700"
            >
              {level}%
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Technical Skills</h2>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '3rem'
        }}>
          <RadarChart data={resumeData.skills} />
        </div>
      </div>
    </section>
  )
}
