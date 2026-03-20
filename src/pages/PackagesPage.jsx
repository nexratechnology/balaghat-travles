import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import SectionHeader from '../components/SectionHeader'
import { featuredPackages, mediaGallery, packageCatalogue } from '../data/siteContent'
import { pageSeo } from '../seo'

function PackagesPage() {
  const packageHeroImages = mediaGallery.slice(0, 6).map((item) => item.image)
  const [activeHeroImage, setActiveHeroImage] = useState(0)
  const [typedLine, setTypedLine] = useState('')

  useEffect(() => {
    const finalText = 'and scenic road journeys.'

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
      setActiveHeroImage((current) => (current + 1) % packageHeroImages.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [packageHeroImages.length])

  return (
    <>
      <Seo {...pageSeo.packages} />

      <section className="section-shell packages-hero reveal">
        <div className="packages-hero__media">
          {packageHeroImages.map((image, index) => (
            <img
              alt=""
              aria-hidden="true"
              className={`packages-hero__image${index === activeHeroImage ? ' packages-hero__image--active' : ''}`}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              key={image}
              loading={index === 0 ? 'eager' : 'lazy'}
              src={image}
            />
          ))}
          <div className="packages-hero__overlay" />
          <div className="packages-hero__content">
            <p className="eyebrow eyebrow--light">Tour Packages</p>
            <h1>
              <span>Tour packages for temple circuits, family trips,</span>
              <span className="packages-hero__typed">{typedLine || 'and scenic road journeys.'}</span>
            </h1>
            <p className="page-hero__text">
              Browse popular routes, trip formats, and package types for India, Nepal, and Bhutan travel.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell packages-catalogue">
        <SectionHeader eyebrow="Catalogue" title="Popular packages for direct enquiries and quick route understanding." />
        <div className="card-grid card-grid--three packages-catalogue__grid">
          {packageCatalogue.map((item) => (
            <article className="glass-card package-card package-card--catalogue" key={item.title}>
              <div className="package-card__meta">
                <span>{item.duration}</span>
                <span>{item.category}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul className="plain-list">
                {item.inclusions.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell section-split">
        <SectionHeader
          eyebrow="Flagship Yatra"
          title="A featured spiritual route covering major pilgrimage and nature stops."
        />
        <article className="glass-card route-story">
          <h3>{featuredPackages[0].title}</h3>
          <p>{featuredPackages[0].blurb}</p>
          <div className="route-ribbon">
            {featuredPackages[0].stops.map((stop) => (
              <span key={stop}>{stop}</span>
            ))}
          </div>
        </article>
      </section>

      <section className="section-shell package-grid-alt">
        <article className="feature-panel">
          <p className="eyebrow eyebrow--light">For Families</p>
          <h2>Focus on comfort, route clarity, and manageable timing.</h2>
          <p>Packages are planned to keep travel smooth, practical, and easier to understand before booking.</p>
        </article>
        <article className="feature-panel">
          <p className="eyebrow eyebrow--light">For Groups</p>
          <h2>Focus on schedule control, route sequencing, and communication.</h2>
          <p>Group leaders get clearer route flow, timing, and communication before they confirm the trip.</p>
        </article>
      </section>
    </>
  )
}

export default PackagesPage
