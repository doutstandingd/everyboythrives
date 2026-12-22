import PageHero from '../components/PageHero'
import aboutHero from '../assets/stock/about-hero.jpg'
import { boardMembers, MOTTO } from '../data/content'

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Every Boy Thrives"
        subtitle="Who we are, why we exist, and the people guiding the work."
        image={aboutHero}
        imageAlt="A Every Boy Thrives mentor talking with a student"
      />

      <section className="section section-narrow">
        <h2>Who We Are</h2>
        <p>
          Every Boy Thrives is a leadership and mentorship non-profit 
          seeking to empower young boys in grades 9 through 12. 
          The program focuses on providing these students with the tools, 
          guidance, and support necessary to excel in their personal and 
          academic lives.
        </p>

        <h2>What We Do</h2>
        <p>
          Our programs are designed to help youth build confidence, strengthen character,
          develop leadership skills, and prepare for a successful future. Through
          mentorship, educational enrichment, personal development workshops, and service
          opportunities, we equip young boys with the tools they need to thrive
          academically, socially, and professionally.
        </p>

        <h2>Our Commitment</h2>
        <p>
          We are committed to creating a positive and supportive environment where youth can
          discover their strengths, pursue their goals, and become leaders in their
          communities. We work alongside parents, volunteers, educators, and community
          partners to inspire the next generation to leave a lasting legacy of excellence,
          integrity, and service.
        </p>
      </section>

      <section className="section section-narrow" id="mission">
        <div className="mv-block">
          <h2>Our Mission</h2>
          <p>
            To empower boys to rise, grow, and thrive as leaders.
          </p>
        </div>

        <div className="mv-block">
          <h2>Our Vision</h2>
          <p>
            To develop confident, passionate, and purpose-driven young men.
          </p>
        </div>
      </section>

      <section className="section section-narrow alt-bg">
        <span className="eyebrow">Why We Exist</span>
        <h2>Our Why</h2>
        <p>
          The absence of mentorship and emotional support for young boys 
          can significantly impact their personal and professional growth. 
          Without positive role models, boys may find it challenging to 
          develop essential social skills and emotional intelligence. 
          Addressing this issue requires communities and families to 
          create programs fostering emotional development and mentorship.
        </p>
        <p>
          Potential is everywhere, but opportunity is not. Every Boy Thrives closes the gap
          &mdash; one student, one mentor, one relationship at a time.
        </p>
        <p className="motto-line">Our Motto: {MOTTO}</p>
      </section>

      {boardMembers.length > 0 && (
      <section className="section board-section">
        <h2>Board Members</h2>
        <p className="section-subtitle">The people who guide and steward Every Boy Thrives.</p>
        <div className="board-grid">
          {boardMembers.map((member) => (
            <div className="board-card" key={member.name}>
              <img src={member.photo} alt={member.name} className="board-photo" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
      )}
    </>
  )
}

export default About
