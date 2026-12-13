import { Asterisk, ArrowDownRight } from 'lucide-react';

export default function Hero({ role, location, portrait, copy }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {portrait ? (
        <img
          className="hero-portrait"
          src={portrait}
          alt={copy.imageAlt}
          fetchPriority="high"
        />
      ) : (
        <div className="hero-portrait-slot" aria-hidden="true">
          <span>YOUR PORTRAIT</span>
        </div>
      )}
      <div className="hero-topline">
        <span>{role.toUpperCase()}</span>
        <span>{copy.location.replace('{location}', location).toUpperCase()} ↗</span>
      </div>
      <div className="hero-grid">
        <div className="hero-title-wrap">
          <h1 id="hero-title" className="heading-hover">
            <span className="heading-hover-text">
              {copy.headingTop}<br />{copy.headingBottom}
              <span className="title-dot heading-hover-text">{copy.headingMark}</span>
            </span>
          </h1>
          <div className="hero-spark" aria-hidden="true"><Asterisk /></div>
        </div>
      </div>
      <div className="hero-bottom">
        <p className="hero-intro">{copy.intro}</p>
        <a className="text-link" href="#work">
          {copy.cta} <ArrowDownRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="hero-graphic" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
}
