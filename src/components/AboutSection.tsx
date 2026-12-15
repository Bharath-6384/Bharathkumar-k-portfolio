import React from 'react';
import { UserCheck } from 'lucide-react';
import { ABOUT_BLOCKS, PROFILE_DATA } from '../data/portfolioData';
import { DirectionalReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <DirectionalReveal direction="left">
            <div className="section-kicker">
              <UserCheck size={14} aria-hidden="true" />
              <span>01 // ABOUT ME</span>
            </div>
            <h2 className="section-title">Engineering Full-Stack Systems</h2>
          </DirectionalReveal>
          <DirectionalReveal direction="right" delay={0.1}>
            <p className="section-subtitle">
              Combining clean REST API design, structured relational databases, and responsive React.js interfaces.
            </p>
          </DirectionalReveal>
        </div>

        <div className="about-layout">
          <DirectionalReveal direction="left" delay={0.12} className="about-feature-panel">
            <div>
              <p className="about-lead-quote">
                Building <span>scalable, efficient</span> and user-friendly web applications from SQL schema to interactive UI.
              </p>
            </div>

            <div className="about-stats-row">
              <div className="about-stat-box">
                <div className="about-stat-val">{PROFILE_DATA.experienceYears}</div>
                <div className="about-stat-lbl">Hands-on Full Stack Experience</div>
              </div>
              <div className="about-stat-box">
                <div className="about-stat-val">60+</div>
                <div className="about-stat-lbl">Production RESTful APIs Built</div>
              </div>
            </div>
          </DirectionalReveal>

          <StaggerGrid className="about-blocks-grid" staggerDelay={0.1} delayChildren={0.15}>
            {ABOUT_BLOCKS.map((block) => (
              <StaggerItem key={block.label} direction="right">
                <article className="about-card">
                  <div className="about-card-label">{block.label}</div>
                  <h3 className="about-card-title">{block.title}</h3>
                  <p className="about-card-desc">{block.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
