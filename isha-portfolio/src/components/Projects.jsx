import { useState } from 'react'
import { projects } from '../data/projects'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import '../styles/Projects.css'


const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))]

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All')

  const filtered =
    activeTag === 'All'
      ? projects
      : projects.filter(p => p.tags.includes(activeTag))

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <p className="section-label">My Work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of design and development work — each one built with
            purpose, attention to detail, and a bit of fun.
          </p>
        </div>

        <div className="projects__filters">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`projects__filter-btn ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        
        <div className="projects__grid">
          {filtered.map(project => (
            <article key={project.id} className={`project-card ${project.featured ? 'project-card--featured' : ''}`}>
             
              <div className="project-card__img-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__img"
                  loading="lazy"
                />
                {project.featured && (
                  <span className="project-card__badge">Featured</span>
                )}
              </div>

             
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                
                <div className="project-card__tags">
                  {project.tags.map(t => (
                    <span key={t} className="project-card__tag">{t}</span>
                  ))}
                </div>

                <div className="project-card__links">
                  {project.github && project.github !== '#' && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                    >
                      <FiGithub size={15} /> GitHub
                    </a>
                  )}
                  {project.demo && project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link project-card__link--demo"
                    >
                      <FiExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
