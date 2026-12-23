import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  FiArrowRight,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiUserPlus,
} from 'react-icons/fi'
import '../styles/devsignup.css'
import { hashPassword, storeAccount } from '../customers/accountAuth'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  skills: '',
  experience: 'Beginner',
  portfolio: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

function Devsignup() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Enter your full name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.phone.trim()) nextErrors.phone = 'Enter your phone number.'
    if (!form.skills.trim()) nextErrors.skills = 'Add the skills you specialize in.'
    if (form.portfolio && !/^https?:\/\/.+/i.test(form.portfolio)) {
      nextErrors.portfolio = 'Use a valid URL beginning with http:// or https://.'
    }
    if (!form.password) {
      nextErrors.password = 'Create a password.'
    } else if (form.password.length < 8) {
      nextErrors.password = 'Password must contain at least 8 characters.'
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    if (!form.terms) nextErrors.terms = 'Accept the terms to create your developer account.'

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }

    setErrors({})
    setSubmitted(true)

    const passwordHash = await hashPassword(form.password)

    storeAccount({
      name: form.name.trim(),
      email: form.email.trim(),
      type: 'developer',
      passwordHash,
    })

    window.setTimeout(() => navigate('/Devdashboard'), 700)
  }

  return (
    <main className="developer-signup">
      <section className="developer-signup__layout">
        <aside className="developer-signup__story">
          <NavLink to="/Landing" className="developer-signup__brand">
            <span>Z</span>
            ZENVYRO
          </NavLink>

          <div>
            <p>Developer workspace</p>
            <h1>Build meaningful projects with Zenvyro.</h1>
            <span>
              Create your developer profile, showcase your skills, and discover digital projects
              that match your expertise.
            </span>
          </div>

          <ul>
            <li><FiCheck aria-hidden="true" />Find projects that fit your skills</li>
            <li><FiCheck aria-hidden="true" />Build a professional developer profile</li>
            <li><FiCheck aria-hidden="true" />Manage progress from one workspace</li>
          </ul>
        </aside>

        <section className="developer-signup__panel">
          <div className="developer-signup__heading">
            <span><FiUserPlus aria-hidden="true" /></span>
            <div>
              <p>Join the developer community</p>
              <h2>Create your developer account</h2>
            </div>
          </div>

          <p className="developer-signup__intro">
            Add your details and skills to start exploring project opportunities.
          </p>

          <form className="developer-signup__form" onSubmit={handleSubmit} noValidate>
            <label>
              <span>Full name <b>*</b></span>
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your full name"
                autoFocus
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small>{errors.name}</small>}
            </label>

            <label>
              <span>Email address <b>*</b></span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <small>{errors.email}</small>}
            </label>

            <label>
              <span>Phone number <b>*</b></span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={updateField}
                placeholder="+91 00000 00000"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>

            <label>
              <span>Experience level</span>
              <select name="experience" value={form.experience} onChange={updateField}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Expert</option>
              </select>
            </label>

            <label className="developer-signup__wide">
              <span>Specialized skills <b>*</b></span>
              <input
                name="skills"
                value={form.skills}
                onChange={updateField}
                placeholder="React, Node.js, UI/UX, Python..."
                aria-invalid={Boolean(errors.skills)}
              />
              <em>Separate skills with commas.</em>
              {errors.skills && <small>{errors.skills}</small>}
            </label>

            <label className="developer-signup__wide">
              <span>Portfolio or profile URL</span>
              <input
                type="url"
                name="portfolio"
                value={form.portfolio}
                onChange={updateField}
                placeholder="https://your-portfolio.com"
                aria-invalid={Boolean(errors.portfolio)}
              />
              {errors.portfolio && <small>{errors.portfolio}</small>}
            </label>

            <label>
              <span>Password <b>*</b></span>
              <div className="developer-signup__password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={updateField}
                  placeholder="At least 8 characters"
                  aria-invalid={Boolean(errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                </button>
              </div>
              {errors.password && <small>{errors.password}</small>}
            </label>

            <label>
              <span>Confirm password <b>*</b></span>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={updateField}
                placeholder="Re-enter your password"
                aria-invalid={Boolean(errors.confirmPassword)}
              />
              {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
            </label>

            <label className="developer-signup__terms">
              <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={updateField}
              />
              <span>I agree to the Terms of Service and Privacy Policy.</span>
            </label>
            {errors.terms && <small className="developer-signup__error">{errors.terms}</small>}

            {submitted && (
              <div className="developer-signup__success" role="status">
                <FiCheck aria-hidden="true" />
                Developer account created. Opening your workspace...
              </div>
            )}

            <button type="submit" className="developer-signup__submit">
              Create developer account
              <FiArrowRight aria-hidden="true" />
            </button>
          </form>

          <p className="developer-signup__login">
            Already have a developer account?
            <NavLink to="/Login">Log in</NavLink>
          </p>
        </section>
      </section>
    </main>
  )
}

export default Devsignup
