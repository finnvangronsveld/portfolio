// Wisselsecties (projecten met de laptop, interesses met de vrijstaande foto's): je klikt door de lijst, het beeld
// wisselt mee. Zolang je niets doet loopt de lijst zelf door; het lijntje onder de actieve naam is een CSS-animatie
// (`proj-progress`) en als die afloopt gaat het volgende item open. Geen scroll-lock. De pauzeknop zet het stil.
// De laptop klapt in één beweging open zodra hij in beeld komt (`is-ready` + `is-open`).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-switcher]').forEach((sec) => {
  const visual = sec.querySelector<HTMLElement>('[data-visual]')!;
  const picks = Array.from(sec.querySelectorAll<HTMLButtonElement>('[data-item]'));
  const shots = Array.from(sec.querySelectorAll<HTMLElement>('[data-shot]'));
  const words = Array.from(sec.querySelectorAll<HTMLElement>('[data-word]'));
  const infos = Array.from(sec.querySelectorAll<HTMLElement>('.proj__info'));
  const count = sec.querySelector<HTMLElement>('[data-count]');
  const N = picks.length;
  let cur = 0;

  const set = (i: number) => {
    if (i === cur) return;
    shots.forEach((s, k) => { s.classList.toggle('is-prev', k === cur); s.classList.toggle('is-active', k === i); });
    words.forEach((w, k) => w.classList.toggle('is-active', k === i));
    picks.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    infos.forEach((n, k) => { n.classList.toggle('is-active', k === i); n.inert = k !== i; });
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    cur = i;
  };
  infos.forEach((n, k) => { n.inert = k !== 0; });
  picks.forEach((b, i) => b.addEventListener('click', () => set(i)));
  // pauzeknop: automatisch doorlopen mag je altijd stilzetten (WCAG 2.2.2), los van hover of focus
  const pause = sec.querySelector<HTMLButtonElement>('[data-pause]');
  pause?.addEventListener('click', () => {
    const on = pause.getAttribute('aria-pressed') !== 'true';
    pause.setAttribute('aria-pressed', String(on));
    sec.classList.toggle('is-paused', on);
  });
  sec.addEventListener('animationend', (e) => { if (e.animationName === 'proj-progress') set((cur + 1) % N); });

  if (!reduce) {
    sec.classList.add('is-ready');
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { sec.classList.add('is-open'); io.disconnect(); } }, { threshold: 0.3 }).observe(visual);
    new IntersectionObserver(([e]) => sec.classList.toggle('is-inview', e.isIntersecting), { threshold: 0.4 }).observe(visual);
  }
});
