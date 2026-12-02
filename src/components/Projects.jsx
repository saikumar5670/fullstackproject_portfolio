import { useState } from 'react';
import {
  ExternalLink,
  Github,
  ShoppingBasket,
  CheckCircle2,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Projects.css';

/**
 * Projects section featuring interactive project cards with feature explorer
 * and placeholder-aware Live Demo & GitHub links.
 */
function Projects({ onPlaceholderLink }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [selectedFeatureIdx, setSelectedFeatureIdx] = useState(0);

  const handleProjectLink = (event, linkObj, label, projectTitle) => {
    if (linkObj.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(
        `${label} link for "${projectTitle}" is currently a placeholder. Update PROJECTS in src/data/portfolioData.js once deployed.`
      );
    }
  };

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Featured Work"
          subtitle="Hands-on full-stack development focused on real-world user workflows, clean APIs, and responsive interfaces."
        />

        <div
          ref={sectionRef}
          className={`projects__list reveal ${isVisible ? 'reveal--visible' : ''}`}
        >
          {PROJECTS.map((project) => {
            const activeFeature = project.features[selectedFeatureIdx] || project.features[0];

            return (
              <article key={project.id} className="project-card">
                <div className="project-card__main">
                  <div className="project-card__top">
                    <span className="project-card__badge">
                      <ShoppingBasket size={15} aria-hidden="true" />
                      {project.status}
                    </span>
                    <span className="project-card__category">{project.category}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__description">{project.description}</p>

                  <div className="project-card__tech-block">
                    <span className="project-card__label">
                      <Layers size={14} aria-hidden="true" />
                      Tech Stack
                    </span>
                    <ul className="project-card__tech-list">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="project-card__tech-pill">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-card__actions">
                    <a
                      href={project.links.liveDemo.url}
                      target={project.links.liveDemo.isPlaceholder ? undefined : '_blank'}
                      rel={
                        project.links.liveDemo.isPlaceholder
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      onClick={(e) =>
                        handleProjectLink(
                          e,
                          project.links.liveDemo,
                          'Live Demo',
                          project.title
                        )
                      }
                      className="btn btn--primary btn--sm"
                    >
                      Live Demo
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>

                    <a
                      href={project.links.github.url}
                      target={project.links.github.isPlaceholder ? undefined : '_blank'}
                      rel={
                        project.links.github.isPlaceholder ? undefined : 'noopener noreferrer'
                      }
                      onClick={(e) =>
                        handleProjectLink(e, project.links.github, 'GitHub', project.title)
                      }
                      className="btn btn--secondary btn--sm"
                    >
                      <Github size={16} aria-hidden="true" />
                      GitHub Repo
                    </a>
                  </div>
                </div>

                {/* Interactive Feature Inspector Panel */}
                <div className="project-card__features-panel">
                  <div className="project-card__panel-header">
                    <span className="project-card__panel-title">Key Features</span>
                    <span className="project-card__panel-hint">Select a feature</span>
                  </div>

                  <ul className="project-card__feature-list" role="tablist" aria-label="Project features">
                    {project.features.map((feature, idx) => {
                      const isSelected = idx === selectedFeatureIdx;
                      return (
                        <li key={feature.title}>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            className={`feature-item ${isSelected ? 'feature-item--active' : ''}`}
                            onClick={() => setSelectedFeatureIdx(idx)}
                          >
                            <CheckCircle2
                              size={16}
                              className="feature-item__icon"
                              aria-hidden="true"
                            />
                            <span className="feature-item__title">{feature.title}</span>
                            <ChevronRight
                              size={15}
                              className="feature-item__arrow"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {activeFeature && (
                    <div className="project-card__feature-detail" role="tabpanel">
                      <span className="project-card__detail-label">{activeFeature.title}</span>
                      <p className="project-card__detail-text">{activeFeature.detail}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
