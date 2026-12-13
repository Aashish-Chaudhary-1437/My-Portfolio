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
  const highlightRef = useRef(null);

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

  const moveNavigationHighlight = (link, clientX, clientY) => {
    const navigation = navigationRef.current;
    const highlight = highlightRef.current;
    if (!navigation || !highlight) return;

    const navigationBounds = navigation.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    const pointerX = clientX === undefined
      ? '50%'
      : `${((clientX - linkBounds.left) / linkBounds.width) * 100}%`;
    const pointerY = clientY === undefined
      ? '50%'
      : `${((clientY - linkBounds.top) / linkBounds.height) * 100}%`;

    highlight.style.width = `${linkBounds.width}px`;
    highlight.style.height = `${linkBounds.height}px`;
    highlight.style.transform = `translate3d(${linkBounds.left - navigationBounds.left}px, ${linkBounds.top - navigationBounds.top}px, 0)`;
    highlight.style.setProperty('--nav-pointer-x', pointerX);
    highlight.style.setProperty('--nav-pointer-y', pointerY);
    highlight.dataset.visible = 'true';
  };

  const handleNavigationPointerMove = (event) => {
    if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    if (link && navigationRef.current?.contains(link)) {
      moveNavigationHighlight(link, event.clientX, event.clientY);
    }
  };

  const handleNavigationFocus = (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    if (link && navigationRef.current?.contains(link)) moveNavigationHighlight(link);
  };

  const handleNavigationBlur = (event) => {
    if (!navigationRef.current?.contains(event.relatedTarget)) {
      if (highlightRef.current) highlightRef.current.dataset.visible = 'false';
    }
  };

  const handleNavigate = () => {
    if (highlightRef.current) highlightRef.current.dataset.visible = 'false';
    onNavigate();
  };

  const handleNavigationPointerLeave = () => {
    if (!navigationRef.current?.contains(document.activeElement) && highlightRef.current) {
      highlightRef.current.dataset.visible = 'false';
    }
  };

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
        onPointerMove={handleNavigationPointerMove}
        onPointerLeave={handleNavigationPointerLeave}
        onFocusCapture={handleNavigationFocus}
        onBlurCapture={handleNavigationBlur}
      >
        <span className="nav-highlight" aria-hidden="true" ref={highlightRef} />
        <a href="#work" onClick={handleNavigate}>{copy.work} <small>04</small></a>
        <a href="#about" onClick={handleNavigate}>{copy.about}</a>
        <a href="#skill-stack-title" onClick={handleNavigate}>{copy.stack}</a>
        <a href="#contact" onClick={handleNavigate}>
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
