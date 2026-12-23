import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import enroll from '../assets/stock/enroll.png'
import { ENROLL_FORM_URL, CONTACT_EMAIL, REGISTRATION_FEE_NOTE } from '../data/content'

function Enroll() {
  return (
    <>
      <PageHero
        eyebrow="For Families"
        title={<>Register a <span className="hero-emphasis">Legend</span> (Mentee)</>}
        subtitle={<>Every Boy Thrives serves young boys in grades 9–12. Enrollment starts with a short conversation.
                  Since greatness in already in their future, we call them <strong className="hero-emphasis">Legends</strong>.</>}
        image={enroll}
        imageAlt="Every Boy Thrives students arriving at a program event"
      />

      <section className="section section-narrow">
        <h2>How to Get Started</h2>
        <ol className="numbered-list">
          <li>Send us a short note with your name, your legend's name and grade, and the best way to reach you.</li>
          <li>A member of our team will follow up to answer questions and share next steps.</li>
          <li>Your legend attends an orientation and is connected with a mentor and program experiences fitting their interests and goals.</li>
        </ol>

        <div className="notice-card">
          <h2>Ready to Enroll?</h2>
          <p>
            Complete our Legend Registration / Parent Consent form to get started.
          </p>
          <a
            href={ENROLL_FORM_URL}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Registration
          </a>
          <p className="section-note">{REGISTRATION_FEE_NOTE}</p>
          <p className="section-note">
            Questions first? Write to us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>

        <p className="section-note">
          Have questions first? Visit our <Link to="/families/faqs">FAQs</Link> or read about{' '}
          <Link to="/families/youth-safety">how we keep youth safe</Link>.
        </p>
      </section>
    </>
  )
}

export default Enroll
