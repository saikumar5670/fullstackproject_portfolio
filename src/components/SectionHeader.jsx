import { useScrollReveal } from '../hooks/useScrollReveal';
import './SectionHeader.css';

/**
 * Reusable section header with eyebrow label, main heading, and optional description.
 */
function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <header
      ref={ref}
      className={`section-header section-header--${align} reveal ${
        isVisible ? 'reveal--visible' : ''
      }`}
    >
      {eyebrow && <span className="section-header__eyebrow">{eyebrow}</span>}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}

export default SectionHeader;
