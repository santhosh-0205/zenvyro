import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiMail,
  FiMapPin,
  FiShield,
  FiTarget,
  FiUsers,
  FiZap,
} from 'react-icons/fi'
import '../styles/about.css'

const values = [
  {
    icon: FiUsers,
    title: 'Who We Are',
    text: 'Zenvyro is a trusted digital marketplace where ambitious businesses meet skilled freelance developers. We bring people, ideas, and technology together in one focused workspace.',
    accent: 'violet',
  },
  {
    icon: FiTarget,
    title: 'Our Mission',
    text: 'To make high-quality digital project delivery simpler, faster, and more transparent for every customer and freelance professional.',
    accent: 'pink',
  },
  {
    icon: FiEye,
    title: 'Our Vision',
    text: 'To build a global community where creative talent is discovered, valuable ideas become real products, and every project has the chance to succeed.',
    accent: 'teal',
  },
]

const reasons = [
  {
    icon: FiShield,
    title: 'Trusted collaboration',
    text: 'Clear project details and transparent communication create confidence from the first conversation to delivery.',
  },
  {
    icon: FiZap,
    title: 'Faster project completion',
    text: 'Customers can discover the right developer quickly and move from an idea to a completed digital product without unnecessary delays.',
  },
  {
    icon: FiUsers,
    title: 'Talent that fits',
    text: 'Our marketplace helps businesses connect with developers whose skills, experience, and approach match the project.',
  },
  {
    icon: FiCheckCircle,
    title: 'Quality at every step',
    text: 'We encourage clear scope, measurable progress, and professional handoffs for a smoother and more reliable experience.',
  },
]

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero__glow about-hero__glow--one" />
        <div className="about-hero__glow about-hero__glow--two" />

        <div className="about-hero__content">
          <p className="about-page__eyebrow">About Zenvyro</p>
          <h1>Connecting Ideas with <em>Innovation.</em></h1>
          <p className="about-hero__intro">
            Zenvyro is a modern project marketplace built to connect customers with skilled
            freelance developers. We help great ideas become successful digital products through
            trusted collaboration, clear communication, and efficient project delivery.
          </p>

          <div className="about-hero__actions">
            <NavLink to="/Devdashboard" className="about-hero__primary">
              Explore projects
              <FiArrowRight aria-hidden="true" />
            </NavLink>
            <NavLink to="/TalkToZenvyro" className="about-hero__secondary">
              Talk to our team
            </NavLink>
          </div>
        </div>

        <div className="about-hero__visual" aria-hidden="true">
          <div className="about-hero__orbit about-hero__orbit--one" />
          <div className="about-hero__orbit about-hero__orbit--two" />
          <div className="about-hero__core">
            <span>Z</span>
            <strong>Ideas</strong>
            <small>meet expertise</small>
          </div>
          <div className="about-hero__node about-hero__node--one">
            <FiUsers />
            <span>Customers</span>
          </div>
          <div className="about-hero__node about-hero__node--two">
            <FiZap />
            <span>Developers</span>
          </div>
          <div className="about-hero__node about-hero__node--three">
            <FiCheckCircle />
            <span>Projects</span>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story__label">
          <span>01</span>
          <p>Our purpose</p>
        </div>
        <div className="about-story__copy">
          <h2>We make it easier to build what matters.</h2>
          <p>
            Every successful product begins with a clear idea and the right people. Zenvyro was
            created to remove the friction between businesses and freelance developers, giving
            both sides a professional space to discover opportunities, collaborate confidently,
            and deliver meaningful work.
          </p>
          <p>
            From a first website to a complex SaaS platform, we help customers find skilled
            developers who understand their goals—and help freelance professionals turn their
            expertise into valuable project opportunities.
          </p>
        </div>
      </section>

      <section className="about-cards" aria-label="Zenvyro principles">
        {values.map(({ icon: Icon, title, text, accent }) => (
          <article className={`about-card about-card--${accent}`} key={title}>
            <span className="about-card__icon">
              <Icon aria-hidden="true" />
            </span>
            <p>{title}</p>
            <h2>{title}</h2>
            <span className="about-card__line" />
            <p className="about-card__text">{text}</p>
          </article>
        ))}
      </section>

      <section className="about-why">
        <div className="about-why__heading">
          <p className="about-page__eyebrow">Why choose Zenvyro?</p>
          <h2>A better way to move projects forward.</h2>
          <p>
            We combine a simple marketplace experience with the trust and clarity needed for
            successful digital collaborations.
          </p>
        </div>

        <div className="about-why__grid">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <span><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-contact">
        <div className="about-contact__content">
          <p className="about-page__eyebrow">Let’s build together</p>
          <h2>Have a project in mind?</h2>
          <p>
            Whether you are looking for the right developer or ready to share your expertise,
            Zenvyro is here to help you take the next step.
          </p>
        </div>

        <div className="about-contact__details">
          <a href="mailto:zenvyro@gmail.com">
            <span><FiMail aria-hidden="true" /></span>
            <div>
              <small>Email us</small>
              <strong>zenvyro@gmail.com</strong>
            </div>
          </a>
          <div>
            <span><FiMapPin aria-hidden="true" /></span>
            <div>
              <small>Based in</small>
              <strong>Bangalore, Karnataka, India</strong>
            </div>
          </div>
        </div>
      </section>

      <footer className="about-footer">
        <NavLink to="/Landing" className="about-footer__brand">
          <span>Z</span>
          ZENVYRO
        </NavLink>
        <p>Connecting ideas with innovation.</p>
        <span>© 2026 Zenvyro</span>
      </footer>

    </main>
  )
}

export default About
