import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Asterisk } from 'lucide-react';
import SkillCard from './SkillCard.jsx';

export default function AboutSection({ services, copy, language }) {
  const firstSentenceRef = useRef(null);
  const secondSentenceRef = useRef(null);
  const skillListRef = useRef(null);

  useLayoutEffect(() => {
    const sentences = [firstSentenceRef.current, secondSentenceRef.current].filter(Boolean);
    if (sentences.length !== 2) return undefined;

    const travel = language === 'ne' ? 0 : 120;
    gsap.set(sentences, { yPercent: travel, autoAlpha: 0 });
    gsap.set(sentences[0], { yPercent: 0, autoAlpha: 1 });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timeline = gsap.timeline({ repeat: -1 });
    timeline
      .to(sentences[0], { yPercent: -travel, autoAlpha: 0, duration: 0.36, delay: 1.9, ease: 'power2.in' })
      .set(sentences[1], { yPercent: travel, autoAlpha: 0 })
      .to(sentences[1], { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: 'power3.out' })
      .to(sentences[1], { yPercent: -travel, autoAlpha: 0, duration: 0.36, delay: 1.9, ease: 'power2.in' })
      .set(sentences[0], { yPercent: travel, autoAlpha: 0 })
      .to(sentences[0], { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: 'power3.out' });

    return () => {
      timeline.kill();
      gsap.set(sentences, { clearProps: 'all' });
    };
  }, [copy.headingTop, copy.headingBottom, language]);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const cards = Array.from(skillListRef.current?.querySelectorAll('.skill-card') || []);
    if (!cards.length || !('IntersectionObserver' in window)) return undefined;

    gsap.set(cards, { autoAlpha: 0, y: 24, scale: 0.985, filter: 'blur(4px)' });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;

        gsap.to(target, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform,filter',
        });
        observer.unobserve(target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });

    cards.forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      gsap.killTweensOf(cards);
      gsap.set(cards, { clearProps: 'opacity,visibility,transform,filter' });
    };
  }, [services]);

  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="about-label">
        <span className="eyebrow">{copy.eyebrow}</span>
        <span className="about-asterisk" aria-hidden="true"><Asterisk /></span>
      </div>
      <div className="about-content">
        <h2 id="about-title" className="heading-hover about-heading-rotator" aria-label={`${copy.headingTop} ${copy.headingBottom}`}>
          <span className="about-heading-sentence heading-hover-text" ref={firstSentenceRef} aria-hidden="true">{copy.headingTop}</span>
          <span className="about-heading-sentence heading-hover-text" ref={secondSentenceRef} aria-hidden="true">{copy.headingBottom}</span>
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
      <div className="skill-stack-heading">
        <h3 id="skill-stack-title" className="heading-hover skill-stack-title">
          <span className="heading-hover-text">{copy.servicesLabel}</span>
        </h3>
      </div>
      <ul className="about-tags" aria-labelledby="skill-stack-title" ref={skillListRef}>
        {services.map((skill, index) => (
          <SkillCard key={skill.id} skill={skill} index={index} />
        ))}
      </ul>
    </section>
  );
}
