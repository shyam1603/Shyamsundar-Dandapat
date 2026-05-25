import { ArrowDown, Github, Linkedin, Mail, MapPin, Rocket, Satellite } from 'lucide-react'
import { personal, education } from '../data/portfolio'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="stars" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="orbit-satellite">
          <Satellite size={18} />
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-badge reveal visible">
          <Rocket size={14} />
          <span>BCA Student · ISRO Research Intern · Fresher</span>
        </div>

        <h1 className="hero-title reveal visible reveal-delay-1">
          Hi, I'm{' '}
          <span className="hero-name">{personal.shortName}</span>
          <br />
          <span className="hero-gradient">Dandapat</span>
        </h1>

        <p className="hero-tagline reveal visible reveal-delay-2">{personal.tagline}</p>

        <p className="hero-location reveal visible reveal-delay-2">
          <MapPin size={16} />
          {personal.location}
        </p>

        <div className="hero-actions reveal visible reveal-delay-3">
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View My Work
          </a>
          <a href={`mailto:${personal.email}`} className="btn btn-outline">
            <Mail size={18} />
            Get In Touch
          </a>
        </div>

        <div className="hero-social reveal visible reveal-delay-4">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

        <div className="hero-stats reveal visible reveal-delay-4">
          <div className="stat">
            <span className="stat-num">4+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">ISRO</span>
            <span className="stat-label">Research Intern</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">{education.graduationYear}</span>
            <span className="stat-label">BCA Graduate</span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll down">
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
