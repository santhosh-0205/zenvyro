import React, { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/Devdashboard.css'
import { projects } from './projects'

function Devdashboard() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const completedProjects = projects.filter((project) => project.status === 'Completed').length
  const activeProjects = projects.filter((project) =>
    ['In Progress', 'In Review'].includes(project.status)
  ).length

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesFilter = filter === 'All' || project.category === filter
      const matchesQuery =
        !normalizedQuery ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <main className="dev-dashboard">
      <header className="dev-dashboard__header">
        <div>
          <p className="dev-dashboard__eyebrow">Developer workspace</p>
          <h1>My Projects</h1>
          <p>Manage your work, track progress, and keep every project moving.</p>
        </div>

        <NavLink to="/Devprojectupload" className="dev-dashboard__upload">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Upload new project
        </NavLink>
      </header>

      <section className="dev-dashboard__summary" aria-label="Project summary">
        <article>
          <span className="summary-icon summary-icon--purple">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7.5h16v11H4zM8 7.5V5h8v2.5M8 12h8M8 15h5" />
            </svg>
          </span>
          <div>
            <strong>{projects.length}</strong>
            <span>Total projects</span>
          </div>
        </article>
        <article>
          <span className="summary-icon summary-icon--green">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <div>
            <strong>{completedProjects}</strong>
            <span>Completed</span>
          </div>
        </article>
        <article>
          <span className="summary-icon summary-icon--orange">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
            </svg>
          </span>
          <div>
            <strong>{activeProjects}</strong>
            <span>In progress</span>
          </div>
        </article>
      </section>

      <section className="dev-dashboard__projects">
        <div className="dev-dashboard__toolbar">
          <div>
            <h2>All projects</h2>
            <p>{visibleProjects.length} project{visibleProjects.length === 1 ? '' : 's'} shown</p>
          </div>

          <div className="dev-dashboard__controls">
            <label className="dev-dashboard__search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M16 16l4 4" />
              </svg>
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                placeholder="Search projects..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>

            <label className="dev-dashboard__filter">
              <span className="sr-only">Filter projects</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option>All</option>
                <option>Web Development</option>
                <option>App Development</option>
              </select>
            </label>
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="dev-dashboard__grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className={`project-card__slide project-card__slide--${project.visual}`}>
                  {project.visual === 'web' ? (
                    <div className={`web-slide web-slide--${project.theme}`} aria-hidden="true">
                      <div className="web-slide__bar">
                        <i />
                        <i />
                        <i />
                        <span>zenvyro.dev/project</span>
                      </div>
                      <div className="web-slide__workspace">
                        <div className="web-slide__code">
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="web-slide__preview">
                          <span className="web-slide__label">{project.visualLabel}</span>
                          <strong>{project.title}</strong>
                          <span className="web-slide__line" />
                          <span className="web-slide__line web-slide__line--short" />
                          <button type="button" tabIndex="-1">Explore</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="app-slide" aria-hidden="true">
                      <div className="app-slide__phone">
                        <span className="app-slide__camera" />
                        <span className="app-slide__title">{project.title}</span>
                        <span className="app-slide__hero" />
                        <span className="app-slide__row" />
                        <span className="app-slide__row app-slide__row--short" />
                      </div>
                      <span className="app-slide__badge">APP PROJECT</span>
                    </div>
                  )}
                  <span className={`project-card__status project-card__status--${project.status.toLowerCase().replace(' ', '-')}`}>
                    {project.status}
                  </span>
                </div>

                <div className="project-card__body">
                  <p className="project-card__category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-card__description">{project.description}</p>

                  <div className="project-card__progress">
                    <div>
                      <span>Progress</span>
                      <strong>{project.progress}%</strong>
                    </div>
                    <div className="project-card__track" aria-hidden="true">
                      <span style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>

                  <div className="project-card__footer">
                    <span>{project.updated}</span>
                    <NavLink to={`/Devprojectdetails/${project.id}`}>
                      View details
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M14 7l5 5-5 5" />
                      </svg>
                    </NavLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="dev-dashboard__empty">
            <h3>No projects found</h3>
            <p>Try another search or filter to find what you need.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default Devdashboard
