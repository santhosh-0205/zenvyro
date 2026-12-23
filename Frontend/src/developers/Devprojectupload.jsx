import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/Devprojectupload.css'

const initialForm = {
  title: '',
  category: 'Web Development',
  status: 'Planning',
  progress: 0,
  description: '',
  overview: '',
  technologies: '',
  deliverables: '',
  projectUrl: '',
  repositoryUrl: '',
}

function Devprojectupload() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.title.trim()) nextErrors.title = 'Enter a project title.'
    if (!form.description.trim()) nextErrors.description = 'Add a short project description.'
    if (!form.overview.trim()) nextErrors.overview = 'Add an overview for the project.'
    if (!form.technologies.trim()) nextErrors.technologies = 'Add at least one technology.'
    if (!form.deliverables.trim()) nextErrors.deliverables = 'Add at least one deliverable.'

    if (form.projectUrl && !/^https?:\/\/.+/i.test(form.projectUrl)) {
      nextErrors.projectUrl = 'Use a valid URL beginning with http:// or https://.'
    }

    if (form.repositoryUrl && !/^https?:\/\/.+/i.test(form.repositoryUrl)) {
      nextErrors.repositoryUrl = 'Use a valid URL beginning with http:// or https://.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  return (
    <main className="project-upload">
      <nav className="project-upload__breadcrumb" aria-label="Breadcrumb">
        <NavLink to="/Devdashboard">All projects</NavLink>
        <span>/</span>
        <span>Upload project</span>
      </nav>

      <header className="project-upload__header">
        <p>Project upload</p>
        <h1>Create a new project</h1>
        <span>Add the core information clients and your team need to understand the project.</span>
      </header>

      <form className="project-upload__form" onSubmit={handleSubmit} noValidate>
        <section className="project-upload__card">
          <div className="project-upload__section-title">
            <span>01</span>
            <div>
              <h2>Basic information</h2>
              <p>Give your project a clear title and a short introduction.</p>
            </div>
          </div>

          <div className="project-upload__grid">
            <label className="project-upload__field project-upload__field--wide">
              <span>Project title <b>*</b></span>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="e.g. Luxury Travel Booking"
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title && <small>{errors.title}</small>}
            </label>

            <label className="project-upload__field">
              <span>Category</span>
              <select name="category" value={form.category} onChange={updateField}>
                <option>Web Development</option>
                <option>App Development</option>
                <option>UI/UX Design</option>
                <option>Other</option>
              </select>
            </label>

            <label className="project-upload__field">
              <span>Project status</span>
              <select name="status" value={form.status} onChange={updateField}>
                <option>Planning</option>
                <option>In Progress</option>
                <option>In Review</option>
                <option>Completed</option>
              </select>
            </label>

            <label className="project-upload__field project-upload__field--wide">
              <span>Short description <b>*</b></span>
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="A concise summary shown on the project card..."
                rows="3"
                aria-invalid={Boolean(errors.description)}
              />
              {errors.description && <small>{errors.description}</small>}
            </label>

            <label className="project-upload__field project-upload__field--wide">
              <span>Project overview <b>*</b></span>
              <textarea
                name="overview"
                value={form.overview}
                onChange={updateField}
                placeholder="Describe the goal, audience, and main experience..."
                rows="5"
                aria-invalid={Boolean(errors.overview)}
              />
              {errors.overview && <small>{errors.overview}</small>}
            </label>
          </div>
        </section>

        <section className="project-upload__card">
          <div className="project-upload__section-title">
            <span>02</span>
            <div>
              <h2>Project details</h2>
              <p>Add the stack, scope, and current development progress.</p>
            </div>
          </div>

          <div className="project-upload__grid">
            <label className="project-upload__field">
              <span>Technologies <b>*</b></span>
              <input
                name="technologies"
                value={form.technologies}
                onChange={updateField}
                placeholder="React, Node.js, MongoDB"
                aria-invalid={Boolean(errors.technologies)}
              />
              <em>Separate technologies with commas.</em>
              {errors.technologies && <small>{errors.technologies}</small>}
            </label>

            <label className="project-upload__field">
              <span>Progress</span>
              <div className="project-upload__range">
                <input
                  type="range"
                  name="progress"
                  min="0"
                  max="100"
                  value={form.progress}
                  onChange={updateField}
                />
                <strong>{form.progress}%</strong>
              </div>
            </label>

            <label className="project-upload__field project-upload__field--wide">
              <span>Key deliverables <b>*</b></span>
              <textarea
                name="deliverables"
                value={form.deliverables}
                onChange={updateField}
                placeholder="Responsive interface, secure checkout, admin dashboard"
                rows="3"
                aria-invalid={Boolean(errors.deliverables)}
              />
              <em>Separate deliverables with commas.</em>
              {errors.deliverables && <small>{errors.deliverables}</small>}
            </label>
          </div>
        </section>

        <section className="project-upload__card">
          <div className="project-upload__section-title">
            <span>03</span>
            <div>
              <h2>Links</h2>
              <p>Share the live project and source repository, if available.</p>
            </div>
          </div>

          <div className="project-upload__grid">
            <label className="project-upload__field">
              <span>Live project URL</span>
              <input
                type="url"
                name="projectUrl"
                value={form.projectUrl}
                onChange={updateField}
                placeholder="https://example.com"
                aria-invalid={Boolean(errors.projectUrl)}
              />
              {errors.projectUrl && <small>{errors.projectUrl}</small>}
            </label>

            <label className="project-upload__field">
              <span>Repository URL</span>
              <input
                type="url"
                name="repositoryUrl"
                value={form.repositoryUrl}
                onChange={updateField}
                placeholder="https://github.com/username/project"
                aria-invalid={Boolean(errors.repositoryUrl)}
              />
              {errors.repositoryUrl && <small>{errors.repositoryUrl}</small>}
            </label>
          </div>
        </section>

        {submitted && (
          <div className="project-upload__success" role="status">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Project details are ready to upload.
          </div>
        )}

        <div className="project-upload__actions">
          <NavLink to="/Devdashboard">Cancel</NavLink>
          <button type="submit">Upload project</button>
        </div>
      </form>
    </main>
  )
}

export default Devprojectupload