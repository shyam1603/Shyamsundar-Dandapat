import { ExternalLink, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Projects.css'

export default function Projects() {
  const headerRef = useReveal()

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="reveal" ref={headerRef}>
          <p className="section-label">Projects</p>
          <h2 className="section-title">Things I've Built</h2>
          <p className="section-subtitle">
            Academic and personal projects spanning web apps, AI platforms, and real-world systems.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, delay }) {
  const ref = useReveal()

  return (
    <article
      className={`project-card glass-card reveal reveal-delay-${Math.min(delay + 1, 4)}`}
      ref={ref}
      style={{ '--accent-color': project.color }}
    >
      <div className="project-glow" />
      <div className="project-top">
        <FolderGit2 size={28} className="project-icon" />
        <ExternalLink size={18} className="project-link-icon" />
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </article>
  )
}
