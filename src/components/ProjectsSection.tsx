import React from 'react';
import { Check, FolderGit2, Github, Layers } from 'lucide-react';
import { PROFILE_DATA, PROJECTS_LIST } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { DirectionalReveal, TiltCard } from './MotionPrimitives';

const ProjectVisualHeader: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.variant === 'ors') {
    return (
      <div className="project-visual">
        <div className="project-visual-bar">
          <span className="project-code">{`${project.code} // ${project.shortTitle}`}</span>
          <span className="project-arch-pill">MVC + RBAC</span>
        </div>
        <div className="ors-schematic">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="schematic-node">
              <div className="schematic-node-label">{metric.label}</div>
              <div className="schematic-node-val">{metric.value}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual">
      <div className="project-visual-bar">
        <span className="project-code">{`${project.code} // ${project.shortTitle}`}</span>
      </div>
      <div className="tms-slot-preview">
        <div className="tms-slot-box">
          06:00–18:00
          <span>DAY PRICING</span>
        </div>
        <div className="tms-slot-box is-highlight">
          18:00–06:00
          <span>NIGHT PRICING</span>
        </div>
        <div className="tms-slot-box">
          BOOKING
          <span>VALIDATED</span>
        </div>
        <div className="tms-slot-box is-highlight">
          ALERTS
          <span>AUTOMATED</span>
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <FolderGit2 size={14} aria-hidden="true" />
              <span>04 // FEATURED PROJECTS</span>
            </div>
            <h2 className="section-title">Selected Full-Stack Builds</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Real-world platforms architected with TypeScript, React.js, Node.js, Express.js, PostgreSQL, and Docker.
            </p>
          </DirectionalReveal>
        </div>

        <div className="projects-bento">
          {PROJECTS_LIST.map((project, idx) => (
            <DirectionalReveal
              key={project.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={0.12 * idx}
            >
              <TiltCard maxTilt={5}>
                <article className={`project-card project-card--${project.variant}`}>
                  <ProjectVisualHeader project={project} />

                  <div className="project-body">
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-features-title">Key Implementation Details</div>
                    <ul className="project-features">
                      {project.features.map((feature) => (
                        <li key={feature} className="project-feature-item">
                          <Check size={16} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="project-footer">
                      <div className="project-tech-list">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="project-tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-links-note">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <Layers size={14} className="accent-icon" aria-hidden="true" />
                          {project.architectureNote}
                        </span>
                        <a
                          href={project.githubUrl || PROFILE_DATA.social.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-github-link"
                        >
                          <Github size={14} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
