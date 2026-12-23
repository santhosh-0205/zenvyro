import React, { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiArrowRight, FiClock, FiSearch, FiTag } from 'react-icons/fi'
import { projects } from '../developers/projects.js'
import '../styles/browse-projects.css'

function BrowseProjects() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category
      const searchableText = `${project.title} ${project.description} ${project.tech.join(' ')}`.toLowerCase()
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [category, query])

  return (
    <main className="browse-projects">
      <section className="browse-projects__hero">
        <div>
          <p className="browse-projects__eyebrow">Project marketplace</p>
          <h1>Browse projects built for <em>real opportunities.</em></h1>
          <p>
            Explore ready-to-buy digital projects, compare their scope, and find the work that
            matches your skills and ambitions.
          </p>
        </div>

        <div className="browse-projects__hero-stat">
          <strong>{projects.length}</strong>
          <span>Projects available</span>
        </div>
      </section>

      <section className="browse-projects__marketplace">
        <div className="browse-projects__toolbar">
          <div>
            <h2>Explore all projects</h2>
            <p>{visibleProjects.length} project{visibleProjects.length === 1 ? '' : 's'} found</p>
          </div>

          <div className="browse-projects__filters">
            <label>
              <FiSearch aria-hidden="true" />
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects..."
              />
            </label>

            <label>
              <span className="sr-only">Filter by category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>All</option>
                <option>Web Development</option>
                <option>App Development</option>
              </select>
            </label>
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="browse-projects__grid">
            {visibleProjects.map((project) => (
              <article className="browse-project-card" key={project.id}>
                <div className={`browse-project-card__visual browse-project-card__visual--${project.theme || project.visual}`}>
                  <span>{project.visualLabel || 'APP PROJECT'}</span>
                  <div>
                    <i /><i /><i />
                    <strong>{project.title}</strong>
                    <em />
                    <em />
                  </div>
                </div>

                <div className="browse-project-card__content">
                  <p className="browse-project-card__category">
                    <FiTag aria-hidden="true" />
                    {project.category}
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="browse-project-card__meta">
                    <span><FiClock aria-hidden="true" />{project.updated}</span>
                    <strong>{project.progress}% complete</strong>
                  </div>

                  <div className="browse-project-card__progress" aria-hidden="true">
                    <span style={{ width: `${project.progress}%` }} />
                  </div>

                  <NavLink to={`/Devprojectdetails/${project.id}`}>
                    View project details
                    <FiArrowRight aria-hidden="true" />
                  </NavLink>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="browse-projects__empty">
            <h3>No projects found</h3>
            <p>Try a different search or category.</p>
          </div>
        )}
      </section>

      <section className="browse-projects__cta">
        <div>
          <p>Have a project to share?</p>
          <h2>Upload your work and reach the right developers.</h2>
        </div>
        <NavLink to="/Devprojectupload">
          Upload a project
          <FiArrowRight aria-hidden="true" />
        </NavLink>
      </section>
    </main>
  )
}

export default BrowseProjects
