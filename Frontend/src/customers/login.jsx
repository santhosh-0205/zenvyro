import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiAlertCircle, FiArrowRight, FiCheck, FiEye, FiEyeOff, FiLogIn, FiX } from 'react-icons/fi'
import '../styles/login.css'
import { getStoredAccount, hashPassword, storeAccount } from './accountAuth'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loginError, setLoginError] = useState(false)

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.password) nextErrors.password = 'Enter your password.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }

    const account = getStoredAccount()
    const passwordHash = await hashPassword(form.password)

    if (
      !account ||
      account.email.toLowerCase() !== form.email.trim().toLowerCase() ||
      account.passwordHash !== passwordHash
    ) {
      setErrors({})
      setSubmitted(false)
      setLoginError(true)
      return
    }

    setErrors({})
    setSubmitted(true)
    storeAccount(account)

    window.setTimeout(() => {
      navigate(account.type === 'developer' ? '/Devdashboard' : '/Landing')
    }, 700)
  }

  return (
    <main className="customer-login">
      <section className="customer-login__panel">
        <NavLink to="/Landing" className="customer-login__brand" aria-label="Zenvyro home">
          <span>Z</span>
          ZENVYRO
        </NavLink>

        <div className="customer-login__heading">
          <span><FiLogIn aria-hidden="true" /></span>
          <div>
            <p>Customer login</p>
            <h1>Welcome back</h1>
          </div>
        </div>

        <p className="customer-login__intro">
          Log in to explore projects, manage your bids, and continue building with Zenvyro.
        </p>

        <form className="customer-login__form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Email address</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="you@example.com"
              autoFocus
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <small>{errors.email}</small>}
          </label>

          <label>
            <span>Password</span>
            <div className="customer-login__password">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Enter your password"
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

          <div className="customer-login__options">
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={updateField}
              />
              Remember me
            </label>
            <button type="button">Forgot password?</button>
          </div>

          {submitted && (
            <div className="customer-login__success" role="status">
              <FiCheck aria-hidden="true" />
              Login details are ready.
            </div>
          )}

          <button type="submit" className="customer-login__submit">
            Log in
            <FiArrowRight aria-hidden="true" />
          </button>
        </form>

        <p className="customer-login__signup">
          New to Zenvyro?
          <NavLink to="/Signup">Create an account</NavLink>
        </p>
      </section>

      {loginError && (
        <div
          className="login-error-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLoginError(false)
          }}
        >
          <section
            className="login-error-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-error-title"
          >
            <button
              type="button"
              className="login-error-modal__close"
              onClick={() => setLoginError(false)}
              aria-label="Close login error"
            >
              <FiX aria-hidden="true" />
            </button>
            <span className="login-error-modal__icon">
              <FiAlertCircle aria-hidden="true" />
            </span>
            <p>Login failed</p>
            <h2 id="login-error-title">Enter the correct email and password</h2>
            <span>
              The details you entered do not match the account created on Zenvyro.
            </span>
            <button type="button" onClick={() => setLoginError(false)}>
              Try again
            </button>
          </section>
        </div>
      )}
    </main>
  )
}

export default Login
