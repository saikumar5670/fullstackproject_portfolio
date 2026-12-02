import { Terminal, Layout, Server, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Skills.css';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Server,
  Database,
  Wrench,
};

/**
 * Categorized Skills section using clean cards and progress-free badges.
 */
function Skills() {
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies I work with"
          subtitle="A focused full-stack toolkit spanning core programming, frontend interfaces, backend APIs, databases, and developer tooling."
        />

        <div
          ref={gridRef}
          className={`skills__grid reveal ${gridVisible ? 'reveal--visible' : ''}`}
        >
          {SKILL_CATEGORIES.map((category, index) => {
            const IconComponent = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <article
                key={category.id}
                className="skill-card"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="skill-card__badges">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="skill-badge">
                      <span className="skill-badge__dot" aria-hidden="true" />
                      <span className="skill-badge__name">{skill.name}</span>
                      <span className="skill-badge__tag">{skill.tag}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
