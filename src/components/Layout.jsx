import { NavLink, Outlet } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'
import { company, footerDestinations, footerFeatures, navItems } from '../data/siteContent'
import useReveal from '../hooks/useReveal'

function Layout() {
  useReveal()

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
              <a href={company.phoneHref}>{company.phoneLabel}</a>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>

        <div className="site-header__inner">
          <NavLink className="brand-lockup" to="/">
            <img alt="Balaghat Tour and Travels logo" className="brand-mark brand-mark--image" src="/media/logo-btt.png" />
            <span className="brand-copy">
              <span className="brand-title">{company.name}</span>
              <span className="brand-subtitle">Road journeys across India, Nepal, and Bhutan</span>
            </span>
          </NavLink>

          <div className="nav-panel">
            <nav className="main-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-actions">
              <a className="button button-secondary header-contact-button" href={company.phoneHref}>
                {company.phoneLabel}
              </a>
              <a className="button button-primary" href={company.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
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
          <div className="footer-hero">
            <div className="footer-brand-wrap">
              <img alt="Balaghat Tour and Travels logo" className="footer-logo" src="/media/logo-btt.png" />
              <div className="footer-copy">
                <p className="footer-brand">{company.name}</p>
                <p>{company.tagline}</p>
              </div>
            </div>
            <div className="footer-cta-row">
              <a className="button button-primary" href={company.phoneHref}>
                Call Now
              </a>
              <a className="button button-secondary" href={company.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp Booking
              </a>
            </div>
          </div>

          <div className="footer-grid">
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
              <p className="footer-heading">Popular Routes</p>
              <div className="footer-chip-list">
                {footerDestinations.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-heading">Travel Services</p>
              <div className="footer-feature-list">
                {footerFeatures.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-heading">Support</p>
              <div className="footer-contact-list">
                <a href={company.phoneHref}>{company.phoneLabel}</a>
                <a href={company.whatsappHref} rel="noreferrer" target="_blank">
                  WhatsApp Enquiry
                </a>
                <p>Available for tour planning, custom package discussion, and group departures.</p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>Balaghat Tour and Travels</p>
            <p>Road tours across India, Nepal, Bhutan, and custom spiritual circuits.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
