import { Github, Linkedin, Terminal } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

/**
 * Footer with brand name, quick navigation links, social links, and copyright.
 */
function Footer({ onPlaceholderLink }) {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (event, linkObj, label) => {
    if (linkObj.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(
        `${label} is currently a placeholder. Update PERSONAL_INFO in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-badge" aria-hidden="true">
              <Terminal size={16} />
            </span>
            <span>{PERSONAL_INFO.name}</span>
          </a>
          <p className="footer__tagline">
            {PERSONAL_INFO.role} &middot; {PERSONAL_INFO.location}
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer Navigation">
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__socials">
          <a
            href={PERSONAL_INFO.github.url}
            target={PERSONAL_INFO.github.isPlaceholder ? undefined : '_blank'}
            rel={PERSONAL_INFO.github.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) => handleSocialClick(e, PERSONAL_INFO.github, 'GitHub Profile')}
            className="footer__social-btn"
            aria-label="GitHub"
            title={PERSONAL_INFO.github.label}
          >
            <Github size={18} aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin.url}
            target={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : '_blank'}
            rel={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) => handleSocialClick(e, PERSONAL_INFO.linkedin, 'LinkedIn Profile')}
            className="footer__social-btn"
            aria-label="LinkedIn"
            title={PERSONAL_INFO.linkedin.label}
          >
            <Linkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
