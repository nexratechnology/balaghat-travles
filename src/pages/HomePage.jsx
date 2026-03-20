import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Seo from '../components/Seo'
import SectionHeader from '../components/SectionHeader'
import {
  bookingSteps,
  company,
  featuredPackages,
  mediaGallery,
  testimonials,
  touristHighlights,
} from '../data/siteContent'
import { pageSeo } from '../seo'

const heroHeading =
  'Rediscover soulful road journeys filled with sacred places, natural beauty, peaceful escapes, and meaningful moments for families, couples, groups, and solo travelers.'

const heroDescription =
  'From temple routes and spiritual darshan to marble valleys, waterfalls, forests, and mountain roads, every trip is designed to inspire peace, togetherness, and lasting memories. Whether you are planning a family holiday, a devotional yatra, a romantic getaway, or a solo journey to reconnect with yourself, the road ahead becomes part of the experience.'

function HomePage() {
  const heroImages = mediaGallery.map((item) => item.image)
  const [activeHighlight, setActiveHighlight] = useState(0)
  const [activeHeroImage, setActiveHeroImage] = useState(0)
  const [typedHeroHeading, setTypedHeroHeading] = useState('')
  const [typedHeroDescription, setTypedHeroDescription] = useState('')

  useEffect(() => {
    if (typedHeroHeading === heroHeading) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setTypedHeroHeading(heroHeading.slice(0, typedHeroHeading.length + 1))
    }, 12)

    return () => window.clearTimeout(timeout)
  }, [typedHeroHeading])

  useEffect(() => {
    if (typedHeroDescription === heroDescription) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setTypedHeroDescription(heroDescription.slice(0, typedHeroDescription.length + 1))
    }, 14)

    return () => window.clearTimeout(timeout)
  }, [typedHeroDescription])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHighlight((current) => (current + 1) % touristHighlights.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % heroImages.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [heroImages.length])

  return (
    <>
      <Seo {...pageSeo.home} />

      <section className="cinema-hero">
        <div className="cinema-hero__media">
          {heroImages.map((image, index) => (
            <img
              alt=""
              aria-hidden="true"
              className={`cinema-hero__image${index === activeHeroImage ? ' cinema-hero__image--active' : ''}`}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              key={image}
              loading={index === 0 ? 'eager' : 'lazy'}
              src={image}
            />
          ))}
        </div>
        <div className="cinema-hero__veil" />
        <div className="cinema-hero__glow cinema-hero__glow--one" />
        <div className="cinema-hero__glow cinema-hero__glow--two" />

        <div className="section-shell cinema-hero__content">
          <div className="cinema-hero__copy reveal">
            <h1 aria-live="polite" className="cinema-hero__heading cinema-hero__heading--typed">
              {typedHeroHeading}
            </h1>
            <p aria-live="polite" className="cinema-hero__text cinema-hero__text--typed">
              {typedHeroDescription}
            </p>

            <div className="hero__actions cinema-hero__actions">
              <a className="button button-whatsapp button-primary--pulse" href={company.whatsappHref} target="_blank" rel="noreferrer">
                <svg aria-hidden="true" className="button-icon" viewBox="0 0 24 24">
                  <path
                    d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.52 0 .18 5.34.18 11.88c0 2.1.54 4.14 1.62 5.94L0 24l6.36-1.68a11.9 11.9 0 0 0 5.7 1.44h.06c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.26-6.18-3.48-8.4ZM12.12 21.72h-.06a9.9 9.9 0 0 1-5.04-1.38l-.36-.18-3.78.96 1.02-3.66-.24-.36a9.8 9.8 0 0 1-1.5-5.22c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.1 1.02 6.96 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.46-4.44 9.9-9.78 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.96-.27-.09-.45-.15-.66.15-.18.3-.75.96-.9 1.14-.18.21-.33.24-.63.09-.3-.15-1.23-.45-2.37-1.47-.87-.78-1.47-1.77-1.65-2.07-.15-.3 0-.48.12-.66.15-.15.3-.33.45-.51.15-.18.18-.3.3-.48.09-.18.03-.36-.03-.51-.09-.15-.66-1.59-.9-2.16-.24-.57-.48-.48-.66-.48h-.57c-.18 0-.48.06-.72.33-.24.27-.96.93-.96 2.28 0 1.32.99 2.61 1.11 2.79.15.18 1.95 2.97 4.74 4.17.66.3 1.2.48 1.62.63.69.21 1.32.18 1.8.12.54-.09 1.77-.72 2.01-1.41.27-.69.27-1.29.18-1.41-.06-.12-.24-.18-.51-.33Z"
                    fill="currentColor"
                  />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a className="button button-call button-call--blink" href={company.phoneHref}>
                <svg aria-hidden="true" className="button-icon" viewBox="0 0 24 24">
                  <path
                    d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.11.36 2.31.55 3.57.55.56 0 1 .44 1 1V20c0 .56-.44 1-1 1C10.61 21 3 13.39 3 4c0-.56.44-1 1-1h3.5c.56 0 1 .44 1 1 0 1.26.19 2.46.55 3.57.11.35.03.75-.24 1.02l-2.19 2.2Z"
                    fill="currentColor"
                  />
                </svg>
                <span>{company.phoneLabel}</span>
              </a>
              <NavLink className="button button-tertiary" to="/packages">
                Explore Packages
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell experience-band reveal">
        <div className="experience-band__header reveal">
          <p className="eyebrow">Why Choose Us</p>
          <h2>Why Choose Us</h2>
          <p className="section-header__text">
            We provide dependable road-tour planning with direct support, practical routes, and better comfort for
            families, yatra groups, and cross-border journeys.
          </p>
        </div>

        <div className="experience-grid experience-grid--feature">
          <article className="experience-feature reveal" style={{ '--delay': '0.05s' }}>
            <span className="experience-feature__icon" aria-hidden="true">
              &#9786;
            </span>
            <div>
              <h3>Experienced Support</h3>
              <p>Direct guidance for route planning, stop timing, booking discussion, and departure coordination.</p>
            </div>
          </article>

          <article className="experience-feature reveal" style={{ '--delay': '0.1s' }}>
            <span className="experience-feature__icon" aria-hidden="true">
              &#10003;
            </span>
            <div>
              <h3>Safety First</h3>
              <p>Travel plans are discussed with comfort, practical pacing, and smoother family-friendly movement in mind.</p>
            </div>
          </article>

          <article className="experience-feature reveal" style={{ '--delay': '0.15s' }}>
            <span className="experience-feature__icon" aria-hidden="true">
              &#9678;
            </span>
            <div>
              <h3>Customized Itineraries</h3>
              <p>Flexible plans for Ayodhya, Prayagraj, Nepal circuits, scenic stops, and custom group departures.</p>
            </div>
          </article>

          <article className="experience-feature reveal" style={{ '--delay': '0.2s' }}>
            <span className="experience-feature__icon" aria-hidden="true">
              &#9733;
            </span>
            <div>
              <h3>Affordable Packages</h3>
              <p>Clear package discussion and direct phone or WhatsApp support without confusing enquiry steps.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell destination-showcase reveal">
        <div className="destination-showcase__header">
          <SectionHeader
            eyebrow="Tour Categories"
            title="Tourist places and destination circuits that switch automatically as users explore."
            text="Your current travel photos are now reused in a cleaner rotating layout instead of isolated one-image blocks."
          />
        </div>

        <div className="destination-carousel">
          <div className="destination-track" style={{ '--active-index': activeHighlight }}>
            {touristHighlights.map((place, index) => {
              const offset = index - activeHighlight
              const normalizedOffset =
                offset < -2 ? offset + touristHighlights.length : offset > 2 ? offset - touristHighlights.length : offset

              return (
                <article
                  className={`destination-card destination-card--offset-${Math.max(-2, Math.min(2, normalizedOffset))}`}
                  key={place.title}
                >
                  <img alt={place.title} className="destination-card__image" decoding="async" loading="lazy" src={place.image} />
                  <div className="destination-card__body">
                    <p>{place.description}</p>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="destination-dots" aria-label="Tour categories slider status">
            {touristHighlights.map((place, index) => (
              <button
                aria-label={`Show ${place.title}`}
                className={`destination-dot${activeHighlight === index ? ' destination-dot--active' : ''}`}
                key={place.title}
                onClick={() => setActiveHighlight(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell journey-reel reveal">
        <SectionHeader
          eyebrow="Travel Visuals"
          title="A continuous image reel using your current photo collection."
          text="This section keeps the media moving as one connected visual story instead of splitting photos into separate disconnected blocks."
        />
        <div className="journey-reel__viewport">
          <div className="journey-reel__track">
            {[...mediaGallery, ...mediaGallery].map((item, index) => (
              <article className="journey-reel__card" key={`${item.title}-${index}`}>
                <img alt={item.title} className="journey-reel__image" decoding="async" loading="lazy" src={item.image} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell reveal featured-tours-section">
        <div className="glass-card featured-tours__hero reveal">
          <div className="featured-tours__intro">
            <p className="eyebrow">Featured Tours</p>
            <h2>Flagship route plans for pilgrimage, family groups, and cross-border travel.</h2>
            <p className="section-header__text">
              A cleaner package section with practical route structure, stop visibility, and better reading flow for
              first-time customers.
            </p>
          </div>
          <div className="featured-tours__badges">
            <span>Temple circuits</span>
            <span>Family departures</span>
            <span>Nepal road plans</span>
            <span>Custom groups</span>
          </div>
        </div>

        <div className="card-grid card-grid--three featured-tours__grid">
          {featuredPackages.map((trip, index) => (
            <article
              className={`glass-card package-card package-card--featured reveal${index === 0 ? ' package-card--priority' : ''}`}
              key={trip.title}
              style={{ '--delay': `${index * 0.08}s` }}
            >
              <div className="package-card__meta package-card__meta--featured">
                <span>{trip.duration}</span>
                <span>{trip.region}</span>
              </div>
              <p className="package-card__eyebrow">{trip.focus}</p>
              <h3>{trip.title}</h3>
              <p>{trip.blurb}</p>
              <div className="package-card__route-block">
                <span className="package-card__route-label">Route Flow</span>
                <div className="mini-route mini-route--featured">
                  {trip.stops.map((stop) => (
                    <span key={stop}>{stop}</span>
                  ))}
                </div>
              </div>
              <div className="package-card__footer">
                <p className="package-card__focus">{trip.focus}</p>
                <a className="package-card__link" href={company.whatsappHref} target="_blank" rel="noreferrer">
                  Ask on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal booking-process-section">
        <SectionHeader
          eyebrow="Booking Process"
          title="A simple enquiry process for quick trip planning."
          text="A clear three-step flow for discussing the route, confirming the plan, and moving toward departure."
        />
        <div className="card-grid card-grid--three">
          {bookingSteps.map((item, index) => (
            <article className="glass-card process-card reveal" key={item.step} style={{ '--delay': `${index * 0.08}s` }}>
              <span className="step-pill">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal testimonial-section">
        <SectionHeader eyebrow="Client Trust" title="Guest feedback that supports first-time booking confidence." />
        <div className="card-grid card-grid--three">
          {testimonials.map((item, index) => (
            <blockquote className="glass-card testimonial-card reveal" key={item.author} style={{ '--delay': `${index * 0.08}s` }}>
              <p>{item.quote}</p>
              <footer>{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  )
}

export default HomePage
