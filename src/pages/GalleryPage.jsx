import SectionHeader from '../components/SectionHeader'
import { galleryCards } from '../data/siteContent'

function GalleryPage() {
  return (
    <>
      <section className="page-hero section-shell">
        <p className="eyebrow">Gallery And Media</p>
        <h1>Travel moments, destination photos, and video highlights from the journey.</h1>
        <p className="page-hero__text">
          This gallery highlights temple visits, group tours, scenic routes, and travel footage from the road.
        </p>
      </section>

      <section className="section-shell">
        <SectionHeader
          eyebrow="Media Layout"
          title="Real travel visuals from Balaghat Tour and Travels."
          text="The first images and video are now integrated into the gallery."
        />
        <div className="gallery-grid gallery-grid--media">
          <article className="glass-card gallery-card gallery-card--large">
            <img alt="Temple travel experience" className="gallery-card__media" src="/media/temple-trip.jpg" />
            <div className="gallery-card__content">
              <span className="tag">Temple Tour</span>
              <h3>Spiritual destination visits</h3>
              <p>Real travel photography from a temple stop on the journey.</p>
            </div>
          </article>
          <article className="glass-card gallery-card gallery-card--large">
            <img alt="Group tour travelers" className="gallery-card__media" src="/media/group-tour.jpg" />
            <div className="gallery-card__content">
              <span className="tag">Group Departure</span>
              <h3>Community and family group tours</h3>
              <p>Group travel moments that highlight shared pilgrimage and road-trip experiences.</p>
            </div>
          </article>
          <article className="glass-card gallery-card gallery-card--video">
            <video className="gallery-card__media gallery-card__media--video" controls playsInline preload="metadata">
              <source src="/media/journey-video.mp4" type="video/mp4" />
            </video>
            <div className="gallery-card__content">
              <span className="tag">Travel Video</span>
              <h3>Journey footage from the road</h3>
              <p>Travel clips help visitors understand the on-route experience before making an enquiry.</p>
            </div>
          </article>
          {galleryCards.map((item) => (
            <article className="glass-card gallery-card" key={item.title}>
              <span className="tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell media-note">
        <div className="glass-card narrative-card">
          <h3>More Travel Memories</h3>
          <p>
            More destination photos, vehicle images, and departure moments can be added here as the gallery grows.
          </p>
        </div>
      </section>
    </>
  )
}

export default GalleryPage
