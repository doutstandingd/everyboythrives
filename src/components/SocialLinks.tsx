import Icon from './Icon'
import { SOCIAL_LINKS } from '../data/content'

function SocialLinks() {
  return (
    <div className="social-links">
      {SOCIAL_LINKS.map(({ name, icon, url }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Every Boy Thrives on ${name}`}
          className="social-link"
        >
          <Icon name={icon} className="social-icon" />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
