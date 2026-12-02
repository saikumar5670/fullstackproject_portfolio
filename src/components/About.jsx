import { Code2, Layers, Cpu, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './About.css';

const PILLAR_ICONS = {
  Code2,
  Layers,
  Cpu,
  Sparkles,
};

/**
 * About Me section detailing programming journey, full-stack interest,
 * problem-solving mindset, and commitment to continuous growth.
 */
function About() {
  const [narrativeRef, narrativeVisible] = useScrollReveal();
  const [pillarsRef, pillarsVisible] = useScrollReveal();

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Curious mind, structured builder"
          subtitle={ABOUT_CONTENT.lead}
        />

        <div className="about__layout">
          <div
            ref={narrativeRef}
            className={`about__narrative reveal ${narrativeVisible ? 'reveal--visible' : ''}`}
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div
            ref={pillarsRef}
            className={`about__pillars reveal reveal-delay-1 ${
              pillarsVisible ? 'reveal--visible' : ''
            }`}
          >
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const IconComponent = PILLAR_ICONS[pillar.icon] || Code2;
              return (
                <article key={pillar.title} className="about-card">
                  <div className="about-card__icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="about-card__title">{pillar.title}</h3>
                    <p className="about-card__desc">{pillar.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
