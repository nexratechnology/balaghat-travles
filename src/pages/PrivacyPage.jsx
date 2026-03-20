import Seo from '../components/Seo'
import { company } from '../data/siteContent'
import { pageSeo } from '../seo'

function PrivacyPage() {
  return (
    <>
      <Seo {...pageSeo.privacy} />

      <section className="page-hero section-shell legal-page">
        <p className="eyebrow">Privacy Policy</p>
        <h1>Privacy practices for enquiries, WhatsApp conversations, and website usage.</h1>
        <div className="legal-copy">
          <p>
            {company.name} collects only the information that visitors voluntarily share through calls, WhatsApp
            messages, and enquiry forms. This may include name, phone number, destination interest, travel dates,
            and trip requirements.
          </p>
          <p>
            The information is used only for route discussion, package planning, booking support, and customer
            communication. We do not sell personal information to third parties.
          </p>
          <p>
            If you contact the business through WhatsApp, your conversation is also governed by WhatsApp&apos;s own
            privacy terms. Visitors should avoid sending highly sensitive personal or payment data through public or
            unsecured channels.
          </p>
          <p>
            For privacy-related questions or requests to remove previously shared enquiry details, contact the team
            directly on phone, WhatsApp, or email at <a href={company.emailHref}>{company.emailLabel}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

export default PrivacyPage
