// De header: fotokiezer en parallax.
// Alles werkt op elke [data-hero], dus ook op de kopie die in de glazen navbar zit (Firefox-weg).
const KEY = 'hero-scene';
const heroes = () => Array.from(document.querySelectorAll<HTMLElement>('[data-hero]'));

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SWIPE = 950;                                  // ms
const EASE = 'cubic-bezier(0.77, 0, 0.18, 1)';      // traag vertrekken, hard door het midden, zacht landen
// een schuine rand die van rechts naar links over het scherm veegt
const FROM = 'polygon(100% 0%, 114% 0%, 114% 100%, 114% 100%)';
const TO = 'polygon(-14% 0%, 114% 0%, 114% 100%, 0% 100%)';
// de oude foto (en vooral zijn uitsnede vóór de naam) wordt met dezelfde rand weggeveegd
const OUT_FROM = 'polygon(-14% 0%, 100% 0%, 114% 100%, -14% 100%)';
const OUT_TO = 'polygon(-14% 0%, -14% 0%, 0% 100%, -14% 100%)';
let busy = false;

function settle(hero: HTMLElement, id: string) {
  hero.querySelectorAll<HTMLElement>('[data-scene-id]').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.sceneId === id);
    el.classList.remove('is-entering');
  });
}

function show(id: string, animate = false) {
  if (busy) return;
  for (const hero of heroes()) {
    hero.querySelectorAll<HTMLElement>('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === id)));
    if (hero.dataset.scene === id) { settle(hero, id); continue; }
    if (!animate || reduce) { hero.dataset.scene = id; settle(hero, id); continue; }
    busy = true;
    const incoming = Array.from(hero.querySelectorAll<HTMLElement>(`[data-scene-id="${CSS.escape(id)}"]`));
    void ready(incoming).then(() => swipe(hero, id, incoming));
  }
}

// de foto en zijn uitsnede moeten allebei gedecodeerd zijn, anders veegt er een leeg vlak binnen
function ready(layers: HTMLElement[]) {
  const imgs = layers.flatMap((el) => Array.from(el.querySelectorAll('img')));
  for (const img of imgs) img.loading = 'eager';
  const all = Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
  return Promise.race([all, new Promise((r) => setTimeout(r, 2500))]);
}

function swipe(hero: HTMLElement, id: string, incoming: HTMLElement[]) {
  {
    const outgoing = Array.from(hero.querySelectorAll<HTMLElement>('[data-scene-id].is-active'));
    for (const el of outgoing) el.animate([{ clipPath: OUT_FROM }, { clipPath: OUT_TO }], { duration: SWIPE, easing: EASE });
    const runs = incoming.map((el) => {
      el.classList.add('is-entering');
      return el.animate([{ clipPath: FROM }, { clipPath: TO }], { duration: SWIPE, easing: EASE });
    });
    // de kleur van de naam wisselt wanneer de rand over het midden gaat
    setTimeout(() => { hero.dataset.scene = id; }, SWIPE * 0.5);
    void Promise.all(runs.map((r) => r.finished)).catch(() => undefined).then(() => { settle(hero, id); hero.dataset.scene = id; busy = false; });
  }
}

// de andere headerfoto's al ophalen zodra de pagina rustig is, zodat wisselen meteen gaat
addEventListener('load', () => setTimeout(() => {
  document.querySelectorAll<HTMLImageElement>('[data-hero] [data-scene-id] img').forEach((img) => { img.loading = 'eager'; });
}, 1200));

document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLElement>('[data-pick]');
  if (!btn?.dataset.pick) return;
  show(btn.dataset.pick, true);
  localStorage.setItem(KEY, btn.dataset.pick);
});

// automatisch doorlopen: de klok is de CSS-animatie `hero-progress` op de actieve fotoknop (zie site.css); als die
// afloopt komt de volgende foto. Pauzeknop vooraan in de kiezer (WCAG 2.2.2), keuze in localStorage `hero-auto`.
// Bij "minder beweging" staat hij standaard uit, en wisselt hij zonder veeg (zie show()).
const AUTO_KEY = 'hero-auto';
const main = document.querySelector<HTMLElement>('#top[data-hero]');
const autoBtn = main?.querySelector<HTMLButtonElement>('[data-hero-auto]');
if (main && autoBtn) {
  const order = Array.from(main.querySelectorAll<HTMLElement>('[data-pick]')).map((b) => b.dataset.pick!);
  const pref = localStorage.getItem(AUTO_KEY);
  const setAuto = (on: boolean) => {
    for (const hero of heroes()) hero.classList.toggle('is-auto', on);
    autoBtn.setAttribute('aria-pressed', String(on));
  };
  setAuto(pref ? pref === 'on' : !reduce);
  autoBtn.hidden = false;
  autoBtn.addEventListener('click', () => {
    const on = autoBtn.getAttribute('aria-pressed') !== 'true';
    setAuto(on);
    localStorage.setItem(AUTO_KEY, on ? 'on' : 'off');
  });
  main.addEventListener('animationend', (e) => {
    if (e.animationName !== 'hero-progress') return;
    const i = order.indexOf(main.dataset.scene ?? '');
    show(order[(i + 1) % order.length], true);
  });
  new IntersectionObserver(([e]) => main.classList.toggle('is-inview', e.isIntersecting), { threshold: 0.35 }).observe(main);
  const hold = () => main.classList.toggle('is-held', document.hidden || document.documentElement.classList.contains('intro'));
  document.addEventListener('visibilitychange', hold);
  // tijdens de intro staat de klok stil; die haalt de klasse `intro` weg als hij klaar is
  new MutationObserver(hold).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  hold();
}

const saved = localStorage.getItem(KEY);
if (saved && document.querySelector(`[data-scene-id="${CSS.escape(saved)}"]`)) show(saved);
// de kopie in de navbar wordt later gemaakt: daarna nog eens gelijkzetten
addEventListener('load', () => { const now = document.querySelector<HTMLElement>('[data-hero]')?.dataset.scene; if (now) show(now); });

// parallax: de foto en de naam bewegen elk met hun eigen factor (zie site.css).
// Waar de browser scroll-gestuurde animaties kent, doet de CSS dit op de compositor (klasse `par-css`): geen JS per
// scroll, dus geen haperen. Elders zet JS de scrolpositie, rechtstreeks in de scroll-gebeurtenis (die loopt al gelijk
// met het scherm; een extra requestAnimationFrame zette de foto een beeldje achter, en dat zag je als stotteren).
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (CSS.supports('animation-timeline: scroll()')) {
    document.documentElement.classList.add('par-css');
  } else {
    let last = -1;
    const update = () => {
      const y = Math.min(window.scrollY, innerHeight * 1.1);
      if (y === last) return;
      last = y;
      for (const hero of heroes()) hero.style.setProperty('--sy', y.toFixed(1));
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }
}
