import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, ShieldCheck, Terminal, Unlock } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ThemeMode, ThemeToggle } from './ThemeToggle';
import '../styles/lockscreen.css';

interface LockScreenProps {
  isUnlocking: boolean;
  onUnlock: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({
  isUnlocking,
  onUnlock,
  theme,
  onToggleTheme,
}) => {
  return (
    <main
      className={`lock-screen ${isUnlocking ? 'is-unlocking' : ''}`}
      aria-label="Digital Access Terminal"
    >
      <div className="lock-backdrop" aria-hidden="true">
        <div className="lock-grid-layer" />
        <div className="lock-orb lock-orb--blue" />
        <div className="lock-orb lock-orb--secondary" />
        <div className="lock-orb lock-orb--accent" />
        <div className="lock-scanline" />
      </div>

      <header className="container lock-topbar">
        <div className="terminal-pill">
          <span>BHARATHKUMAR PORTFOLIO</span>
        </div>
        <div className="lock-topbar-actions">
          <div className="terminal-pill">
            <Terminal size={13} aria-hidden="true" />
            <span>{PROFILE_DATA.location.toUpperCase()}</span>
          </div>
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
        </div>
      </header>

      <section className="container lock-center">
        <div className="lock-console">
          <div>
            <div className="lock-terminal-tag">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>
                {isUnlocking
                  ? 'ACCESS GRANTED // INITIALIZING WORKSPACE'
                  : 'DIGITAL ACCESS TERMINAL // READY'}
              </span>
            </div>

            <h1 className="lock-name">{PROFILE_DATA.name}</h1>

            <div className="lock-role-row">
              <p className="lock-role">{PROFILE_DATA.role}</p>
              <span className="lock-motto">{PROFILE_DATA.motto}</span>
            </div>

            <p className="lock-intro">{PROFILE_DATA.lockIntro}</p>

            <div className="lock-skills" aria-label="Core Technologies">
              {PROFILE_DATA.lockKeySkills.map((skill, idx) => (
                <span
                  key={skill}
                  className="lock-skill-tag"
                  style={{ animationDelay: `${0.12 + idx * 0.08}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lock-vault-panel">
            <motion.div
              className="lock-core-wrapper"
              aria-hidden="true"
              animate={
                isUnlocking
                  ? {
                    scale: [1, 1.14, 0.96, 1.08],
                    rotate: [0, -6, 6, 0],
                  }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="lock-ring-outer"
                animate={isUnlocking ? { scale: 1.25, opacity: 0.9 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.div
                className="lock-ring-inner"
                animate={isUnlocking ? { scale: 1.15, borderColor: '#B7FF3C' } : { scale: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="lock-icon-core"
                animate={
                  isUnlocking
                    ? {
                      boxShadow: '0 0 36px rgba(183, 255, 60, 0.55)',
                      borderColor: '#B7FF3C',
                    }
                    : {}
                }
                transition={{ duration: 0.45 }}
              >
                {isUnlocking ? (
                  <Unlock size={36} strokeWidth={2.2} />
                ) : (
                  <Lock size={36} strokeWidth={2.2} />
                )}
              </motion.div>
            </motion.div>

            <p className="lock-terminal-readout">
              {isUnlocking ? (
                <>
                  STATUS: <strong>UNLOCKING PORTFOLIO...</strong>
                </>
              ) : (
                <>
                  GATEWAY: <strong>LOCKED // NO AUTH REQUIRED</strong>
                </>
              )}
            </p>

            <button
              type="button"
              className="unlock-btn"
              onClick={onUnlock}
              disabled={isUnlocking}
              aria-label="Unlock my portfolio"
            >
              <span>{isUnlocking ? 'ACCESSING SYSTEM...' : 'UNLOCK MY PORTFOLIO'}</span>
              <ArrowRight size={18} className="unlock-btn-arrow" aria-hidden="true" />
            </button>

            <p className="lock-secondary-text">
              Explore my journey, projects &amp; technical expertise.
            </p>

            <div
              className={`unlock-progress-track ${isUnlocking ? 'is-active' : ''}`}
              aria-hidden="true"
            >
              {isUnlocking && <div className="unlock-progress-fill" />}
            </div>
          </div>
        </div>
      </section>

      <footer className="container lock-bottombar">
        <span>STACK // REACT.JS • TYPESCRIPT • NODE.JS • POSTGRESQL</span>
        <span>EXPERIENCE // {PROFILE_DATA.experienceYears.toUpperCase()}</span>
      </footer>
    </main>
  );
};
