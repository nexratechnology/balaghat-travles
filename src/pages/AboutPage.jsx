import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import { mediaGallery } from '../data/siteContent'
import { pageSeo } from '../seo'

const values = [
  {
    icon: '\u2726',
    title: 'Excellence',
    text: 'We strive for excellence in every aspect of our service, from planning to execution.',
  },
  {
    icon: '\u26E8',
    title: 'Trust',
    text: 'Building lasting relationships through transparency, reliability, and direct support.',
  },
  {
    icon: '\u263A',
    title: 'Customer Focus',
    text: 'Your satisfaction and memorable travel experiences remain our top priorities.',
  },
  {
    icon: '\u2661',
    title: 'Passion',
    text: 'We are passionate about road travel and sharing the spiritual and scenic beauty of South Asia.',
  },
]

const trustStats = [
  { value: '12+', label: 'Years of Experience' },
  { value: '2,847', label: 'Happy Travelers' },
  { value: '47', label: 'Tour Packages' },
]

function AboutPage() {
  const [typedTitle, setTypedTitle] = useState('')

  useEffect(() => {
    const finalText = 'About Us'

    if (typedTitle === finalText) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setTypedTitle(finalText.slice(0, typedTitle.length + 1))
    }, 45)

    return () => window.clearTimeout(timeout)
  }, [typedTitle])

  return (
    <>
      <Seo {...pageSeo.about} />

      <section className="section-shell about-hero reveal">
        <div className="about-hero__media">
          <img
            alt="About Balaghat Tour and Travels"
            className="about-hero__image"
            decoding="async"
            fetchPriority="high"
            loading="eager"
            src={mediaGallery[0].image}
          />
          <div className="about-hero__overlay" />
          <div className="about-hero__content">
            <p className="eyebrow eyebrow--light">About The Company</p>
            <h1 className="about-hero__typed">{typedTitle || 'About Us'}</h1>
            <p className="about-hero__text">
              Trusted road-tour planning from Balaghat for families, pilgrimage groups, and memorable scenic journeys.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell about-story reveal">
        <div className="about-story__copy">
          <h2>Our Story</h2>
          <p>
            Balaghat Tour and Travels was founded with a vision to make spiritual and nature journeys accessible to
            families, pilgrims, and group travelers looking for practical guidance and dependable road planning.
          </p>
          <p>
            Based in the heart of Madhya Pradesh, we connect travelers with major destinations across India, Nepal,
            and nearby cross-border routes through direct support, smoother route flow, and comfortable pacing.
          </p>
          <p>
            Our team focuses on real travel needs: route discussion, stop planning, family-friendly timing, and
            better communication before departure so every journey feels safer, easier, and more memorable.
          </p>
        </div>

        <div className="about-story__visual">
          <img alt="Nature route journey" decoding="async" loading="lazy" src={mediaGallery[2].image} />
        </div>
      </section>

      <section className="section-shell about-values reveal">
        <div className="about-values__header">
          <h2>Our Values</h2>
        </div>

        <div className="about-values__grid">
          {values.map((item, index) => (
            <article className="about-value" key={item.title} style={{ '--delay': `${index * 0.08}s` }}>
              <span className="about-value__icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell about-stats reveal">
        <div className="about-stats__panel">
          <h2>Why Choose Us</h2>
          <div className="about-stats__grid">
            {trustStats.map((item) => (
              <article className="about-stat" key={item.label}>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
