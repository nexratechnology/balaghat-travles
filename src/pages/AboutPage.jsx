import SectionHeader from '../components/SectionHeader'
import { routeGroups, trustSignals } from '../data/siteContent'

const businessStrengths = [
  'Balaghat-based local trust with wider travel ambition',
  'Temple, family, and nature route positioning',
  'Prepared for domestic and cross-border enquiry handling',
  'Professional presentation for social media and paid promotion landing traffic',
]

const futureRoadmap = [
  {
    phase: 'Phase 01',
    title: 'Trust Building',
    text: 'A stronger online presence helps the business build trust with new families, groups, and pilgrimage travelers.',
  },
  {
    phase: 'Phase 02',
    title: 'Media Expansion',
    text: 'Real photos, reels, departure videos, and tour posters can be inserted directly into the gallery and hero sections.',
  },
  {
    phase: 'Phase 03',
    title: 'Lead Automation',
    text: 'A later phase can connect enquiries with a backend, CRM, or WhatsApp lead workflow.',
  },
]

function AboutPage() {
  return (
    <>
      <section className="page-hero section-shell">
        <p className="eyebrow">About The Company</p>
        <h1>A trusted travel company for pilgrimage, family, and road-tour planning.</h1>
        <p className="page-hero__text">
          Balaghat Tour and Travels serves travelers looking for practical planning, comfortable routes, and
          direct support for domestic and cross-border journeys.
        </p>
      </section>

      <section className="section-shell section-split">
        <SectionHeader
          eyebrow="Positioning"
          title="Dependable road-tour planning with a local support approach."
        />
        <article className="glass-card narrative-card">
          <p>
            The company focuses on pilgrimage tours, family trips, scenic journeys, and group departures from
            Balaghat to major destinations across India and Nepal.
          </p>
          <p>
            The aim is simple: clear route guidance, practical planning, and direct contact when customers need help.
          </p>
        </article>
      </section>

      <section className="section-shell">
        <SectionHeader eyebrow="Travel Zones" title="Main route clusters handled by the company." />
        <div className="card-grid card-grid--three">
          {routeGroups.map((group) => (
            <article className="glass-card info-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="plain-list">
                {group.routes.map((route) => (
                  <li key={route}>{route}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell card-grid card-grid--two">
        <article className="glass-card info-card">
          <h3>Business Strengths</h3>
          <ul className="plain-list">
            {businessStrengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="glass-card info-card">
          <h3>Website Advantages</h3>
          <ul className="plain-list">
            {trustSignals.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-shell">
        <SectionHeader eyebrow="Service Approach" title="How the business is prepared to grow with more departures and routes." />
        <div className="card-grid card-grid--three">
          {futureRoadmap.map((item) => (
            <article className="glass-card roadmap-card" key={item.phase}>
              <span className="tag">{item.phase}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default AboutPage
