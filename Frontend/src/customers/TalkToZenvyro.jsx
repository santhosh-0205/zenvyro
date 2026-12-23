import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
} from 'react-icons/fi'
import '../styles/talk-to-zenvyro.css'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

const recipientEmail = 'santhoshperiyasamy25@gmail.com'

function TalkToZenvyro() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.subject.trim()) nextErrors.subject = 'Add a subject.'
    if (!form.message.trim()) nextErrors.message = 'Tell us how we can help.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }

    setErrors({})
    setSubmitted(true)

    const emailSubject = `[Zenvyro] ${form.subject.trim()}`
    const emailBody = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n')

    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
  }

  return (
    <main className="talk-zenvyro">
      <section className="talk-zenvyro__hero">
        <NavLink to="/About" className="talk-zenvyro__back">
          <FiArrowLeft aria-hidden="true" />
          Back to About
        </NavLink>

        <div className="talk-zenvyro__hero-copy">
          <p>Talk to Zenvyro</p>
          <h1>Let’s turn your idea into <em>something real.</em></h1>
          <span>
            Tell us about your project, question, or goal. Our team will help you find the
            clearest next step.
          </span>
        </div>

        <div className="talk-zenvyro__hero-badge" aria-hidden="true">
          <FiMessageCircle />
          <strong>We usually reply within 24 hours</strong>
        </div>
      </section>

      <section className="talk-zenvyro__content">
        <aside className="talk-zenvyro__info">
          <p className="talk-zenvyro__eyebrow">Contact information</p>
          <h2>We’re here to help you move forward.</h2>
          <p>
            Reach out for project guidance, partnership questions, or help using Zenvyro.
          </p>

          <div className="talk-zenvyro__details">
            <a href={`mailto:${recipientEmail}`}>
              <span><FiMail aria-hidden="true" /></span>
              <div>
                <small>Email us</small>
                <strong>{recipientEmail}</strong>
              </div>
            </a>

            <div>
              <span><FiMapPin aria-hidden="true" /></span>
              <div>
                <small>Location</small>
                <strong>Bangalore, Karnataka, India</strong>
              </div>
            </div>

            <div>
              <span><FiPhone aria-hidden="true" /></span>
              <div>
                <small>Response time</small>
                <strong>Within 24 hours</strong>
              </div>
            </div>
          </div>

          <div className="talk-zenvyro__note">
            <FiCheckCircle aria-hidden="true" />
            <p><strong>Clear and confidential.</strong> Your project details stay private and are used only to respond to your request.</p>
          </div>
        </aside>

        <section className="talk-zenvyro__form-card">
          <p className="talk-zenvyro__eyebrow">Send a message</p>
          <h2>Tell us what you need.</h2>
          <p>Complete the form and our team will get back to you as soon as possible.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="talk-zenvyro__form-grid">
              <label>
                <span>Your name <b>*</b></span>
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Enter your full name"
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
                <span>Phone number</span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  placeholder="+91 00000 00000"
                />
              </label>

              <label>
                <span>Subject <b>*</b></span>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={updateField}
                  placeholder="What would you like to discuss?"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <small>{errors.subject}</small>}
              </label>

              <label className="talk-zenvyro__message">
                <span>Message <b>*</b></span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us about your project, idea, or question..."
                  rows="6"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <small>{errors.message}</small>}
              </label>
            </div>

            {submitted && (
              <div className="talk-zenvyro__success" role="status">
                <FiCheckCircle aria-hidden="true" />
                Your message is ready. Thank you for contacting Zenvyro.
              </div>
            )}

            <button type="submit" className="talk-zenvyro__submit">
              Send message
              <FiArrowRight aria-hidden="true" />
            </button>
          </form>
        </section>
      </section>
    </main>
  )
}

export default TalkToZenvyro
