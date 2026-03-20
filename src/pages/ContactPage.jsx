import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import SectionHeader from '../components/SectionHeader'
import { company, faqs, mediaGallery } from '../data/siteContent'
import { pageSeo } from '../seo'

function ContactPage() {
  const [error, setError] = useState('')
  const [typedLine, setTypedLine] = useState('')
  const [activeHeroImage, setActiveHeroImage] = useState(0)
  const contactHeroImages = mediaGallery.slice(4, 10).map((item) => item.image)

  useEffect(() => {
    const finalText = 'booking support, and route guidance.'

    if (typedLine === finalText) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setTypedLine(finalText.slice(0, typedLine.length + 1))
    }, 32)

    return () => window.clearTimeout(timeout)
  }, [typedLine])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % contactHeroImages.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [contactHeroImages.length])

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim() || ''
    const phone = formData.get('phone')?.toString().trim() || ''
    const destination = formData.get('destination')?.toString().trim() || ''
    const travelType = formData.get('travelType')?.toString().trim() || ''
    const dates = formData.get('dates')?.toString().trim() || ''
    const details = formData.get('details')?.toString().trim() || ''

    if (!name || !phone || !destination || !travelType) {
      setError('Please fill name, phone, destination, and travel type before sending the enquiry.')
      return
    }

    setError('')

    const message = [
      'New tour enquiry',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Destination: ${destination}`,
      `Travel Type: ${travelType}`,
      dates ? `Travel Dates: ${dates}` : '',
      details ? `Details: ${details}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.open(`${company.whatsappHref}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <Seo {...pageSeo.contact} />

      <section className="section-shell contact-hero reveal">
        <div className="contact-hero__media">
          {contactHeroImages.map((image, index) => (
            <img
              alt=""
              aria-hidden="true"
              className={`contact-hero__image${index === activeHeroImage ? ' contact-hero__image--active' : ''}`}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              key={image}
              loading={index === 0 ? 'eager' : 'lazy'}
              src={image}
            />
          ))}
          <div className="contact-hero__overlay" />
          <div className="contact-hero__content">
            <p className="eyebrow eyebrow--light">Contact And Booking</p>
            <h1>
              <span>Contact the team for tour planning,</span>
              <span className="contact-hero__typed">{typedLine || 'booking support, and route guidance.'}</span>
            </h1>
            <p className="page-hero__text">
              Call directly or send your trip details on WhatsApp for faster planning and confirmation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell contact-layout">
        <article className="glass-card contact-card">
          <h3>Talk To The Agency</h3>
          <p>
            Call or message directly for package discussions, temple routes, custom departures, family travel,
            and international road-tour planning.
          </p>
          <div className="contact-point">
            <span>Phone</span>
            <a href={company.phoneHref}>{company.phoneLabel}</a>
          </div>
          <div className="contact-point">
            <span>WhatsApp</span>
            <a href={company.whatsappHref} target="_blank" rel="noreferrer">
              Start Chat
            </a>
          </div>
          <div className="contact-point">
            <span>Coverage</span>
            <p>{company.tagline}</p>
          </div>
        </article>

        <form className="glass-card enquiry-form" noValidate onSubmit={handleSubmit}>
          <h3>Quick Enquiry Form</h3>
          <div className="form-grid">
            <label>
              Full Name
              <input autoComplete="name" name="name" placeholder="Customer name" required type="text" />
            </label>
            <label>
              Phone Number
              <input
                autoComplete="tel"
                inputMode="tel"
                name="phone"
                pattern="[0-9+()\\-\\s]{7,20}"
                placeholder="Mobile number"
                required
                type="tel"
              />
            </label>
            <label>
              Destination
              <input name="destination" placeholder="Ayodhya, Nepal, Bhutan..." required type="text" />
            </label>
            <label>
              Travel Type
              <select defaultValue="" name="travelType" required>
                <option value="" disabled>
                  Select package type
                </option>
                <option>Pilgrimage</option>
                <option>Family Tour</option>
                <option>Group Departure</option>
                <option>Nepal / Bhutan</option>
              </select>
            </label>
            <label className="form-grid__full">
              Travel Dates
              <input name="dates" placeholder="Preferred dates or month" type="text" />
            </label>
            <label className="form-grid__full">
              Trip Details
              <textarea
                maxLength="1200"
                name="details"
                placeholder="Share group size, route, and travel requirement"
                rows="5"
              />
            </label>
          </div>
          {error ? <p className="form-error">{error}</p> : null}
          <div className="hero__actions">
            <button className="button button-primary" type="submit">
              Send Enquiry
            </button>
            <a className="button button-secondary" href={company.whatsappHref} target="_blank" rel="noreferrer">
              Send On WhatsApp
            </a>
          </div>
        </form>
      </section>

      <section className="section-shell">
        <SectionHeader eyebrow="FAQ" title="Clear answers for common customer doubts." />
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="glass-card faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export default ContactPage
