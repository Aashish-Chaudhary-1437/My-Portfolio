import { useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import WorkSection from './components/WorkSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { profile, projects, services } from './data/portfolio.js';
import { translations } from './data/translations.js';
import './styles.css';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState(() => {
    try {
      return window.localStorage.getItem('portfolio-language') === 'ne' ? 'ne' : 'en';
    } catch {
      return 'en';
    }
  });
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.pageDescription);
    try {
      window.localStorage.setItem('portfolio-language', language);
    } catch {
      // The switch still works for this visit when storage is unavailable.
    }
  }, [language, copy.pageTitle, copy.pageDescription]);

  return (
    <div className={language === 'ne' ? 'site-shell language-nepali' : 'site-shell'}>
      <SiteHeader
        initials={profile.initials}
        availability={copy.availability}
        copy={{
          ...copy.header,
          languageButton: copy.languageButton,
          languageLabel: copy.languageLabel,
        }}
        language={language}
        onLanguageToggle={() => setLanguage((current) => current === 'en' ? 'ne' : 'en')}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />
      <main id="top">
        <Hero
          role={copy.hero.role}
          location={language === 'ne' ? copy.hero.locationValue : profile.location}
          portrait={profile.portrait}
          copy={copy.hero}
        />
        <WorkSection projects={projects} copy={copy.work} language={language} />
        <AboutSection services={copy.about.services || services} copy={copy.about} />
        <ContactSection email={profile.email} whatsapp={profile.whatsapp} copy={copy.contact} language={language} />
      </main>
      <SiteFooter initials={profile.initials} name={copy.displayName} social={profile.social} copy={copy.footer} />
    </div>
  );
}
