import Seo from '../components/Seo'
import { company } from '../data/siteContent'
import { pageSeo } from '../seo'

function TermsPage() {
  return (
    <>
      <Seo {...pageSeo.terms} />

      <section className="page-hero section-shell legal-page">
        <p className="eyebrow">Terms Of Service</p>
        <h1>Basic booking, enquiry, and communication terms for this website.</h1>
        <div className="legal-copy">
          <p>
            This website is intended to help visitors understand routes, package formats, and contact options offered
            by {company.name}. Information shown on the website is for enquiry and planning purposes and may change
            based on dates, availability, road conditions, and final package discussion.
          </p>
          <p>
            A package or route is not considered confirmed until the customer and the business both agree on travel
            details, pricing, and booking terms through direct communication.
          </p>
          <p>
            Visitors are responsible for verifying travel dates, pickup details, route suitability, identification
            needs, and any destination-specific rules before final confirmation.
          </p>
          <p>
            For final terms related to booking, cancellation, route changes, or trip-specific pricing, contact the
            business directly on <a href={company.phoneHref}>{company.phoneLabel}</a> or <a href={company.emailHref}>{company.emailLabel}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

export default TermsPage
