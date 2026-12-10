import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function SiteHeader({
  initials,
  availability,
  copy,
  language,
  onLanguageToggle,
  menuOpen,
  onMenuToggle,
  onNavigate,
}) {
  const navigationRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const navigation = navigationRef.current;
    const links = Array.from(navigation?.querySelectorAll('a') || []);
    if (!navigation || !links.length) return undefined;

    if (!menuOpen && window.matchMedia('(min-width: 601px)').matches) {
      const headerItems = [
        navigation.parentElement?.querySelector('.wordmark'),
        navigation.parentElement?.querySelector('.header-right'),
      ].filter(Boolean);
      const timeline = gsap.timeline();
      timeline.fromTo(headerItems, { autoAlpha: 0, y: -12 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'opacity,visibility,transform',
      });
      timeline.fromTo(links, { autoAlpha: 0, y: -9 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.075,
        ease: 'power2.out',
        clearProps: 'opacity,visibility,transform',
      }, 0.12);
      return () => timeline.kill();
    }

    if (!menuOpen) return undefined;

    gsap.fromTo(navigation, { autoAlpha: 0, y: -12 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.32,
      ease: 'power2.out',
      clearProps: 'opacity,visibility,transform',
    });
    gsap.fromTo(links, { autoAlpha: 0, y: -9 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.32,
      stagger: 0.075,
      delay: 0.06,
      ease: 'power2.out',
      clearProps: 'opacity,visibility,transform',
    });

    return () => gsap.killTweensOf([navigation, ...links]);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={copy.backToTop}>
        {initials}<span>.</span>
      </a>
      <nav
        id="primary-navigation"
        className={menuOpen ? 'nav nav-open' : 'nav'}
        aria-label={copy.mainNavigation}
        ref={navigationRef}
      >
        <a href="#work" onClick={onNavigate}>{copy.work} <small>04</small></a>
        <a href="#about" onClick={onNavigate}>{copy.about}</a>
        <a href="#contact" onClick={onNavigate}>
          {copy.contact} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
      <div className="header-right">
        <span className="availability">
          <i aria-hidden="true" />
          {availability}
        </span>
        <button
          className="language-toggle"
          type="button"
          onClick={onLanguageToggle}
          aria-label={copy.languageLabel}
          lang={language === 'en' ? 'ne' : 'en'}
        >
          {copy.languageButton}
        </button>
        <button
          className="menu-toggle"
          type="button"
          onClick={onMenuToggle}
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
