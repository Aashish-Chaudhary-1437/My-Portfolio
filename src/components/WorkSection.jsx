import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard.jsx';

export default function WorkSection({ projects, copy, language }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rows = Array.from(sectionRef.current?.querySelectorAll('.project-row') || []);
    if (!rows.length || !('IntersectionObserver' in window)) return undefined;

    const mobileMotion = window.matchMedia('(max-width: 800px)').matches;
    const travel = mobileMotion ? 24 : 64;
    const animations = new Map();
    const rowParts = rows.map((row, index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      const card = row.querySelector('.project-card');
      const number = row.querySelector('.project-number');
      const titleWords = row.querySelectorAll('.project-meta h3 .project-word');
      const descriptionWords = row.querySelectorAll('.project-meta p .project-word');
      const wordDirection = direction < 0 ? 1 : -1;
      const parts = { row, card, number, direction, wordDirection, titleWords, descriptionWords };
      resetRow(parts);
      return parts;
    });

    function resetRow({ card, number, direction, wordDirection, titleWords, descriptionWords }) {
      if (card) {
        gsap.killTweensOf(card);
        gsap.set(card, { autoAlpha: 0, x: direction * travel, y: mobileMotion ? 14 : 24 });
      }
      if (number) {
        gsap.killTweensOf(number);
        gsap.set(number, { autoAlpha: 0, y: 52, filter: 'blur(5px)' });
      }
      gsap.killTweensOf([...titleWords, ...descriptionWords]);
      gsap.set(titleWords, { autoAlpha: 0, x: wordDirection * 18, filter: 'blur(4px)' });
      gsap.set(descriptionWords, { autoAlpha: 0, x: wordDirection * 16, filter: 'blur(4px)' });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const parts = rowParts.find(({ row }) => row === target);
        if (!parts) return;
        const { card, number, direction, wordDirection, titleWords, descriptionWords } = parts;

        if (!isIntersecting) {
          const active = animations.get(target);
          active?.timeline.kill();
          active?.numberTween.kill();
          animations.delete(target);
          resetRow(parts);
          return;
        }

        const staggerOrigin = direction < 0 ? 'end' : 'start';
        const timeline = gsap.timeline();
        const titleRevealLength = 0.48 + Math.max(0, titleWords.length - 1) * 0.12;
        const descriptionStart = 0.18 + titleRevealLength + 0.12;

        timeline.fromTo(card, { autoAlpha: 0, x: direction * travel, y: mobileMotion ? 14 : 24 }, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 1.12,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform',
        });
        timeline.fromTo(titleWords, { autoAlpha: 0, x: wordDirection * 18, filter: 'blur(4px)' }, {
          autoAlpha: 1,
          x: 0,
          filter: 'blur(0px)',
          duration: 0.48,
          stagger: { each: 0.12, from: staggerOrigin },
          ease: 'power2.out',
          clearProps: 'opacity,visibility,transform,filter',
        }, 0.18);
        timeline.fromTo(descriptionWords, { autoAlpha: 0, x: wordDirection * 16, filter: 'blur(4px)' }, {
          autoAlpha: 1,
          x: 0,
          filter: 'blur(0px)',
          duration: 0.42,
          stagger: { each: 0.095, from: staggerOrigin },
          ease: 'power2.out',
          clearProps: 'opacity,visibility,transform,filter',
        }, descriptionStart);

        const numberTween = gsap.fromTo(number, { autoAlpha: 0, y: 52, filter: 'blur(5px)' }, {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.38,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform,filter',
        });
        animations.set(target, { timeline, numberTween });
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    rows.forEach((row) => observer.observe(row));
    return () => {
      observer.disconnect();
      animations.forEach(({ timeline, numberTween }) => {
        timeline.kill();
        numberTween.kill();
      });
    };
  }, []);

  return (
    <section className="work-section section-pad" id="work" aria-labelledby="work-title" ref={sectionRef}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 id="work-title" className="heading-hover">
            <span className="heading-hover-text">
              {copy.headingTop}<br className="mobile-break" /> {copy.headingBottom}
              <span className="title-dot heading-hover-text">{copy.headingMark}</span>
            </span>
          </h2>
        </div>
        <p>{copy.description}</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div className={`project-row ${index % 2 === 0 ? 'project-row-left' : 'project-row-right'}`} key={project.id}>
            <span className="project-number" aria-hidden="true"><span className="project-number-value">{project.id}</span></span>
            <ProjectCard project={project} copy={copy.projects[project.id]} discuss={copy.discuss} viewProject={copy.viewProject} language={language} />
          </div>
        ))}
      </div>
      <a className="all-work" href="#contact">
        {copy.invitation}
        <span>{copy.invitationLink} <ArrowRight size={15} aria-hidden="true" /></span>
      </a>
    </section>
  );
}
