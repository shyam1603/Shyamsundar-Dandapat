import { GraduationCap, Sparkles, Target } from 'lucide-react'
import { personal, education, achievements, softSkills } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './About.css'

export default function About() {
  const headerRef = useReveal()
  const mainRef = useReveal()
  const sideRef = useReveal()

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="reveal" ref={headerRef}>
          <p className="section-label">About Me</p>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">
            A passionate developer bridging academia, space research, and modern software engineering.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-main glass-card reveal" ref={mainRef}>
            <div className="about-icon-wrap">
              <Target size={24} />
            </div>
            <p className="about-text">{personal.summary}</p>
            <div className="soft-skills">
              {softSkills.map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="about-side reveal" ref={sideRef}>
            <div className="glass-card edu-card">
              <div className="card-header">
                <GraduationCap size={22} className="card-icon" />
                <h3>Education</h3>
              </div>
              <h4>{education.institution}</h4>
              <p className="edu-uni">{education.university}</p>
              <p className="edu-degree">{education.degree}</p>
              <span className="tag tag-gold">{education.graduation}</span>
              <div className="coursework">
                <p className="coursework-label">Relevant Coursework</p>
                <div className="coursework-tags">
                  {education.coursework.map((c) => (
                    <span key={c} className="tag">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card achievements-card">
              <div className="card-header">
                <Sparkles size={22} className="card-icon gold" />
                <h3>Achievements</h3>
              </div>
              <ul>
                {achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
