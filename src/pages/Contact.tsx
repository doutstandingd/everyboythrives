import PageHero from '../components/PageHero'
import Icon from '../components/Icon'
import contactHero from '../assets/stock/contact-hero.jpg'
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from '../data/content'

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        image={contactHero}
        imageAlt="A Every Boy Thrives team member greeting visitors at a welcome table"
      />

      <section className="section section-narrow">
        <div className="contact-grid">
          <div className="contact-item">
            <h3>Email</h3>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <p className="section-note">
              Please use this address until our domain email addresses are set up.
            </p>
          </div>

          <div className="contact-item">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Every Boy Thrives on Facebook"
                className="social-link"
              >
                <Icon name="facebook" className="social-icon" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Every Boy Thrives on Instagram"
                className="social-link"
              >
                <Icon name="instagram" className="social-icon" />
              </a>
            </div>
          </div>

          <div className="contact-item">
            <h3>Our Motto</h3>
            <p>Building Leaders. Creating Legacy.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
