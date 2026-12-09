import { Asterisk } from 'lucide-react';

export default function AboutSection({ services, copy }) {
  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="about-label">
        <span className="eyebrow">{copy.eyebrow}</span>
        <span className="about-asterisk" aria-hidden="true"><Asterisk /></span>
      </div>
      <div className="about-content">
        <h2 id="about-title">
          {copy.headingTop}<br /><span>{copy.headingBottom}</span>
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
