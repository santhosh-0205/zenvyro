import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiActivity,
  FiCamera,
  FiCheck,
  FiChevronRight,
  FiEdit2,
  FiGrid,
  FiLogOut,
  FiMail,
  FiPhone,
  FiSettings,
  FiShield,
  FiUser,
  FiX,
} from 'react-icons/fi'
import '../styles/customer-dashboard.css'
import {
  clearStoredAccount,
  getStoredAccount,
  updateStoredAccount,
} from './accountAuth'

const formatDate = (value) => {
  if (!value) return 'Not recorded'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Not recorded'
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

const formatActivityDate = (value) => {
  if (!value) return 'Recently'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function CustomerDashboard() {
  const navigate = useNavigate()
  const [account, setAccount] = useState(() => getStoredAccount())
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: '', email: '', phone: '' })
  const [avatarPreview, setAvatarPreview] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const syncAccount = () => setAccount(getStoredAccount())
    window.addEventListener('zenvyro-account-updated', syncAccount)
    window.addEventListener('storage', syncAccount)

    return () => {
      window.removeEventListener('zenvyro-account-updated', syncAccount)
      window.removeEventListener('storage', syncAccount)
    }
  }, [])

  useEffect(() => {
    if (!account) {
      navigate('/Login', { replace: true })
      return
    }

    if (account.type === 'developer') {
      navigate('/Devdashboard', { replace: true })
    }
  }, [account, navigate])

  useEffect(() => {
    if (!isEditing) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsEditing(false)
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isEditing])

  if (!account) return null

  const initials = account.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  const activities = Array.isArray(account.activities) ? account.activities : []

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openEdit = () => {
    setEditForm({
      name: account.name,
      email: account.email,
      phone: account.phone || '',
    })
    setAvatarPreview(account.avatar || '')
    setAvatarError('')
    setErrors({})
    setIsEditing(true)
  }

  const handleEditField = (event) => {
    const { name, value } = event.target
    setEditForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setAvatarError('Choose a valid image file.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError('The profile picture must be smaller than 2 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setAvatarPreview(String(reader.result))
      setAvatarError('')
    }
    reader.onerror = () => setAvatarError('The profile picture could not be read.')
    reader.readAsDataURL(file)
  }

  const handleEditSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!editForm.name.trim()) nextErrors.name = 'Enter your full name.'
    if (!editForm.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!editForm.phone.trim()) {
      nextErrors.phone = 'Enter your phone number.'
    } else if (!/^[+\d][\d\s()-]{6,}$/.test(editForm.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const timestamp = new Date().toISOString()
    const updatedAccount = updateStoredAccount({
      name: editForm.name.trim(),
      email: editForm.email.trim(),
      phone: editForm.phone.trim(),
      avatar: avatarPreview,
      activities: [
        {
          title: 'Profile updated',
          detail: 'Your personal information was updated.',
          timestamp,
        },
        ...activities,
      ].slice(0, 5),
    })

    if (updatedAccount) setAccount(updatedAccount)
    setIsEditing(false)
  }

  const handleLogout = () => {
    clearStoredAccount()
    navigate('/Login', { replace: true })
  }

  return (
    <main className="customer-dashboard">
      <div className="customer-dashboard__layout">
        <aside className="customer-dashboard__sidebar">
          <div className="customer-dashboard__sidebar-brand">
            <span>Z</span>
            <strong>ZENVYRO</strong>
          </div>

          <nav aria-label="Dashboard navigation">
            <button type="button" onClick={() => scrollToSection('dashboard-overview')}>
              <FiGrid aria-hidden="true" /> Overview
            </button>
            <button type="button" onClick={() => scrollToSection('personal-info')}>
              <FiUser aria-hidden="true" /> Personal info
            </button>
            <button type="button" onClick={() => scrollToSection('recent-activity')}>
              <FiActivity aria-hidden="true" /> Recent activity
            </button>
            <button type="button" onClick={() => scrollToSection('dashboard-settings')}>
              <FiSettings aria-hidden="true" /> Settings
            </button>
          </nav>

          <button type="button" className="customer-dashboard__logout" onClick={handleLogout}>
            <FiLogOut aria-hidden="true" /> Logout
          </button>
        </aside>

        <div className="customer-dashboard__content">
          <section className="customer-dashboard__overview" id="dashboard-overview">
            <div className="customer-dashboard__profile">
              <div className="customer-dashboard__avatar">
                {account.avatar ? (
                  <img src={account.avatar} alt={`${account.name}'s profile`} />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <div>
                <p>Customer account</p>
                <h1>Welcome back, {account.name}!</h1>
                <span>{account.email}</span>
              </div>
            </div>
            <button type="button" onClick={openEdit}>
              <FiEdit2 aria-hidden="true" /> Edit profile
            </button>
          </section>

          <section className="customer-dashboard__cards" id="personal-info">
            <article className="customer-dashboard__card">
              <div className="customer-dashboard__card-heading">
                <span><FiUser aria-hidden="true" /></span>
                <div>
                  <p>Personal information</p>
                  <h2>Your profile details</h2>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Full name</dt>
                  <dd>{account.name}</dd>
                </div>
                <div>
                  <dt>Email address</dt>
                  <dd>{account.email}</dd>
                </div>
                <div>
                  <dt>Phone number</dt>
                  <dd>{account.phone || 'Not provided'}</dd>
                </div>
              </dl>
            </article>

            <article className="customer-dashboard__card">
              <div className="customer-dashboard__card-heading">
                <span><FiShield aria-hidden="true" /></span>
                <div>
                  <p>Account details</p>
                  <h2>Membership information</h2>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Account type</dt>
                  <dd>Customer</dd>
                </div>
                <div>
                  <dt>Account status</dt>
                  <dd><span className="customer-dashboard__status">Active</span></dd>
                </div>
                <div>
                  <dt>Registration date</dt>
                  <dd>{formatDate(account.registeredAt)}</dd>
                </div>
              </dl>
            </article>
          </section>

          <section className="customer-dashboard__lower">
            <article className="customer-dashboard__card customer-dashboard__activity" id="recent-activity">
              <div className="customer-dashboard__card-heading">
                <span><FiActivity aria-hidden="true" /></span>
                <div>
                  <p>Recent activities</p>
                  <h2>Your latest account updates</h2>
                </div>
              </div>

              {activities.length > 0 ? (
                <ul>
                  {activities.slice(0, 5).map((item, index) => (
                    <li key={`${item.timestamp}-${index}`}>
                      <span><FiCheck aria-hidden="true" /></span>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                        <small>{formatActivityDate(item.timestamp)}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="customer-dashboard__empty">No recent activity yet.</p>
              )}
            </article>

            <article className="customer-dashboard__card customer-dashboard__settings" id="dashboard-settings">
              <div className="customer-dashboard__card-heading">
                <span><FiSettings aria-hidden="true" /></span>
                <div>
                  <p>Settings</p>
                  <h2>Manage your account</h2>
                </div>
              </div>
              <button type="button" onClick={openEdit}>
                <span><FiUser aria-hidden="true" /> Profile information</span>
                <FiChevronRight aria-hidden="true" />
              </button>
              <button type="button" onClick={handleLogout}>
                <span><FiLogOut aria-hidden="true" /> Logout from this device</span>
                <FiChevronRight aria-hidden="true" />
              </button>
            </article>
          </section>
        </div>
      </div>

      {isEditing && (
        <div
          className="customer-dashboard__modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsEditing(false)
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="edit-profile-title">
            <div className="customer-dashboard__modal-head">
              <div>
                <p>Edit profile</p>
                <h2 id="edit-profile-title">Update your information</h2>
              </div>
              <button type="button" onClick={() => setIsEditing(false)} aria-label="Close edit profile">
                <FiX aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit}>
              <div className="customer-dashboard__photo-edit">
                <div>
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="New profile preview" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <label>
                  <FiCamera aria-hidden="true" />
                  Change photo
                  <input type="file" accept="image/*" onChange={handleAvatarChange} />
                </label>
                {avatarPreview && (
                  <button type="button" onClick={() => setAvatarPreview('')}>
                    Remove photo
                  </button>
                )}
                {avatarError && <small>{avatarError}</small>}
              </div>

              <label>
                <span><FiUser aria-hidden="true" /> Full name</span>
                <input name="name" value={editForm.name} onChange={handleEditField} />
                {errors.name && <small>{errors.name}</small>}
              </label>

              <label>
                <span><FiMail aria-hidden="true" /> Email address</span>
                <input type="email" name="email" value={editForm.email} onChange={handleEditField} />
                {errors.email && <small>{errors.email}</small>}
              </label>

              <label>
                <span><FiPhone aria-hidden="true" /> Phone number</span>
                <input type="tel" name="phone" value={editForm.phone} onChange={handleEditField} />
                {errors.phone && <small>{errors.phone}</small>}
              </label>

              <div className="customer-dashboard__modal-actions">
                <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
                <button type="submit"><FiCheck aria-hidden="true" /> Save changes</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default CustomerDashboard
