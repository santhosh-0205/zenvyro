import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiCheck, FiEye, FiEyeOff, FiUserPlus, FiX } from 'react-icons/fi'
import '../styles/signup.css'
import { hashPassword, storeAccount } from './accountAuth'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

function Signup({ isModal = false, onClose }) {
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
    if (!form.phone.trim()) {
      nextErrors.phone = 'Enter your phone number.'
    } else if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (!form.password) {
      nextErrors.password = 'Create a password.'
    } else if (form.password.length < 8) {
      nextErrors.password = 'Password must contain at least 8 characters.'
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    if (!form.terms) nextErrors.terms = 'Accept the terms to create your account.'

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
      phone: form.phone.trim(),
      type: 'customer',
      passwordHash,
      registeredAt: new Date().toISOString(),
      avatar: '',
      activities: [
        {
          title: 'Account created',
          detail: 'Your Zenvyro customer account is ready.',
          timestamp: new Date().toISOString(),
        },
      ],
    })

    window.setTimeout(() => {
      if (isModal && onClose) onClose()
      navigate('/Dashboard')
    }, 700)
  }

  const formContent = (
    <section
      className="signup-panel"
      role={isModal ? 'dialog' : undefined}
      aria-modal={isModal ? 'true' : undefined}
      aria-labelledby="signup-title"
    >
      {isModal && (
        <button type="button" className="signup-panel__close" onClick={onClose} aria-label="Close signup">
          <FiX aria-hidden="true" />
        </button>
      )}

      <div className="signup-panel__brand">
        <span>Z</span>
        ZENVYRO
      </div>

      <div className="signup-panel__heading">
        <span><FiUserPlus aria-hidden="true" /></span>
        <div>
          <p>Welcome to Zenvyro</p>
          <h1 id="signup-title">Create your account</h1>
        </div>
      </div>

      <p className="signup-panel__intro">
        Start your Zenvyro journey in a few simple steps. Discover projects, connect with skilled
        developers, and turn your ideas into real opportunities.
      </p>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <label className="signup-form__field">
          <span>Full name</span>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Enter your full name"
            autoFocus={isModal}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <small>{errors.name}</small>}
        </label>

        <label className="signup-form__field">
          <span>Email address</span>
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

        <label className="signup-form__field">
          <span>Phone number</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={updateField}
            placeholder="+1 555 000 0000"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <small>{errors.phone}</small>}
        </label>

        <label className="signup-form__field">
          <span>Password</span>
          <div className="signup-form__password">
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

        <label className="signup-form__field">
          <span>Confirm password</span>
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

        <label className="signup-form__terms">
          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={updateField}
          />
          <span>I agree to the Terms of Service and Privacy Policy.</span>
        </label>
        {errors.terms && <small className="signup-form__error">{errors.terms}</small>}

        {submitted && (
          <div className="signup-form__success" role="status">
            <FiCheck aria-hidden="true" />
            Your account details are ready.
          </div>
        )}

        <button type="submit" className="signup-form__submit">
          Create account
          <FiArrowRight aria-hidden="true" />
        </button>
      </form>

      <p className="signup-panel__login">
        Already have an account?
        <NavLink to="/Login" onClick={onClose}>Log in</NavLink>
      </p>

      <div className="signup-panel__developer">
        <span>Are you a developer?</span>
        <NavLink to="/Devsignup" onClick={onClose}>
          Sign up as a developer
          <FiArrowRight aria-hidden="true" />
        </NavLink>
      </div>
    </section>
  )

  if (isModal) {
    return (
      <div
        className="signup-modal"
        role="presentation"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        {formContent}
      </div>
    )
  }

  return (
    <main className="signup-page">
      <div className="signup-page__layout">
        <aside className="signup-page__story">
          <div className="signup-page__story-brand">
            <span>Z</span>
            ZENVYRO
          </div>
          <p>Start your journey</p>
          <h2>Build ideas with the right people.</h2>
          <span>
            Join a simple marketplace for discovering projects, connecting with skilled developers,
            and moving ideas forward.
          </span>
          <ul>
            <li><FiCheck aria-hidden="true" />Explore digital project opportunities</li>
            <li><FiCheck aria-hidden="true" />Connect with trusted talent</li>
            <li><FiCheck aria-hidden="true" />Manage every next step clearly</li>
          </ul>
        </aside>

        {formContent}
      </div>
    </main>
  )
}

export default Signup
