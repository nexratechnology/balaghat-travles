import SectionHeader from '../components/SectionHeader'
import { featuredPackages, packageCatalogue } from '../data/siteContent'

function PackagesPage() {
  return (
    <>
      <section className="page-hero section-shell">
        <p className="eyebrow">Tour Packages</p>
        <h1>Tour packages for temple circuits, family trips, and scenic road journeys.</h1>
        <p className="page-hero__text">
          Browse popular routes, trip formats, and package types for India, Nepal, and Bhutan travel.
        </p>
      </section>

      <section className="section-shell">
        <SectionHeader eyebrow="Catalogue" title="Popular packages for direct enquiries and quick route understanding." />
        <div className="card-grid card-grid--three">
          {packageCatalogue.map((item) => (
            <article className="glass-card package-card" key={item.title}>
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
