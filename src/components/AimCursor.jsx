import { useEffect, useRef } from 'react';

export default function AimCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCursorAvailability = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      document.body.classList.toggle('aim-cursor-enabled', enabled);
      if (!enabled) cursor.dataset.visible = 'false';
    };

    const moveCursor = (event) => {
      if (!finePointer.matches || reducedMotion.matches) return;

      const target = event.target instanceof Element ? event.target : null;
      const textField = target?.closest(
        'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]',
      );
      if (textField) {
        cursor.dataset.visible = 'false';
        return;
      }

      cursor.style.setProperty('--aim-x', `${event.clientX}px`);
      cursor.style.setProperty('--aim-y', `${event.clientY}px`);
      cursor.dataset.interactive = target?.closest(
        'a, button, select, [role="button"], input[type="button"], input[type="submit"]',
      ) ? 'true' : 'false';
      cursor.dataset.visible = 'true';
    };

    const hideCursor = () => {
      cursor.dataset.visible = 'false';
    };
    const handlePointerOut = (event) => {
      if (!event.relatedTarget) hideCursor();
    };

    syncCursorAvailability();
    finePointer.addEventListener('change', syncCursorAvailability);
    reducedMotion.addEventListener('change', syncCursorAvailability);
    window.addEventListener('pointermove', moveCursor, { passive: true });
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', hideCursor);
    document.addEventListener('visibilitychange', hideCursor);

    return () => {
      finePointer.removeEventListener('change', syncCursorAvailability);
      reducedMotion.removeEventListener('change', syncCursorAvailability);
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideCursor);
      document.removeEventListener('visibilitychange', hideCursor);
      document.body.classList.remove('aim-cursor-enabled');
    };
  }, []);

  return (
    <div className="aim-cursor" aria-hidden="true" ref={cursorRef}>
      <svg className="aim-cursor-mark" viewBox="0 0 48 48" focusable="false">
        <circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
        <g className="aim-cursor-rotor" fill="none" stroke="currentColor" strokeLinecap="round">
          <circle cx="24" cy="24" r="9" strokeWidth="1" />
          <path d="M24 2v7 M24 39v7 M2 24h7 M39 24h7" strokeWidth="1.4" />
        </g>
        <path d="M24 13v8 M24 27v8 M13 24h8 M27 24h8" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="1.6" fill="currentColor" />
      </svg>
    </div>
  );
}
