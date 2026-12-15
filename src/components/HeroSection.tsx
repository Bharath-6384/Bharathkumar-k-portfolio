import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCw,
  Terminal,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { LetterReveal } from './MotionPrimitives';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitParallaxY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 36]);

  const handleToggleFlip = () => setIsFlipped((prev) => !prev);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggleFlip();
    }
  };

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <motion.div
            className="hero-status-line"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_CINEMATIC }}
          >
            <span>BHARATHKUMAR K // {PROFILE_DATA.experienceYears.toUpperCase()} EXPERIENCE</span>
          </motion.div>

          <h1 className="hero-name">
            <LetterReveal text={PROFILE_DATA.name} baseDelay={0.18} stagger={0.045} />
          </h1>

          <motion.p
            className="hero-role-accent"
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.88, ease: EASE_CINEMATIC }}
          >
            {PROFILE_DATA.role}
          </motion.p>

          <motion.div
            className="hero-skill-pills"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.07, delayChildren: 1.05 },
              },
            }}
            aria-label="Core Technical Skills"
          >
            {PROFILE_DATA.lockKeySkills.map((skill) => (
              <motion.span
                key={skill}
                className="hero-skill-pill"
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.92 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.4, ease: EASE_CINEMATIC },
                  },
                }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.35, ease: EASE_CINEMATIC }}
          >
            {PROFILE_DATA.summary}
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.5, ease: EASE_CINEMATIC }}
          >
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a
              href={`${process.env.PUBLIC_URL}/Bharathkumar-K-Resume.pdf`}
              download="Bharathkumar-K-Resume.pdf"
              className="btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn-ghost">
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            className="hero-social-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.65, ease: EASE_CINEMATIC }}
          >
            <a
              href={PROFILE_DATA.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_DATA.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait-stage"
          style={{ y: portraitParallaxY }}
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: EASE_CINEMATIC }}
        >
          <div className="portrait-glow-blue" aria-hidden="true" />
          <div className="portrait-glow-lime" aria-hidden="true" />
          <div className="portrait-geo portrait-geo--ring" aria-hidden="true" />
          <div className="portrait-geo portrait-geo--cross" aria-hidden="true" />

          <motion.div
            animate={prefersReduced ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flip-card-perspective"
          >
            <div
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Ghibli portrait shown. Click or press Enter to flip back to professional identity.'
                  : 'Professional identity card. Click or press Enter to reveal Ghibli portrait.'
              }
              className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}
              onClick={handleToggleFlip}
              onKeyDown={handleKeyDown}
            >
              {/* FRONT SIDE: PROFESSIONAL IDENTITY */}
              <div className="flip-card-face flip-card-face--front">
                <div className="portrait-frame-header">
                  <span className="identity-badge">ID // FULL_STACK_DEV</span>
                  <Terminal size={15} className="accent-icon" aria-hidden="true" />
                </div>

                <div className="flip-front-body">
                  <div className="flip-front-monogram" aria-hidden="true">
                    B<span>K</span>
                  </div>

                  <h2 className="flip-front-name">{PROFILE_DATA.name}</h2>
                  <p className="flip-front-role">{PROFILE_DATA.role}</p>

                  <div className="flip-front-tech">
                    Node.js | Express.js | React.js | TypeScript | PostgreSQL
                  </div>

                  <div className="flip-front-meta">
                    <MapPin size={13} className="accent-icon" aria-hidden="true" />
                    <span>{PROFILE_DATA.location}</span>
                  </div>

                  <p className="flip-front-tagline">
                    &ldquo;Code. Build. Push. Repeat.&rdquo;
                  </p>
                </div>

                <div className="flip-indicator">
                  <RotateCw size={14} className="flip-indicator-icon" aria-hidden="true" />
                  <span>CLICK TO REVEAL</span>
                </div>
              </div>

              {/* BACK SIDE: ORIGINAL DEVELOPER PORTRAIT */}
              <div className="flip-card-face flip-card-face--back">
                <div className="portrait-frame-header">
                  <span className="identity-badge">BK // DEVELOPER</span>
                  <RotateCw size={14} className="accent-icon" aria-hidden="true" />
                </div>

                <div className="portrait-image-wrap">
                  <img
                    src={`${process.env.PUBLIC_URL}/assets/bharathkumar-portrait.png`}
                    alt="Bharathkumar K - Full Stack Developer"
                    className="hero-portrait-img"
                  />
                </div>

                <div className="flip-indicator">
                  <RotateCw size={14} className="flip-indicator-icon" aria-hidden="true" />
                  <span>CLICK TO FLIP BACK</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
