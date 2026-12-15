import React, { useEffect, useState } from 'react';
import { LockScreen } from './components/LockScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThemeMode } from './components/ThemeToggle';
import './styles/portfolio.css';

type AccessState = 'locked' | 'unlocking' | 'unlocked';

const THEME_STORAGE_KEY = 'bk-portfolio-theme-v2';

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'light';
}

export function App() {
  const [accessState, setAccessState] = useState<AccessState>('locked');
  const [showTransitionVeil, setShowTransitionVeil] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUnlock = () => {
    if (accessState !== 'locked') {
      return;
    }
    setAccessState('unlocking');
    setShowTransitionVeil(true);
  };

  const handleLockPortfolio = () => {
    setShowTransitionVeil(false);
    setAccessState('locked');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    if (accessState !== 'unlocking') {
      return undefined;
    }
    const revealTimer = window.setTimeout(() => {
      setAccessState('unlocked');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 900);

    const veilTimer = window.setTimeout(() => {
      setShowTransitionVeil(false);
    }, 1250);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(veilTimer);
    };
  }, [accessState]);

  if (accessState !== 'unlocked') {
    return (
      <>
        {showTransitionVeil && <div className="unlock-flash-veil" aria-hidden="true" />}
        <LockScreen
          isUnlocking={accessState === 'unlocking'}
          onUnlock={handleUnlock}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
      </>
    );
  }

  return (
    <div className="portfolio-shell architectural-grid">
      <div className="portfolio-ambient-glow" aria-hidden="true" />
      <Navbar
        onLockPortfolio={handleLockPortfolio}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer onLockPortfolio={handleLockPortfolio} />
    </div>
  );
}

export default App;
