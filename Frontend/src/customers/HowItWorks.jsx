import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiArrowRight,
  FiCheckCircle,
  FiMessageCircle,
  FiSearch,
  FiShield,
  FiUploadCloud,
  FiUserCheck,
  FiZap,
} from 'react-icons/fi'
import '../styles/how-it-works.css'

const steps = [
  {
    number: '01',
    icon: FiSearch,
    title: 'Discover the right project',
    text: 'Browse verified digital projects across web, mobile, SaaS, e-commerce, and design. Use filters to find work that matches your skills and interests.',
  },
  {
    number: '02',
    icon: FiMessageCircle,
    title: 'Review and connect',
    text: 'Open a project to review its scope, technology, progress, and deliverables. Ask questions and communicate clearly before making your move.',
  },
  {
    number: '03',
    icon: FiUserCheck,
    title: 'Place a confident bid',
    text: 'Submit a thoughtful offer based on the project requirements. Strong bids explain your approach, timeline, and the value you can deliver.',
  },
  {
    number: '04',
    icon: FiCheckCircle,
    title: 'Collaborate and deliver',
    text: 'Work with the project owner, share progress, and complete the agreed deliverables. A clear process keeps every handoff professional.',
  },
]

const customerSteps = [
  'Upload your project with a clear scope',
  'Review interested developers and bids',
  'Choose the right match for your goals',
  'Receive a complete, documented project',
]

const developerSteps = [
  'Create a professional Zenvyro profile',
  'Browse projects that match your skills',
  'Submit a clear and competitive proposal',
  'Build the project and grow your reputation',
]

function HowItWorks() {
  return (
    <main className="how-it-works">
      <section className="how-it-works__hero">
        <div className="how-it-works__hero-copy">
          <p className="how-it-works__eyebrow">How Zenvyro works</p>
          <h1>From project idea to <em>successful delivery.</em></h1>
          <p>
            Zenvyro makes it simple for customers and freelance developers to find each other,
            collaborate with confidence, and turn digital ideas into real outcomes.
          </p>
          <div className="how-it-works__actions">
            <NavLink to="/BrowseProjects" className="how-it-works__primary">
              Browse projects
              <FiArrowRight aria-hidden="true" />
            </NavLink>
            <NavLink to="/Devprojectupload" className="how-it-works__secondary">
              Upload a project
            </NavLink>
          </div>
        </div>

        <div className="how-it-works__hero-visual" aria-hidden="true">
          <div className="how-it-works__ring how-it-works__ring--one" />
          <div className="how-it-works__ring how-it-works__ring--two" />
          <div className="how-it-works__center">
            <span>Z</span>
            <strong>Simple process</strong>
            <small>Clear at every step</small>
          </div>
          <div className="how-it-works__node how-it-works__node--one">
            <FiUploadCloud />
            <span>Upload</span>
          </div>
          <div className="how-it-works__node how-it-works__node--two">
            <FiUserCheck />
            <span>Connect</span>
          </div>
          <div className="how-it-works__node how-it-works__node--three">
            <FiZap />
            <span>Deliver</span>
          </div>
        </div>
      </section>

      <section className="how-it-works__steps">
        <div className="how-it-works__section-heading">
          <p>The marketplace process</p>
          <h2>Four simple steps to get started</h2>
          <span>Everything you need for a clear, efficient, and professional project journey.</span>
        </div>

        <div className="how-it-works__step-grid">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <article key={number}>
              <div className="how-it-works__step-top">
                <span>{number}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="how-it-works__paths">
        <div className="how-it-works__path">
          <div className="how-it-works__path-heading">
            <span><FiUploadCloud aria-hidden="true" /></span>
            <div>
              <p>For customers</p>
              <h2>Turn your idea into a finished project.</h2>
            </div>
          </div>
          <ul>
            {customerSteps.map((item) => (
              <li key={item}><FiCheckCircle aria-hidden="true" />{item}</li>
            ))}
          </ul>
          <NavLink to="/Devprojectupload">
            Upload your project
            <FiArrowRight aria-hidden="true" />
          </NavLink>
        </div>

        <div className="how-it-works__path how-it-works__path--developer">
          <div className="how-it-works__path-heading">
            <span><FiUserCheck aria-hidden="true" /></span>
            <div>
              <p>For developers</p>
              <h2>Find work that fits your skills.</h2>
            </div>
          </div>
          <ul>
            {developerSteps.map((item) => (
              <li key={item}><FiCheckCircle aria-hidden="true" />{item}</li>
            ))}
          </ul>
          <NavLink to="/BrowseProjects">
            Browse available projects
            <FiArrowRight aria-hidden="true" />
          </NavLink>
        </div>
      </section>

      <section className="how-it-works__trust">
        <div>
          <FiShield aria-hidden="true" />
          <h2>Built for clear and trustworthy collaboration.</h2>
        </div>
        <p>
          Zenvyro encourages complete project information, transparent communication, and
          professional handoffs so both customers and developers can move forward with confidence.
        </p>
      </section>

      <section className="how-it-works__cta">
        <div>
          <p>Ready to get started?</p>
          <h2>Discover a project that can move your goals forward.</h2>
        </div>
        <NavLink to="/BrowseProjects">
          Explore projects
          <FiArrowRight aria-hidden="true" />
        </NavLink>
      </section>
    </main>
  )
}

export default HowItWorks
