// Wisselsecties (projecten met de laptop): je klikt door de lijst, het beeld
// wisselt mee en het gekozen project klapt open onder zijn naam (uitleg, knop naar de site, projectpagina). De andere
// items schuiven mee met een FLIP-overgang op `transform`, zodat er niets verspringt. Zolang je niets doet loopt de lijst zelf door; het lijntje onder de actieve naam is een CSS-animatie
// (`proj-progress`) en als die afloopt gaat het volgende item open. Kiest de bezoeker zelf een project, dan stopt dat
// doorlopen (`is-picked`): wat je aanklikt blijft open. Geen scroll-lock.
// De laptop klapt in één beweging open zodra hij in beeld komt (`is-ready` + `is-open`).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-switcher]').forEach((sec) => {
  const visual = sec.querySelector<HTMLElement>('[data-visual]')!;
  const picks = Array.from(sec.querySelectorAll<HTMLButtonElement>('[data-item]'));
  const shots = Array.from(sec.querySelectorAll<HTMLElement>('[data-shot]'));
  const words = Array.from(sec.querySelectorAll<HTMLElement>('[data-word]'));
  const infos = Array.from(sec.querySelectorAll<HTMLElement>('.proj__info'));
  const items = picks.map((b) => b.closest('li') as HTMLElement);
  const count = sec.querySelector<HTMLElement>('[data-count]');
  const N = picks.length;
  let cur = 0;

  const set = (i: number) => {
    if (i === cur) return;
    const before = items.map((li) => li.getBoundingClientRect().top);
    shots.forEach((s, k) => { s.classList.toggle('is-prev', k === cur); s.classList.toggle('is-active', k === i); });
    words.forEach((w, k) => w.classList.toggle('is-active', k === i));
    picks.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-expanded', String(k === i)); });
    items.forEach((li, k) => li.classList.toggle('is-active', k === i));
    infos.forEach((n, k) => n.classList.toggle('is-active', k === i));
    if (!reduce) items.forEach((li, k) => {
      const d = before[k] - li.getBoundingClientRect().top;
      if (!d) return;
      li.style.transition = 'none';
      li.style.transform = `translateY(${d}px)`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        li.style.transition = 'transform 0.45s var(--ease-out)';
        li.style.transform = '';
        li.addEventListener('transitionend', () => { li.style.transition = ''; }, { once: true });
      }));
    });
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    cur = i;
  };
  picks.forEach((b, i) => b.addEventListener('click', () => { sec.classList.add('is-picked'); set(i); }));
  sec.addEventListener('animationend', (e) => { if (e.animationName === 'proj-progress') set((cur + 1) % N); });

  if (!reduce) {
    sec.classList.add('is-ready');
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { sec.classList.add('is-open'); io.disconnect(); } }, { threshold: 0.3 }).observe(visual);
    new IntersectionObserver(([e]) => sec.classList.toggle('is-inview', e.isIntersecting), { threshold: 0.4 }).observe(visual);
  }
});
