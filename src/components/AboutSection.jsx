import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Asterisk } from 'lucide-react';

export default function AboutSection({ services, copy }) {
  const firstSentenceRef = useRef(null);
  const secondSentenceRef = useRef(null);

  useLayoutEffect(() => {
    const sentences = [firstSentenceRef.current, secondSentenceRef.current].filter(Boolean);
    if (sentences.length !== 2) return undefined;

    gsap.set(sentences, { yPercent: 120, autoAlpha: 0 });
    gsap.set(sentences[0], { yPercent: 0, autoAlpha: 1 });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timeline = gsap.timeline({ repeat: -1 });
    timeline
      .to(sentences[0], { yPercent: -120, autoAlpha: 0, duration: 0.36, delay: 1.9, ease: 'power2.in' })
      .set(sentences[1], { yPercent: 120, autoAlpha: 0 })
      .to(sentences[1], { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: 'power3.out' })
      .to(sentences[1], { yPercent: -120, autoAlpha: 0, duration: 0.36, delay: 1.9, ease: 'power2.in' })
      .set(sentences[0], { yPercent: 120, autoAlpha: 0 })
      .to(sentences[0], { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: 'power3.out' });

    return () => {
      timeline.kill();
      gsap.set(sentences, { clearProps: 'all' });
    };
  }, [copy.headingTop, copy.headingBottom]);

  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="about-label">
        <span className="eyebrow">{copy.eyebrow}</span>
        <span className="about-asterisk" aria-hidden="true"><Asterisk /></span>
      </div>
      <div className="about-content">
        <h2 id="about-title" className="about-heading-rotator" aria-label={`${copy.headingTop} ${copy.headingBottom}`}>
          <span className="about-heading-sentence" ref={firstSentenceRef} aria-hidden="true">{copy.headingTop}</span>
          <span className="about-heading-sentence" ref={secondSentenceRef} aria-hidden="true">{copy.headingBottom}</span>
        </h2>
        <div className="about-copy">
          <p>{copy.paragraphOne}</p>
          <p>{copy.paragraphTwo}</p>
          <a className="text-link" href="#contact">
            {copy.more} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <ul className="about-principles" aria-label={copy.principlesLabel}>
        {copy.principles.map((principle) => (
          <li key={principle}>{principle}</li>
        ))}
      </ul>
      <ul className="about-tags" aria-label={copy.servicesLabel}>
        {services.map((service) => <li key={service}>{service}</li>)}
      </ul>
    </section>
  );
}
