import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import welcome from '../assets/stock/welcome.png'
import {
  MOTTO,
  pillars,
  experienceSteps,
  activities,
  safetyItems,
  impactStats,
  waysToHelp,
} from '../data/content'

function Home() {
  return (
    <>
      <section className="hero hero-video">
        <div className="hero-video">
          <iframe
            src="https://www.youtube.com/embed/IlRtGLlI2Wk?autoplay=1&mute=1&playsinline=1&rel=0"
            title="Every Boy Thrives"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        <div className="hero-content">
          <span className="eyebrow">Every Boy Thrives</span>
          <h1>{MOTTO}</h1>
          <p>
            Empower, educate, and equip young boys in grades 9&ndash;12 to thrive 
            academically, emotionally, and socially through mentorship and leadership development.
          </p>
          <div className="hero-actions">
            <Link to="/families/enroll" className="btn btn-primary">Register a Legend (Mentee)</Link>
            <Link to="/get-involved/mentor" className="btn btn-outline-light">Become a Trailblazer (Mentor)</Link>
          </div>
          <Link to="/about" className="link-arrow link-arrow-light">Learn More About Us &rarr;</Link>
        </div>
      </section>

      <section className="pillars">
        {pillars.map((pillar) => (
          <div className="pillar" key={pillar.title}>
            <Icon name={pillar.icon} className="pillar-icon" />
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </div>
        ))}
      </section>

      <section className="section section-split">
        <div className="split-content">
          <span className="eyebrow">Why Every Boy Thrives?</span>
          <h2>Every Young Boy Deserves Someone in Their Corner.</h2>
          <p>
            Every Boy Thrives connects young boys with positive role models, meaningful
            experiences, and practical tools helping them navigate school, relationships,
            career decisions, and life.
          </p>
          <p>Our goal is not simply to tell the boys what success looks like.</p>
          <p className="brand-line">We help them discover what success can look like for them.</p>
        </div>
        <div className="split-image">
          <img src={welcome} alt="Every Boy Thrives students walking into a program event" />
        </div>
      </section>

      <section className="section alt-bg">
        <div className="section-header">
          <span className="eyebrow">How the Program Works</span>
          <h2>The Thrive Experience</h2>
        </div>
        <ol className="steps">
          {experienceSteps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="pathways">
          <div className="pathway pathway-families">
            <span className="eyebrow">For Young Boys &amp; Families</span>
            <h2>Your Future Deserves a Strong Team.</h2>
            <p>
              Every Boy Thrives gives boys access to mentors, leadership experiences,
              life-skills development, career exposure, and a community committed to helping
              them grow.
            </p>
            <Link to="/families/enroll" className="btn btn-primary">Register a Legend (Mentee)</Link>
          </div>
          <div className="pathway pathway-mentors">
            <span className="eyebrow">For Mentors</span>
            <h2>Someone's Future Could Be Different Because You Showed Up.</h2>
            <p>
              You don't have to have all the answers to be a great mentor. You need
              consistency, encouragement, patience, and a willingness to invest in a young
              boy.
            </p>
            <Link to="/get-involved/mentor" className="btn btn-primary">Become a Trailblazer (Mentor)</Link>
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="section-header">
          <span className="eyebrow">Activities &amp; Experiences</span>
          <h2>More Than Mentoring.</h2>
        </div>
        <ul className="activity-grid activity-grid-six">
          {activities.map((activity) => (
            <li className="activity" key={activity}>{activity}</li>
          ))}
        </ul>
        <div className="student-gains">
          <h2>What Boys Gain</h2>
          <ul className="activity-grid activity-grid-six">
            <li className="activity">Connect with Positive Role Models</li>
            <li className="activity">Create Meaningful Friendships</li>
            <li className="activity">Self-Confidence &amp; Resilience</li>
            <li className="activity">Personal Accountability</li>
            <li className="activity">Serve Their Community</li>
            <li className="activity">Gain Life Skills for Success</li>
          </ul>
        </div>
      </section>

      <section className="section section-narrow safety">
        <span className="eyebrow">Safety &amp; Parent Trust</span>
        <h2>Their Potential Matters. Their Safety Does Too.</h2>
        <p>
          Every Boy Thrives is committed to providing a safe, supportive environment for every
          young boy we serve.
        </p>
        <p>
          Our mentor onboarding process includes screening, training, program expectations,
          communication guidelines, and youth-safety standards before mentors are approved to
          serve.
        </p>
        <ul className="safety-grid">
          {safetyItems.map((item) => (
            <li className="safety-item" key={item.title}>
              <Icon name={item.icon} className="safety-icon" />
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
        <Link to="/families/youth-safety" className="btn btn-secondary">Learn About Our Program</Link>
      </section>

      <section className="section impact">
        <div className="section-header">
          <span className="eyebrow">2026 Inaugural Program Year</span>
          <h2>Our Legacy Is Just Beginning.</h2>
        </div>
        <div className="impact-grid">
          {impactStats.map((stat) => (
            <div className="impact-stat" key={stat.label}>
              <span className="impact-value">{stat.value ?? '—'}</span>
              <span className="impact-label">{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="section-note impact-note">
          We're tracking our impact from day one and will continue updating these numbers as
          the program grows.
        </p>
      </section>

      <section className="section section-narrow ways">
        <h2>There Are Many Ways to Help Build Legacy.</h2>
        <p>
          Businesses, churches, schools, fraternities and sororities, and community
          organizations all have a place in this work.
        </p>
        <ul className="ways-list">
          {waysToHelp.map((way) => (
            <li key={way.title}>
              <Link to={way.to}>{way.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section cta-band cta-final">
        <h2>Every Legacy Starts Somewhere.</h2>
        <p>
          For a young boy, it may start with one mentor, one opportunity, or one person
          believing in them.
        </p>
        <div className="hero-actions">
          <Link to="/families/enroll" className="btn btn-primary">Register a Legend (Mentee)</Link>
          <Link to="/get-involved/mentor" className="btn btn-outline-light">Become a Trailblazer (Mentor)</Link>
        </div>
        <p className="cta-motto">{MOTTO}</p>
      </section>
    </>
  )
}

export default Home
