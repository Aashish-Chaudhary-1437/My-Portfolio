import { useEffect, useState } from 'react';
import gsap from 'gsap';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import WorkSection from './components/WorkSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AimCursor from './components/AimCursor.jsx';
import { profile, projects } from './data/portfolio.js';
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const headings = gsap.utils.toArray(
      '.hero h1, .section-heading h2, .contact-main h2',
    );
    if (!headings.length) return undefined;

    const reveal = (heading) => {
      gsap.fromTo(
        heading,
        {
          autoAlpha: 0,
          y: 52,
          scale: 0.965,
          filter: 'blur(9px)',
          transformOrigin: 'left center',
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform,filter',
        },
      );
    };

    if (!('IntersectionObserver' in window)) {
      headings.forEach(reveal);
      return () => gsap.killTweensOf(headings);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        reveal(target);
        observer.unobserve(target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    headings.forEach((heading) => observer.observe(heading));
    return () => {
      observer.disconnect();
      gsap.killTweensOf(headings);
    };
  }, []);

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
      <AimCursor />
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
        <AboutSection services={copy.about.services} copy={copy.about} language={language} />
        <ContactSection email={profile.email} whatsapp={profile.whatsapp} copy={copy.contact} language={language} />
      </main>
      <SiteFooter initials={profile.initials} name={copy.displayName} social={profile.social} copy={copy.footer} />
    </div>
  );
}
