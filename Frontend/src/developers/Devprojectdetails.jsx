import React from 'react'
import { NavLink, useParams } from 'react-router-dom'
import '../styles/Devprojectdetails.css'
import { projects } from './projects.js'

function Devprojectdetails() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === Number(projectId))

  if (!project) {
    return (
      <main className="project-details project-details--empty">
        <h1>Project not found</h1>
        <p>The project you selected does not exist or is no longer available.</p>
        <NavLink to="/Devdashboard">Back to all projects</NavLink>
      </main>
    )
  }

  return (
    <main className="project-details">
      <nav className="project-details__breadcrumb" aria-label="Breadcrumb">
        <NavLink to="/Devdashboard">All projects</NavLink>
        <span>/</span>
        <span>{project.title}</span>
      </nav>

      <section className={`project-details__hero project-details__hero--${project.theme || project.visual}`}>
        <div className="project-details__hero-content">
          <p className="project-details__eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.overview}</p>
          <div className="project-details__meta">
            <span className={`project-details__status project-details__status--${project.status.toLowerCase().replace(' ', '-')}`}>
              {project.status}
            </span>
            <span>{project.updated}</span>
          </div>
        </div>

        <div className="project-details__preview" aria-hidden="true">
          <div className="project-details__preview-bar">
            <i /><i /><i />
          </div>
          <div className="project-details__preview-content">
            <span>{project.visualLabel || 'APP PROJECT'}</span>
            <strong>{project.title}</strong>
            <div />
            <div />
            <button type="button" tabIndex="-1">View project</button>
          </div>
        </div>
      </section>

      <section className="project-details__content">
        <article className="project-details__card project-details__card--wide">
          <p className="project-details__section-label">Project overview</p>
          <h2>About this project</h2>
          <p>{project.overview}</p>
        </article>

        <article className="project-details__card">
          <p className="project-details__section-label">Current progress</p>
          <h2>{project.progress}% complete</h2>
          <div className="project-details__progress">
            <span style={{ width: `${project.progress}%` }} />
          </div>
          <p>Development is moving forward and the latest work has been recorded.</p>
        </article>

        <article className="project-details__card">
          <p className="project-details__section-label">Technology</p>
          <h2>Built with</h2>
          <div className="project-details__tags">
            {project.tech.map((item) => <span key={item}>{item}</span>)}
          </div>
        </article>

        <article className="project-details__card project-details__card--wide">
          <p className="project-details__section-label">Scope</p>
          <h2>Key deliverables</h2>
          <ul className="project-details__deliverables">
            {project.deliverables.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <div className="project-details__actions">
        <NavLink to="/Devdashboard" className="project-details__back">Back to all projects</NavLink>
        <button type="button" className="project-details__edit">Edit project</button>
      </div>
    </main>
  )
}

export default Devprojectdetails
