import { Satellite } from 'lucide-react'
import { experience } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Experience.css'

export default function Experience() {
  const headerRef = useReveal()
  const cardRef = useReveal()

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="reveal" ref={headerRef}>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I've Worked</h2>
          <p className="section-subtitle">
            Real-world exposure through ISRO-sponsored research on India's space missions.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article key={job.role} className="timeline-card glass-card reveal" ref={cardRef}>
              <div className="timeline-marker">
                <Satellite size={20} />
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <span className="tag tag-gold">{job.badge}</span>
                    <h3>{job.role}</h3>
                    <p className="timeline-org">{job.org}</p>
                  </div>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <ul className="timeline-highlights">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mission-tags">
                  <span className="mission-tag">Chandrayaan-2</span>
                  <span className="mission-tag">Gaganyaan</span>
                  <span className="mission-tag">Python</span>
                  <span className="mission-tag">Data Analysis</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
