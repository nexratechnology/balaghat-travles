import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import {
  bookingSteps,
  company,
  featuredPackages,
  services,
  testimonials,
  touristHighlights,
  touristPlaces,
} from '../data/siteContent'

function HomePage() {
  const heroImages = [
    '/media/ayodhya-ram-mandir.jpg',
    '/media/bhedaghat-marble-rocks.jpg',
    '/media/varanasi-ghats.jpg',
    '/media/lumbini-mayadevi.jpg',
    '/media/pokhara-valley.jpg',
    '/media/group-tour.jpg',
    '/media/temple-trip.jpg',
    '/media/images.jpg',
    '/media/images (1).jpg',
    '/media/images (2).jpg',
    '/media/images (3).jpg',
    '/media/images.webp',
    '/media/360_F_310246341_869grfwR1b87MN3qyFPe6yZZIRC83X31.jpg',
    '/media/istockphoto-530450181-612x612.jpg',
    '/media/ram-janmaboomi-ayodhya-uttar pradesh-1.jpg',
  ]
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [activeHighlight, setActiveHighlight] = useState(0)
  const [activeHeroImage, setActiveHeroImage] = useState(0)

  useEffect(() => {
    const phrase = touristPlaces[phraseIndex]
    const typingDelay = isDeleting ? 18 : 34
    const completedTyping = !isDeleting && typedText === phrase
    const completedDeleting = isDeleting && typedText === ''
    const timeoutDelay = completedTyping ? 5000 : typingDelay

    const timeout = window.setTimeout(() => {
      if (completedTyping) {
        setIsDeleting(true)
        return
      }

      if (completedDeleting) {
        setIsDeleting(false)
        setPhraseIndex((current) => (current + 1) % touristPlaces.length)
        return
      }

      setTypedText((current) =>
        isDeleting ? phrase.slice(0, current.length - 1) : phrase.slice(0, current.length + 1),
      )
    }, timeoutDelay)

    return () => window.clearTimeout(timeout)
  }, [isDeleting, phraseIndex, typedText])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHighlight((current) => (current + 1) % touristHighlights.length)
    }, 2400)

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
      <section className="cinema-hero">
        <div className="cinema-hero__media">
          {heroImages.map((image, index) => (
            <img
              alt=""
              aria-hidden="true"
              className={`cinema-hero__image${index === activeHeroImage ? ' cinema-hero__image--active' : ''}`}
              key={image}
              src={image}
            />
          ))}
        </div>
        <div className="cinema-hero__veil" />
        <div className="cinema-hero__glow cinema-hero__glow--one" />
        <div className="cinema-hero__glow cinema-hero__glow--two" />

        <div className="section-shell cinema-hero__content">
          <div className="cinema-hero__copy reveal">
            <h1>Trusted road journeys from Balaghat to</h1>
            <div className="typed-line" aria-live="polite">
              <span className="typed-word">{typedText || touristPlaces[0]}</span>
            </div>
            <p className="cinema-hero__text">
              Family tours, pilgrimage routes, group departures, and Nepal-Bhutan journeys with direct booking
              support on phone and WhatsApp.
            </p>

            <div className="hero__actions cinema-hero__actions">
              <a className="button button-primary button-primary--pulse" href={company.whatsappHref} target="_blank" rel="noreferrer">
                Book on WhatsApp
              </a>
              <a className="button button-secondary button-secondary--glass" href={company.phoneHref}>
                Call {company.phoneLabel}
              </a>
              <NavLink className="button button-tertiary" to="/packages">
                Explore Packages
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell experience-band reveal">
        <div className="experience-band__intro reveal">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Comfortable planning for temple tours, family trips, and cross-border journeys."
            text="Everything below the hero is focused on trust, route clarity, and direct conversion instead of decorative filler."
          />
        </div>

        <div className="experience-grid">
          <article className="glass-card experience-card experience-card--route reveal" style={{ '--delay': '0.05s' }}>
            <span className="experience-card__label">Popular Circuits</span>
            <h3>Popular destinations travelers ask for most.</h3>
            <div className="experience-route">
              {featuredPackages[1].stops.map((stop) => (
                <span key={stop}>{stop}</span>
              ))}
            </div>
          </article>

          <article className="glass-card experience-card experience-card--services reveal" style={{ '--delay': '0.12s' }}>
            <span className="experience-card__label">Travel Services</span>
            <div className="experience-service-list">
              {services.map((item) => (
                <div key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-card experience-card experience-card--cta reveal" style={{ '--delay': '0.18s' }}>
            <span className="experience-card__label">Quick Enquiry</span>
            <h3>Ready for a family tour, group yatra, or Nepal road plan?</h3>
            <p>Talk directly with the team for dates, pricing, vehicle details, and route planning.</p>
            <div className="experience-card__actions">
              <a className="button button-primary" href={company.whatsappHref} target="_blank" rel="noreferrer">
                Start Chat
              </a>
              <NavLink className="button button-secondary" to="/contact">
                Send Enquiry
              </NavLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell destination-showcase reveal">
        <SectionHeader
          eyebrow="Tour Categories"
          title="Tourist places and destination circuits that switch automatically as users explore."
          text="A rotating destination section inspired by travel-category sliders, rebuilt here for your own routes and photos."
        />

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
                  <img alt={place.title} className="destination-card__image" src={place.image} />
                  <div className="destination-card__body">
                    <p className="destination-card__eyebrow">{place.subtitle}</p>
                    <h3>{place.title}</h3>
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

      <section className="section-shell reveal">
        <SectionHeader
          eyebrow="Featured Tours"
          title="Featured journeys for pilgrimage, family, and international road travel."
        />
        <div className="card-grid card-grid--three">
          {featuredPackages.map((trip, index) => (
            <article className="glass-card package-card reveal" key={trip.title} style={{ '--delay': `${index * 0.08}s` }}>
              <div className="package-card__meta">
                <span>{trip.duration}</span>
                <span>{trip.region}</span>
              </div>
              <h3>{trip.title}</h3>
              <p>{trip.blurb}</p>
              <div className="mini-route">
                {trip.stops.map((stop) => (
                  <span key={stop}>{stop}</span>
                ))}
              </div>
              <p className="package-card__focus">{trip.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal">
        <SectionHeader eyebrow="Booking Process" title="A simple enquiry process for quick trip planning." />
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

      <section className="section-shell reveal">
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
