import { ArrowRight, Mail, MapPin, Github, Linkedin, User, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Hero.css';

/**
 * Hero section introducing the developer with clear CTAs,
 * social links, and a professional profile image placeholder.
 */
function Hero({ onPlaceholderLink }) {
  const handleSocialClick = (event, item, label) => {
    if (item.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(
        `${label} is currently a placeholder. Update PERSONAL_INFO in src/data/portfolioData.js with your profile URL.`
      );
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badges">
            <span className="hero__badge">
              <GraduationCap size={15} aria-hidden="true" />
              {PERSONAL_INFO.educationStatus}
            </span>
            <span className="hero__badge hero__badge--muted">
              <MapPin size={15} aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <p className="hero__subtitle">{PERSONAL_INFO.role}</p>

          <p className="hero__description">{PERSONAL_INFO.heroDescription}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--secondary">
              <Mail size={17} aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">Connect</span>
            <div className="hero__social-links">
              <a
                href={PERSONAL_INFO.github.url}
                target={PERSONAL_INFO.github.isPlaceholder ? undefined : '_blank'}
                rel={PERSONAL_INFO.github.isPlaceholder ? undefined : 'noopener noreferrer'}
                onClick={(e) => handleSocialClick(e, PERSONAL_INFO.github, 'GitHub Profile')}
                className="hero__social-btn"
                aria-label="GitHub Profile"
                title={PERSONAL_INFO.github.label}
              >
                <Github size={19} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin.url}
                target={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : '_blank'}
                rel={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
                onClick={(e) => handleSocialClick(e, PERSONAL_INFO.linkedin, 'LinkedIn Profile')}
                className="hero__social-btn"
                aria-label="LinkedIn Profile"
                title={PERSONAL_INFO.linkedin.label}
              >
                <Linkedin size={19} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Profile Image Placeholder Card */}
        <div className="hero__visual">
          <div className="profile-frame">
            <div className="profile-frame__glow" aria-hidden="true" />
            <div className="profile-card">
              <div className="profile-card__header" aria-hidden="true">
                <span className="profile-card__dot" />
                <span className="profile-card__dot" />
                <span className="profile-card__dot" />
                <span className="profile-card__filename">developer.profile</span>
              </div>

              <div className="profile-card__avatar">
                <div className="profile-card__avatar-ring">
                  <User size={60} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <span className="profile-card__placeholder-tag">Profile Photo Placeholder</span>
                <p className="profile-card__placeholder-hint">
                  Replace with your headshot in <code>src/assets/</code>
                </p>
              </div>

              <div className="profile-card__meta">
                <div className="profile-card__meta-item">
                  <span className="profile-card__meta-label">Focus</span>
                  <span className="profile-card__meta-value">Full Stack Web</span>
                </div>
                <div className="profile-card__meta-item">
                  <span className="profile-card__meta-label">Stack</span>
                  <span className="profile-card__meta-value">MERN &amp; C++</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
