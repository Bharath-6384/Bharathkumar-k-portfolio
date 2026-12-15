import React from 'react';
import { Github, Linkedin, Lock } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface FooterProps {
  onLockPortfolio: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onLockPortfolio }) => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-motto">{PROFILE_DATA.motto}</div>
          <p className="footer-copy">
            {PROFILE_DATA.name} &mdash; {PROFILE_DATA.role}
          </p>
        </div>

        <div className="footer-links">
          <a
            href={PROFILE_DATA.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-chip"
            aria-label="GitHub Profile"
          >
            <Github size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE_DATA.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-chip"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={15} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <button type="button" className="relock-btn" onClick={onLockPortfolio}>
            <Lock size={14} aria-hidden="true" />
            <span>Re-Lock</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
