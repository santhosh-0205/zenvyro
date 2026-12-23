import React, { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Signup from '../customers/signup'
import '../styles/navbar.css'

function Navbar() {
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('zenvyroAccount')) || null
    } catch {
      return null
    }
  })
  const location = useLocation()

  const isActiveLink = (path, hash = '') =>
    location.pathname === path && (!hash || location.hash === hash)

  useEffect(() => {
    if (!isSignupOpen) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsSignupOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isSignupOpen])

  useEffect(() => {
    const syncAccount = () => {
      try {
        setAccount(JSON.parse(localStorage.getItem('zenvyroAccount')) || null)
      } catch {
        setAccount(null)
      }
    }

    window.addEventListener('zenvyro-account-updated', syncAccount)
    window.addEventListener('storage', syncAccount)

    return () => {
      window.removeEventListener('zenvyro-account-updated', syncAccount)
      window.removeEventListener('storage', syncAccount)
    }
  }, [])

  return (
    <>
      <header className="auction-navbar">
        <div className="auction-navbar__inner">
          <NavLink to="/Landing" className="auction-navbar__brand" aria-label="Zenvyro home">
            <span>Z</span>
            <b>ZENVYRO</b>
          </NavLink>

          <nav className="auction-navbar__links" aria-label="Main navigation">
            <NavLink
              to="/Landing"
              className={isActiveLink('/Landing') ? 'active' : ''}
            >
              Home
            </NavLink>
            <NavLink
              to="/HowItWorks"
              className={isActiveLink('/HowItWorks') ? 'active' : ''}
            >
              How it works
            </NavLink>
            <NavLink
              to="/About"
              className={isActiveLink('/About') ? 'active' : ''}
            >
              About
            </NavLink>
            <NavLink
              to="/Devdashboard"
              className={isActiveLink('/Devdashboard') ? 'active' : ''}
            >
              All projects
            </NavLink>
          </nav>

          <div className="auction-navbar__actions">
            {account ? (
              <button
                type="button"
                className="auction-navbar__account"
                aria-label={`Show profile for ${account.name}`}
                aria-expanded={isProfileOpen}
                onClick={() => setIsProfileOpen((current) => !current)}
              >
                <span>{account.name.charAt(0).toUpperCase()}</span>
                <div>
                  <small>{account.type === 'developer' ? 'Developer' : 'Customer'}</small>
                  <strong>{account.name}</strong>
                </div>
              </button>
            ) : (
              <button
                type="button"
                className="auction-navbar__signup"
                onClick={() => setIsSignupOpen(true)}
              >
                Sign up
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </header>

      {account && isProfileOpen && (
        <section className="auction-navbar__profile" aria-label="Account profile">
          <div className="auction-navbar__profile-head">
            <span>{account.name.charAt(0).toUpperCase()}</span>
            <div>
              <small>Account profile</small>
              <strong>{account.name}</strong>
            </div>
          </div>

          <dl>
            <div>
              <dt>Account type</dt>
              <dd>{account.type === 'developer' ? 'Developer' : 'Customer'}</dd>
            </div>
            <div>
              <dt>Email address</dt>
              <dd>{account.email}</dd>
            </div>
          </dl>

          <div className="auction-navbar__profile-actions">
            <NavLink to="/Dashboard" onClick={() => setIsProfileOpen(false)}>
              Open dashboard
            </NavLink>
            <button type="button" onClick={() => setIsProfileOpen(false)}>
              Close profile
            </button>
          </div>
        </section>
      )}

      {isSignupOpen && (
        <Signup isModal onClose={() => setIsSignupOpen(false)} />
      )}
    </>
  )
}

export default Navbar
