import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Lock, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onLockPortfolio: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onLockPortfolio,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(NAV_ITEMS[0]?.id ?? 'about');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div className="container navbar-inner">
        <a href="#top" className="nav-brand" aria-label="Bharathkumar K Home">
          <div className="nav-brand-mark">{PROFILE_DATA.initials}</div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">{PROFILE_DATA.name}</span>
            <span className="nav-brand-motto">{PROFILE_DATA.motto}</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />

          <button
            type="button"
            className="relock-btn"
            onClick={onLockPortfolio}
            title="Return to Locked Terminal"
          >
            <Lock size={14} aria-hidden="true" />
            <span>LOCK TERMINAL</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={handleLinkClick}
          >
            {item.label}
          </a>
        ))}
        <div className="mobile-drawer-actions">
          <button
            type="button"
            className="relock-btn"
            onClick={() => {
              setMobileOpen(false);
              onLockPortfolio();
            }}
          >
            <Lock size={14} aria-hidden="true" />
            <span>LOCK TERMINAL</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
