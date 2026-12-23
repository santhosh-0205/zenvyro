import React from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/landing.css'

const featuredProjects = [
  {
    title: 'AI Customer Support Portal',
    category: 'SaaS',
    bids: 18,
    price: '$4,850',
    time: '2d 14h',
    theme: 'violet',
  },
  {
    title: 'Luxury Travel Marketplace',
    category: 'E-commerce',
    bids: 12,
    price: '$3,200',
    time: '1d 08h',
    theme: 'teal',
  },
  {
    title: 'Fitness Coaching App',
    category: 'Mobile App',
    bids: 24,
    price: '$5,400',
    time: '3d 02h',
    theme: 'orange',
  },
]

function Landing() {
  return (
    <main className="auction-home">
      <section className="auction-home__hero">
        <div className="auction-home__hero-copy">
          <p className="auction-home__eyebrow">
            <span />
            The marketplace for digital work
          </p>
          <h1>Where great projects <em>find their buyer.</em></h1>
          <p className="auction-home__intro">
            Discover ready-to-buy digital projects, bid on exceptional work, and connect with
            talented developers in one trusted marketplace.
          </p>

          <div className="auction-home__actions">
            <a href="#projects" className="auction-home__primary">
              Explore projects
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M14 7l5 5-5 5" />
              </svg>
            </a>
            <NavLink to="/Devprojectupload" className="auction-home__secondary">
              Upload a project
            </NavLink>
          </div>

          <div className="auction-home__trust">
            <div className="auction-home__avatars" aria-hidden="true">
              <span>AR</span><span>JM</span><span>SK</span>
            </div>
            <p><strong>2,400+</strong> projects successfully sold</p>
          </div>
        </div>

        <div className="auction-home__hero-art" aria-hidden="true">
          <div className="auction-home__glow" />
          <div className="auction-home__window">
            <div className="auction-home__window-bar">
              <i /><i /><i />
              <span>project-preview.com</span>
            </div>
            <div className="auction-home__window-content">
              <div className="auction-home__side-code">
                <span /><span /><span /><span />
              </div>
              <div className="auction-home__preview">
                <p>FEATURED PROJECT</p>
                <strong>Build smarter.<br />Launch faster.</strong>
                <span />
                <span />
                <button type="button" tabIndex="-1">View project</button>
              </div>
            </div>
          </div>

          <div className="auction-home__bid-card">
            <div>
              <span>Current bid</span>
              <strong>$4,850</strong>
            </div>
            <div className="auction-home__bid-icon">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M12 5v14" />
              </svg>
            </div>
          </div>

          <div className="auction-home__live-badge">
            <span />
            Live auction
          </div>

          <div className="auction-home__flow" aria-hidden="true">
            <span className="auction-home__flow-dot auction-home__flow-dot--one" />
            <span className="auction-home__flow-dot auction-home__flow-dot--two" />
            <span className="auction-home__flow-dot auction-home__flow-dot--three" />
            <span className="auction-home__flow-label">PROJECT FLOW</span>
          </div>
        </div>
      </section>

      <section className="auction-home__stats" aria-label="Marketplace statistics">
        <div><strong>12K+</strong><span>Active projects</span></div>
        <div><strong>4.8/5</strong><span>Buyer rating</span></div>
        <div><strong>$2.4M</strong><span>Projects sold</span></div>
        <div><strong>98%</strong><span>Secure payments</span></div>
      </section>

      <section className="auction-home__projects" id="projects">
        <div className="auction-home__section-heading">
          <div>
            <p>Live opportunities</p>
            <h2>Featured project auctions</h2>
          </div>
          <a href="#projects">View all projects <span>→</span></a>
        </div>

        <div className="auction-home__project-grid">
          {featuredProjects.map((project) => (
            <article className="auction-project" key={project.title}>
              <div className={`auction-project__visual auction-project__visual--${project.theme}`}>
                <span className="auction-project__category">{project.category}</span>
                <div className="auction-project__mockup">
                  <i /><i /><i />
                  <span />
                  <strong>{project.title}</strong>
                  <em />
                  <em />
                </div>
              </div>
              <div className="auction-project__content">
                <h3>{project.title}</h3>
                <div className="auction-project__details">
                  <div><span>Current bid</span><strong>{project.price}</strong></div>
                  <div><span>Bids</span><strong>{project.bids}</strong></div>
                  <div><span>Ends in</span><strong>{project.time}</strong></div>
                </div>
                <NavLink to="/Devdashboard">View auction <span>→</span></NavLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="auction-home__how" id="how-it-works">
        <div className="auction-home__section-heading">
          <div>
            <p>Simple and secure</p>
            <h2>How Zenvyro works</h2>
          </div>
        </div>
        <div className="auction-home__steps">
          <article><span>01</span><h3>Discover</h3><p>Browse verified digital projects across web, mobile, SaaS, and design.</p></article>
          <article><span>02</span><h3>Place a bid</h3><p>Choose a project, submit your offer, and communicate directly with the seller.</p></article>
          <article><span>03</span><h3>Own the work</h3><p>Complete a secure checkout and receive the project files and documentation.</p></article>
        </div>
      </section>

      <section className="auction-home__cta" id="about">
        <div>
          <p>Ready to make your next move?</p>
          <h2>Turn digital ideas into real opportunities.</h2>
        </div>
        <NavLink to="/Signup">Join Zenvyro <span>→</span></NavLink>
      </section>

      <footer className="auction-home__footer">
        <NavLink to="/Landing" className="auction-home__brand">
          <span>Z</span> ZENVYRO
        </NavLink>
        <p>Project auctions for the modern digital economy.</p>
        <span>© 2026 Zenvyro</span>
      </footer>
    </main>
  )
}

export default Landing
