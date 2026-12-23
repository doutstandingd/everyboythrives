import { Link } from 'react-router-dom'
import { MOTTO } from '../data/content'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <span className="footer-title">Every Boy Thrives</span>
          <p className="footer-motto">{MOTTO}</p>
        </div>

        <div className="footer-columns">
          <nav className="footer-nav">
            <span className="footer-heading">Organization</span>
            <Link to="/about">About</Link>
            <Link to="/programs">The Thrive Experience</Link>
            <Link to="/donate">Donate</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav className="footer-nav">
            <span className="footer-heading">For Families</span>
            <Link to="/families/enroll">Register a Legend (Mentee)</Link>
            <Link to="/families/parent-information">Parent Information</Link>
            <Link to="/families/faqs">FAQs</Link>
            <Link to="/families/youth-safety">Youth Safety</Link>
          </nav>
          <nav className="footer-nav">
            <span className="footer-heading">Get Involved</span>
            <Link to="/get-involved/mentor">Become a Trailblazer (Mentor)</Link>
            <Link to="/get-involved/volunteer">Volunteer</Link>
            <Link to="/get-involved/partner">Partner With Us</Link>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {year} Every Boy Thrives, Inc. A nonprofit youth development organization.
      </div>
    </footer>
  )
}

export default Footer
