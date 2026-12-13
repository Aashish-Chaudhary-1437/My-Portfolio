import { useEffect, useRef } from 'react';
import { Asterisk, ArrowDownRight } from 'lucide-react';

export default function Hero({ role, location, portrait, copy }) {
  const portraitRef = useRef(null);
  const stretchTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(stretchTimerRef.current), []);

  const releasePortrait = (clientX, clientY) => {
    const image = portraitRef.current;
    if (!image || image.dataset.active !== 'true') return;

    const bounds = image.getBoundingClientRect();
    const exitX = Math.max(-1, Math.min(1, (clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2)));
    const exitY = Math.max(-1, Math.min(1, (clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2)));
    image.style.setProperty('--portrait-exit-x', `${exitX * 5}px`);
    image.style.setProperty('--portrait-exit-y', `${exitY * 4}px`);
    image.dataset.active = 'false';
    image.dataset.stretch = 'true';

    window.clearTimeout(stretchTimerRef.current);
    stretchTimerRef.current = window.setTimeout(() => {
      if (portraitRef.current) portraitRef.current.dataset.stretch = 'false';
    }, 170);
  };

  const handleHeroPointerMove = (event) => {
    const image = portraitRef.current;
    if (!image) return;
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      releasePortrait(event.clientX, event.clientY);
      return;
    }

    const bounds = image.getBoundingClientRect();
    const insidePortrait = event.clientX >= bounds.left
      && event.clientX <= bounds.right
      && event.clientY >= bounds.top
      && event.clientY <= bounds.bottom;
    if (!insidePortrait) {
      releasePortrait(event.clientX, event.clientY);
      return;
    }

    window.clearTimeout(stretchTimerRef.current);
    image.dataset.stretch = 'false';
    image.dataset.active = 'true';
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    image.style.setProperty('--portrait-tilt-x', `${-y * 4}deg`);
    image.style.setProperty('--portrait-tilt-y', `${x * 6}deg`);
    image.style.setProperty('--portrait-shift-x', `${x * 4}px`);
    image.style.setProperty('--portrait-shift-y', `${y * 3}px`);
  };

  const handleHeroPointerLeave = (event) => {
    releasePortrait(event.clientX, event.clientY);
  };

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      {portrait ? (
        <img
          className="hero-portrait"
          src={portrait}
          alt={copy.imageAlt}
          fetchPriority="high"
          ref={portraitRef}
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
              {copy.headingTop}
            </span>
            <span className="heading-hover-text">
              {copy.headingBottom}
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
