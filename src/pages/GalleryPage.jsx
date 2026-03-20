import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import SectionHeader from '../components/SectionHeader'
import { mediaGallery } from '../data/siteContent'
import { pageSeo } from '../seo'

function GalleryPage() {
  const featuredGallery = mediaGallery.slice(0, 10)
  const galleryHeroImages = mediaGallery.slice(8, 14).map((item) => item.image)
  const [typedLine, setTypedLine] = useState('')
  const [activeHeroImage, setActiveHeroImage] = useState(0)

  useEffect(() => {
    const finalText = 'and moving visual stories from the journey.'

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
      setActiveHeroImage((current) => (current + 1) % galleryHeroImages.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [galleryHeroImages.length])

  return (
    <>
      <Seo {...pageSeo.gallery} />

      <section className="section-shell contact-hero reveal">
        <div className="contact-hero__media">
          {galleryHeroImages.map((image, index) => (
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
            <p className="eyebrow eyebrow--light">Gallery And Media</p>
            <h1>
              <span>Travel moments, destination photos,</span>
              <span className="contact-hero__typed">{typedLine || 'and moving visual stories from the journey.'}</span>
            </h1>
            <p className="page-hero__text">
              The gallery now uses your image collection in connected sliding and mosaic layouts instead of scattered
              single-image cards.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell gallery-reel">
        <SectionHeader
          eyebrow="Visual Reel"
          title="An auto-moving travel reel built from your current media set."
          text="This strip keeps multiple destinations visible at once and continuously rotates them for a more production-ready presentation."
        />
        <div className="journey-reel__viewport">
          <div className="journey-reel__track journey-reel__track--gallery">
            {[...mediaGallery, ...mediaGallery].map((item, index) => (
              <article className="journey-reel__card journey-reel__card--gallery" key={`${item.title}-gallery-${index}`}>
                <img alt={item.title} className="journey-reel__image" decoding="async" loading="lazy" src={item.image} />
                <div className="journey-reel__overlay">
                  <span>{item.tag}</span>
                  <strong>{item.title}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell gallery-showcase">
        <SectionHeader
          eyebrow="Travel Collection"
          title="A multi-image showcase for pilgrimage, scenic, and family journeys."
          text="The photos below are arranged as one larger collection so the page feels cohesive."
        />
        <div className="gallery-grid gallery-grid--media gallery-grid--stacked">
          {featuredGallery.map((item) => (
            <article className="glass-card gallery-card gallery-card--large" key={item.title}>
              <img alt={item.title} className="gallery-card__media gallery-card__media--photo" decoding="async" loading="lazy" src={item.image} />
              <div className="gallery-card__content">
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default GalleryPage
