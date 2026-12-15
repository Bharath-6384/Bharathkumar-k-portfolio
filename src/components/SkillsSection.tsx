import React from 'react';
import {
  Boxes,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { DirectionalReveal } from './MotionPrimitives';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code2 size={20} aria-hidden="true" />,
  backend: <Server size={20} aria-hidden="true" />,
  database: <Database size={20} aria-hidden="true" />,
  tools: <Wrench size={20} aria-hidden="true" />,
  development: <Layers size={20} aria-hidden="true" />,
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <Cpu size={14} aria-hidden="true" />
              <span>02 // TECHNICAL SKILLS</span>
            </div>
            <h2 className="section-title">Core Stack &amp; Capabilities</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Technologies and engineering practices used across production full-stack builds.
            </p>
          </DirectionalReveal>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const direction = idx % 2 === 0 ? 'left' : 'right';
            return (
              <DirectionalReveal
                key={category.id}
                direction={direction}
                delay={0.08 * idx}
                className={category.id === 'development' ? 'skill-card--wide' : ''}
              >
                <article className="skill-card" style={{ height: '100%' }}>
                  <div className="skill-card-head">
                    <div className="skill-icon-wrap">
                      {CATEGORY_ICONS[category.id] || <Boxes size={20} aria-hidden="true" />}
                    </div>
                    <div>
                      <h3 className="skill-card-title">{category.title}</h3>
                      <p className="skill-card-sub">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="skill-pills">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </DirectionalReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
