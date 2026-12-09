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
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={copy.backToTop}>
        {initials}<span>.</span>
      </a>
      <nav
        id="primary-navigation"
        className={menuOpen ? 'nav nav-open' : 'nav'}
        aria-label={copy.mainNavigation}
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
