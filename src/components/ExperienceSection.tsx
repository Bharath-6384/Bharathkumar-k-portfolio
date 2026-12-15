import React from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { DirectionalReveal } from './MotionPrimitives';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <Briefcase size={14} aria-hidden="true" />
              <span>03 // WORK EXPERIENCE</span>
            </div>
            <h2 className="section-title">Professional Timeline</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Production API architecture, secure authentication, database design, and containerization.
            </p>
          </DirectionalReveal>
        </div>

        <div className="timeline">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <DirectionalReveal
              key={exp.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={0.1 * idx}
            >
              <article className="timeline-item">
              <span className="timeline-node" aria-hidden="true" />

              <div className="timeline-top">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <p className="timeline-company">{exp.company}</p>
                </div>

                <div className="timeline-meta">
                  <span className="timeline-duration">
                    <Calendar size={13} aria-hidden="true" />
                    {exp.duration}
                  </span>
                  <span className="timeline-location">
                    <MapPin size={13} aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="timeline-bullets">
                {exp.highlights.map((item) => (
                  <li key={item} className="timeline-bullet">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="timeline-stack">
                {exp.stack.map((tech) => (
                  <span key={tech} className="timeline-stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
              </article>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
