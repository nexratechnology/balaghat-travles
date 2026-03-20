import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'
import { company, navItems } from '../data/siteContent'
import useReveal from '../hooks/useReveal'

const LOGO_SRC = '/BTT%20Logo.jpeg'

function Layout() {
  useReveal()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()

    const email = newsletterEmail.trim()
    if (!email) {
      return
    }

    const message = `Hello, I want to subscribe for travel offers and updates. My email is: ${email}`
    window.open(`${company.whatsappHref}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setNewsletterEmail('')
  }

  const closeMobileNav = () => {
    setIsMobileNavOpen(false)
  }

  return (
    <div className="site-shell">
      <ScrollToTop />

      <header className="site-header">
        <div className="site-header__top">
          <div className="site-header__top-inner">
            <div className="top-strip">
              <span>All India Tours</span>
              <span>Nepal & Bhutan Packages</span>
              <span>Group and Family Bookings</span>
            </div>
            <div className="top-strip top-strip--contact">
              <span className="top-strip__owner">Dr.Dharmendra Pardhi</span>
              <a href={company.phoneHref}>{company.phoneLabel}</a>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>

        <div className="site-header__inner">
          <NavLink className="brand-lockup" onClick={closeMobileNav} to="/">
            <img alt="Balaghat Tour and Travels logo" className="brand-mark brand-mark--image" decoding="async" fetchPriority="high" src={LOGO_SRC} />
            <span className="brand-copy">
              <span className="brand-title">{company.name}</span>
              <span className="brand-subtitle">Road journeys across India, Nepal, and Bhutan</span>
            </span>
          </NavLink>

          <button
            aria-controls="site-navigation"
            aria-expanded={isMobileNavOpen}
            aria-label={isMobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="mobile-nav-toggle"
            onClick={() => setIsMobileNavOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-panel${isMobileNavOpen ? ' nav-panel--open' : ''}`} id="site-navigation">
            <nav className="main-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
                  onClick={closeMobileNav}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-actions">
              <a className="button button-call button-call--blink header-contact-button" href={company.phoneHref}>
                <svg aria-hidden="true" className="button-icon" viewBox="0 0 24 24">
                  <path
                    d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.11.36 2.31.55 3.57.55.56 0 1 .44 1 1V20c0 .56-.44 1-1 1C10.61 21 3 13.39 3 4c0-.56.44-1 1-1h3.5c.56 0 1 .44 1 1 0 1.26.19 2.46.55 3.57.11.35.03.75-.24 1.02l-2.19 2.2Z"
                    fill="currentColor"
                  />
                </svg>
                <span>{company.phoneLabel}</span>
              </a>
              <a className="button button-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer">
                <svg aria-hidden="true" className="button-icon" viewBox="0 0 24 24">
                  <path
                    d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.52 0 .18 5.34.18 11.88c0 2.1.54 4.14 1.62 5.94L0 24l6.36-1.68a11.9 11.9 0 0 0 5.7 1.44h.06c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.26-6.18-3.48-8.4ZM12.12 21.72h-.06a9.9 9.9 0 0 1-5.04-1.38l-.36-.18-3.78.96 1.02-3.66-.24-.36a9.8 9.8 0 0 1-1.5-5.22c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.1 1.02 6.96 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.46-4.44 9.9-9.78 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.96-.27-.09-.45-.15-.66.15-.18.3-.75.96-.9 1.14-.18.21-.33.24-.63.09-.3-.15-1.23-.45-2.37-1.47-.87-.78-1.47-1.77-1.65-2.07-.15-.3 0-.48.12-.66.15-.15.3-.33.45-.51.15-.18.18-.3.3-.48.09-.18.03-.36-.03-.51-.09-.15-.66-1.59-.9-2.16-.24-.57-.48-.48-.66-.48h-.57c-.18 0-.48.06-.72.33-.24.27-.96.93-.96 2.28 0 1.32.99 2.61 1.11 2.79.15.18 1.95 2.97 4.74 4.17.66.3 1.2.48 1.62.63.69.21 1.32.18 1.8.12.54-.09 1.77-.72 2.01-1.41.27-.69.27-1.29.18-1.41-.06-.12-.24-.18-.51-.33Z"
                    fill="currentColor"
                  />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="page-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="footer-grid">
            <div className="footer-column">
              <img alt="Balaghat Tour and Travels logo" className="footer-logo" decoding="async" loading="lazy" src={LOGO_SRC} />
              <div className="footer-copy">
                <p>{company.tagline}</p>
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-heading">Quick Links</p>
              <div className="footer-link-list">
                {navItems.map((item) => (
                  <NavLink key={item.path} to={item.path}>
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-heading">Contact Info</p>
              <div className="footer-contact-list">
                <p>Balaghat, Madhya Pradesh, India</p>
                <a href={company.phoneHref}>{company.phoneLabel}</a>
                <a href={company.emailHref}>{company.emailLabel}</a>
                <a href={company.whatsappHref} rel="noreferrer" target="_blank">
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-heading">Newsletter</p>
              <div className="footer-newsletter">
                <p>Subscribe to get special offers and travel tips on WhatsApp.</p>
                <form className="footer-newsletter__form" onSubmit={handleNewsletterSubmit}>
                  <input
                    aria-label="Email address"
                    autoComplete="email"
                    onChange={(event) => setNewsletterEmail(event.target.value)}
                    placeholder="Your email"
                    required
                    type="email"
                    value={newsletterEmail}
                  />
                  <button className="button footer-newsletter__button" type="submit">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 {company.name}. All rights reserved.</p>
            <div className="footer-bottom__links">
              <NavLink onClick={closeMobileNav} to="/privacy">Privacy Policy</NavLink>
              <NavLink onClick={closeMobileNav} to="/terms">Terms of Service</NavLink>
            </div>
            <div className="footer-bottom__socials" aria-label="Social links">
              <a className="footer-social footer-social--whatsapp" href={company.whatsappHref} rel="noreferrer" target="_blank">
                <svg aria-hidden="true" className="footer-icon" viewBox="0 0 24 24">
                  <path
                    d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.52 0 .18 5.34.18 11.88c0 2.1.54 4.14 1.62 5.94L0 24l6.36-1.68a11.9 11.9 0 0 0 5.7 1.44h.06c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.26-6.18-3.48-8.4ZM12.12 21.72h-.06a9.9 9.9 0 0 1-5.04-1.38l-.36-.18-3.78.96 1.02-3.66-.24-.36a9.8 9.8 0 0 1-1.5-5.22c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.1 1.02 6.96 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.46-4.44 9.9-9.78 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.96-.27-.09-.45-.15-.66.15-.18.3-.75.96-.9 1.14-.18.21-.33.24-.63.09-.3-.15-1.23-.45-2.37-1.47-.87-.78-1.47-1.77-1.65-2.07-.15-.3 0-.48.12-.66.15-.15.3-.33.45-.51.15-.18.18-.3.3-.48.09-.18.03-.36-.03-.51-.09-.15-.66-1.59-.9-2.16-.24-.57-.48-.48-.66-.48h-.57c-.18 0-.48.06-.72.33-.24.27-.96.93-.96 2.28 0 1.32.99 2.61 1.11 2.79.15.18 1.95 2.97 4.74 4.17.66.3 1.2.48 1.62.63.69.21 1.32.18 1.8.12.54-.09 1.77-.72 2.01-1.41.27-.69.27-1.29.18-1.41-.06-.12-.24-.18-.51-.33Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a className="footer-social footer-social--call" href={company.phoneHref}>
                <svg aria-hidden="true" className="footer-icon" viewBox="0 0 24 24">
                  <path
                    d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.11.36 2.31.55 3.57.55.56 0 1 .44 1 1V20c0 .56-.44 1-1 1C10.61 21 3 13.39 3 4c0-.56.44-1 1-1h3.5c.56 0 1 .44 1 1 0 1.26.19 2.46.55 3.57.11.35.03.75-.24 1.02l-2.19 2.2Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a className="footer-social footer-social--instagram" href={company.instagramHref} rel="noreferrer" target="_blank">
                <svg aria-hidden="true" className="footer-icon" viewBox="0 0 24 24">
                  <path
                    d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 6.85A5.15 5.15 0 1 1 6.85 12 5.16 5.16 0 0 1 12 6.85Zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.35 3.35 0 0 0 12 8.65Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
