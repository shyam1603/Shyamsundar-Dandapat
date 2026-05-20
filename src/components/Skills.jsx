import { Award, Brain, Code2, Globe, Wrench } from 'lucide-react'
import { skills, certifications } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Skills.css'

const skillCategories = [
  { key: 'languages', label: 'Programming Languages', icon: Code2, items: skills.languages },
  { key: 'web', label: 'Web Technologies', icon: Globe, items: skills.web },
  { key: 'core', label: 'Core Concepts', icon: Brain, items: skills.core },
  { key: 'tools', label: 'Tools & Platforms', icon: Wrench, items: skills.tools },
  { key: 'interests', label: 'Areas of Interest', icon: Award, items: skills.interests },
]

export default function Skills() {
  const headerRef = useReveal()

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="reveal" ref={headerRef}>
          <p className="section-label">Skills</p>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-subtitle">
            A growing toolkit across languages, systems, and emerging technologies.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <SkillCategory key={cat.key} category={cat} index={i} />
          ))}
        </div>

        <div className="certs-section">
          <h3 className="certs-title">Certifications</h3>
          <div className="certs-grid">
            {certifications.map((cert, i) => (
              <CertCard key={cert.name} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCategory({ category, index }) {
  const ref = useReveal()
  const Icon = category.icon

  return (
    <div
      className={`skill-category glass-card reveal reveal-delay-${Math.min(index + 1, 4)}`}
      ref={ref}
    >
      <div className="skill-cat-header">
        <Icon size={20} />
        <h3>{category.label}</h3>
      </div>
      <div className="skill-items">
        {category.items.map((item) => (
          <span key={item} className="skill-pill">{item}</span>
        ))}
      </div>
    </div>
  )
}

function CertCard({ cert, index }) {
  const ref = useReveal()
  const isDone = cert.status === 'Completed'

  return (
    <div
      className={`cert-card glass-card reveal reveal-delay-${Math.min(index + 1, 4)}`}
      ref={ref}
    >
      <Award size={22} className={isDone ? 'cert-icon done' : 'cert-icon'} />
      <div>
        <h4>{cert.name}</h4>
        {cert.issuer && <p className="cert-issuer">{cert.issuer}</p>}
      </div>
      <span className={`cert-status ${isDone ? 'done' : 'progress'}`}>
        {cert.status}
      </span>
    </div>
  )
}
