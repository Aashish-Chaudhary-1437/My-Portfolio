import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.52 3.48A11.8 11.8 0 0 0 12.08 0C5.47 0 .1 5.37.1 11.98c0 2.11.55 4.16 1.59 5.97L0 24l6.21-1.63a11.95 11.95 0 0 0 5.87 1.5h.01c6.61 0 11.98-5.37 11.98-11.98a11.9 11.9 0 0 0-3.55-8.41ZM12.09 21.84a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.69.97.98-3.6-.24-.37a9.82 9.82 0 0 1-1.51-5.27c0-5.42 4.41-9.83 9.83-9.83a9.76 9.76 0 0 1 6.95 2.88 9.76 9.76 0 0 1 2.88 6.95c0 5.42-4.41 9.83-9.83 9.83Zm5.4-7.36c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.69.15-.2.3-.79.97-.97 1.17-.18.2-.36.23-.66.08-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.36.46-.54.15-.18.2-.3.3-.51.1-.2.05-.38-.03-.53-.08-.15-.69-1.66-.94-2.27-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.3-1.06 1.04-1.06 2.54s1.09 2.95 1.24 3.16c.15.2 2.15 3.28 5.2 4.6.73.32 1.3.51 1.75.65.73.23 1.39.2 1.91.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.36Z" />
    </svg>
  );
}

export default function ContactSection({ email, whatsapp, copy, language }) {
  const [copied, setCopied] = useState(false);
  const [contactMethod, setContactMethod] = useState('email');
  const contactSwitchRef = useRef(null);
  const emailOptionRef = useRef(null);
  const whatsappOptionRef = useRef(null);
  const switchIndicatorRef = useRef(null);
  const indicatorReadyRef = useRef(false);

  useLayoutEffect(() => {
    const activeOption = contactMethod === 'email' ? emailOptionRef.current : whatsappOptionRef.current;
    if (!activeOption || !switchIndicatorRef.current) return;

    const parentBorder = contactSwitchRef.current?.clientLeft || 0;
    const x = activeOption.offsetLeft - parentBorder - 3;
    if (!indicatorReadyRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(switchIndicatorRef.current, { x, width: activeOption.offsetWidth });
      indicatorReadyRef.current = true;
      return;
    }

    gsap.to(switchIndicatorRef.current, {
      x,
      width: activeOption.offsetWidth,
      duration: 0.42,
      ease: 'power3.out',
      overwrite: true,
    });
  }, [contactMethod, language]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:' + email;
    }
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const senderName = formData.get('name');
    const message = formData.get('message');

    if (contactMethod === 'whatsapp') {
      const whatsappMessage = copy.whatsappMessage
        .replace('{name}', senderName)
        .replace('{message}', message);
      const whatsappUrl = `https://wa.me/${whatsapp.replace(/\D/g, '')}?${new URLSearchParams({ text: whatsappMessage })}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const senderEmail = formData.get('senderEmail');
    const subject = copy.subject.replace('{name}', senderName);
    const body = `${message}\n\n${senderName}\n${copy.replyTo}: ${senderEmail}`;
    window.location.href = `mailto:${email}?${new URLSearchParams({ subject, body })}`;
  };

  return (
    <section
      className="contact-section section-pad"
      id="contact"
      lang={language}
      aria-labelledby="contact-title"
    >
      <div className="contact-top">
        <span className="eyebrow">{copy.eyebrow}</span>
        <span>{copy.prompt}</span>
      </div>
      <div className="contact-main">
        <h2 id="contact-title">{copy.headingTop}<br />{copy.headingBottom} <em>{copy.headingEmphasis}</em></h2>
        <div className="contact-action">
          <p>{copy.intro}</p>
          <button
            onClick={copyEmail}
            className="email-button"
            type="button"
            aria-live="polite"
          >
            {copied ? copy.copied : email}
            {copied
              ? <span aria-hidden="true">✓</span>
              : <MoveUpRight size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="contact-bottom">
        <span>{copy.bottomLine}</span>
        <div className="contact-bottom-links">
          <a className="contact-method-link" href={'mailto:' + email}>
            {copy.sendEmail} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            className="contact-method-link"
            href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
            aria-label={copy.whatsappQuickLink}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> {copy.whatsappQuickLink}
          </a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleContactSubmit}>
        <div className="contact-form-heading">
          <div className="contact-form-heading-copy">
            <span className="eyebrow">{copy.formEyebrow}</span>
            <p>{contactMethod === 'email' ? copy.formHint : copy.whatsappHint.replace('{number}', whatsapp)}</p>
          </div>
          <div className="contact-method-switch" role="group" aria-label={copy.methodLabel} ref={contactSwitchRef}>
            <span className="contact-method-indicator" ref={switchIndicatorRef} aria-hidden="true" />
            <button
              className={contactMethod === 'email' ? 'method-active' : ''}
              type="button"
              onClick={() => setContactMethod('email')}
              aria-pressed={contactMethod === 'email'}
              ref={emailOptionRef}
            >
              {copy.emailMethod}
            </button>
            <button
              className={contactMethod === 'whatsapp' ? 'method-active' : ''}
              type="button"
              onClick={() => setContactMethod('whatsapp')}
              aria-pressed={contactMethod === 'whatsapp'}
              ref={whatsappOptionRef}
            >
              <WhatsAppIcon /> {copy.whatsappMethod}
            </button>
          </div>
        </div>
        <label>
          <span>{copy.nameLabel}</span>
          <input autoComplete="name" name="name" placeholder={copy.namePlaceholder} required />
        </label>
        {contactMethod === 'email' ? (
          <label>
            <span>{copy.emailLabel}</span>
            <input autoComplete="email" name="senderEmail" type="email" placeholder={copy.emailPlaceholder} required />
          </label>
        ) : (
          <div className="whatsapp-recipient">
            <WhatsAppIcon />
            <span>{copy.whatsappRecipient}</span>
            <strong>{whatsapp}</strong>
          </div>
        )}
        <label className="message-field">
          <span>{copy.messageLabel}</span>
          <textarea name="message" placeholder={copy.messagePlaceholder} rows="4" required />
        </label>
        <button className={contactMethod === 'whatsapp' ? 'contact-submit whatsapp-submit' : 'contact-submit'} type="submit">
          {contactMethod === 'whatsapp' && <WhatsAppIcon />}
          {contactMethod === 'email' ? copy.submit : copy.whatsappSubmit}
          {contactMethod === 'email' && <ArrowUpRight size={15} aria-hidden="true" />}
        </button>
      </form>
    </section>
  );
}
