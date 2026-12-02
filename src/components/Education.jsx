import { GraduationCap, Calendar, MapPin, Building2 } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Education.css';

/**
 * Education timeline section displaying academic details.
 */
function Education() {
  const [timelineRef, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="My current academic program and university."
        />

        <div
          ref={timelineRef}
          className={`education-timeline reveal ${isVisible ? 'reveal--visible' : ''}`}
        >
          {EDUCATION_TIMELINE.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-item__marker" aria-hidden="true">
                <GraduationCap size={18} />
              </div>

              <div className="timeline-card">
                <div className="timeline-card__top">
                  <span className="timeline-card__status">{item.status}</span>
                  <span className="timeline-card__year">
                    <Calendar size={14} aria-hidden="true" />
                    {item.year}
                  </span>
                </div>

                <h3 className="timeline-card__degree">{item.degree}</h3>

                <div className="timeline-card__meta">
                  <span className="timeline-card__meta-item">
                    <Building2 size={16} aria-hidden="true" />
                    {item.institution}
                  </span>
                  <span className="timeline-card__meta-item">
                    <MapPin size={16} aria-hidden="true" />
                    {item.location}
                  </span>
                </div>

                {item.note && <p className="timeline-card__note">{item.note}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
