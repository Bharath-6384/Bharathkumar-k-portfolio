import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { DirectionalReveal } from './MotionPrimitives';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <GraduationCap size={14} aria-hidden="true" />
              <span>05 // EDUCATION</span>
            </div>
            <h2 className="section-title">Academic Foundation</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Formal computer applications training backing practical software engineering.
            </p>
          </DirectionalReveal>
        </div>

        <div className="education-grid">
          {EDUCATION_LIST.map((edu, idx) => (
            <DirectionalReveal
              key={edu.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={0.1 * idx}
            >
              <article className="education-card" style={{ height: '100%' }}>
                <div>
                  <div className="education-icon-box">
                    <GraduationCap size={22} aria-hidden="true" />
                  </div>
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-institution">{edu.institution}</p>
                </div>
                <div className="education-score-badge">Score: {edu.score}</div>
              </article>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
