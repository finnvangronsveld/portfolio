// De navbar als rechthoekige waterdruppel.
// Bij scrollen groeit --p van 0 naar 1: het glas verschijnt en de lensbreking neemt toe.
// Echte breking kan alleen in Chromium (backdrop-filter met een SVG-filter); andere browsers krijgen mat glas.
const nav = document.querySelector<HTMLElement>('[data-nav]');
const glass = nav?.querySelector<HTMLElement>('.nav__glass');
const mapEl = document.getElementById('drop-map');
const disps = Array.from(document.querySelectorAll<SVGElement>('.drop-disp'));

const BEZEL = 15;      // breedte van de gebogen rand, px
const STRENGTH = 36;   // maximale verschuiving aan de rand, px
const DURATION = 520;  // duur van die beweging, ms

const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
const forced = new URLSearchParams(location.search).get('lens'); // ?lens=clone om de Firefox-weg in Chrome te testen
// Chromium kan een SVG-filter op de achtergrond zetten. Firefox (Zen) en Safari niet:
// daar leggen we een meescrollende kopie van de pagina in de balk en zetten we het filter op die kopie.
const canBackdrop = forced !== 'clone' && !!brands?.some((b) => /Chromium/i.test(b.brand));

/** Verplaatsingskaart: rood = x, groen = y. In het midden neutraal, aan de rand buigt het beeld naar binnen. */
function buildMap(w: number, h: number, radius: number): string {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const hw = w / 2, hh = h / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw, py = y + 0.5 - hh;
      const qx = Math.abs(px) - hw + radius, qy = Math.abs(py) - hh + radius;
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
      const d = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - radius; // < 0 binnenin
      // richting naar buiten
      let nx: number, ny: number;
      if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; nx = (qx / l) * Math.sign(px); ny = (qy / l) * Math.sign(py); }
      else if (qx > qy) { nx = Math.sign(px); ny = 0; }
      else { nx = 0; ny = Math.sign(py); }
      const t = Math.min(Math.max(-d / BEZEL, 0), 1);
      const m = (1 - t) * (1 - t) * (3 - 2 * (1 - t)) * (1 - t); // steil aan de rand, loopt vloeiend uit tot exact nul
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * m * 127;
      img.data[i + 1] = 128 - ny * m * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

function sizeMap() {
  if (!glass || !mapEl) return;
  const w = Math.round(glass.offsetWidth), h = Math.round(glass.offsetHeight);
  if (!w || !h) return;
  const radius = parseFloat(getComputedStyle(glass).borderTopLeftRadius) || 20;
  mapEl.setAttribute('width', String(w));
  mapEl.setAttribute('height', String(h));
  mapEl.setAttribute('href', buildMap(w, h, radius));
}

let inner: HTMLElement | null = null;

/** Kopie van de pagina in de balk, onbereikbaar voor toetsenbord en schermlezer. */
function buildClone() {
  const page = document.querySelector<HTMLElement>('[data-page]');
  if (!page || !glass) return;
  const lens = document.createElement('div');
  lens.className = 'nav__lens';
  inner = document.createElement('div');
  inner.className = 'nav__lens-inner';
  const copy = page.cloneNode(true) as HTMLElement;
  copy.removeAttribute('data-page');
  copy.setAttribute('inert', '');
  copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  copy.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; img.removeAttribute('fetchpriority'); });
  inner.appendChild(copy);
  const fx = document.createElement('div');
  fx.className = 'nav__lens-fx';
  fx.appendChild(inner);
  lens.appendChild(fx);
  glass.prepend(lens);
}

function place() {
  if (!inner || !nav) return;
  const r = nav.getBoundingClientRect();
  inner.style.width = document.documentElement.clientWidth + 'px';
  inner.style.transform = `translate(${-r.left}px, ${-(window.scrollY + r.top)}px)`;
}

// De druppel vormt zich niet mee met de scrolpositie maar in één vloeiende beweging zodra je begint te scrollen.
let p = 0, from = 0, target = 0, t0 = 0, tweening = false;
function apply() {
  if (!nav) return;
  nav.style.setProperty('--p', p.toFixed(3));
  for (const d of disps) d.setAttribute('scale', (STRENGTH * p * Number(d.dataset.k)).toFixed(1));
}
function tween(now: number) {
  const t = Math.min((now - t0) / DURATION, 1);
  const e = 1 - Math.pow(1 - t, 4); // zelfde gevoel als de ease-out van het logo dat opzij schuift
  p = from + (target - from) * e;
  apply();
  if (t < 1) requestAnimationFrame(tween); else tweening = false;
}
function setTarget(v: number) {
  if (v === target) return;
  target = v; from = p; t0 = performance.now();
  if (!tweening) { tweening = true; requestAnimationFrame(tween); }
}

// Bovenaan staat enkel het logo. Zodra de foto nog maar een smalle strook is (of de grote naam de balk raakt),
// vervaagt de grote naam, schuift het logo opzij, komt de naam erachter en vormt het glas zich: alles in één beweging.
const hero = document.querySelector<HTMLElement>('[data-hero]');
const bigName = document.querySelector<HTMLElement>('.hero__name-in');
let ticking = false;
let lastY = -1;
function update() {
  ticking = false;
  if (!nav) return;
  if (inner && window.scrollY !== lastY) { lastY = window.scrollY; place(); }
  const bar = nav.getBoundingClientRect().bottom;
  const thin = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.82 : window.scrollY > innerHeight * 0.18;
  const touching = !!bigName && window.scrollY > 0 && bigName.getBoundingClientRect().top < bar + 8;
  const on = thin || touching || document.documentElement.classList.contains('menu-open');
  setTarget(on ? 1 : 0);
  nav.classList.toggle('is-named', on);
  document.documentElement.classList.toggle('name-gone', on);
}
function onScroll() {
  update(); // rechtstreeks: scroll-gebeurtenissen lopen al gelijk met het scherm
  if (false && !ticking) { ticking = true; requestAnimationFrame(update); }
}

// Menu: de balk morpht open tot een paneel en de rest van de pagina vervaagt.
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const scrim = document.querySelector<HTMLElement>('[data-menu-scrim]');
if (toggle && menu) {
  const root = document.documentElement;
  let openedAt = 0;
  // extra menuknop rechtsboven in de header (naast de taalknop): opent hetzelfde menu, ook als de balk nog geen hamburger toont
  const extras = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-menu-extra]'));
  let opener: HTMLElement = toggle;
  const set = (open: boolean) => {
    extras.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    root.classList.toggle('menu-open', open);
    root.classList.toggle('menu-closing', !open);
    if (!open) setTimeout(() => root.classList.remove('menu-closing'), 650);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', (open ? toggle.dataset.close : toggle.dataset.open) ?? '');
    menu.inert = !open;
    openedAt = window.scrollY;
    update(); // bovenaan heeft de balk nog geen glas: open zet hem meteen in de vorm met hamburger (kruis)
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  };
  toggle.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  scrim?.addEventListener('click', () => set(false));
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); opener.focus(); opener = toggle; } });
  addEventListener('scroll', () => { if (root.classList.contains('menu-open') && Math.abs(window.scrollY - openedAt) > 120) set(false); }, { passive: true });
  toggle.addEventListener('click', () => { if (root.classList.contains('menu-open')) shots.reset(); });
  extras.forEach((b) => b.addEventListener('click', () => { opener = b; set(true); shots.reset(); }));
}

// Het beeld naast de menulinks. Vroeger deed CSS dit met :hover per beeld: bij snel heen en weer ging een beeld dat
// onder een ander lag terug dicht terwijl het volgende nog open moest, en links zonder beeld vielen terug op de giraf.
// Nu heeft elke link een beeld, en het laatst gekozen beeld ligt altijd bovenaan: het veegt van onder open over wat er
// stond, en pas als het er helemaal staat worden de andere verborgen. Tussen twee links (of naast de lijst) blijft het
// laatste beeld gewoon staan.
const shots = (() => {
  const box = menu?.querySelector<HTMLElement>('[data-menu-photo]');
  const no = box?.querySelector<HTMLElement>('[data-menu-no]');
  const links = Array.from(menu?.querySelectorAll<HTMLAnchorElement>('.menu__links a[data-k]') ?? []);
  const imgs = new Map(Array.from(box?.querySelectorAll<HTMLImageElement>('img[data-k]') ?? []).map((i) => [i.dataset.k!, i]));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let cur = 'top';
  let z = 1;

  const only = (img: HTMLImageElement) => {
    imgs.forEach((i) => { i.classList.toggle('is-on', i === img); i.classList.toggle('is-off', i !== img); i.style.zIndex = ''; });
    z = 1;
  };
  const show = (k: string) => {
    const img = imgs.get(k);
    if (!img || k === cur) return;
    cur = k;
    if (no) no.textContent = String(links.findIndex((a) => a.dataset.k === k) + 1).padStart(2, '0');
    img.decode().catch(() => {}).then(() => {
      if (cur !== k) return;                            // intussen al naar een andere link
      if (still.matches) { only(img); return; }
      img.style.zIndex = String(++z);
      img.classList.add('is-on');
      img.animate(
        [{ clipPath: 'inset(100% 0 0 0)', transform: 'scale(1.12)' }, { clipPath: 'inset(0 0 0 0)', transform: 'scale(1)' }],
        { duration: 650, easing: 'cubic-bezier(0.77, 0, 0.18, 1)' },
      ).finished.then(() => { if (cur === k) only(img); }, () => {});
    });
  };
  links.forEach((a) => {
    a.addEventListener('pointerenter', () => show(a.dataset.k!));
    a.addEventListener('focus', () => show(a.dataset.k!));
  });

  return {
    // bij elke opening: terug naar Begin, met de headerfoto die nu gekozen is
    reset() {
      const top = imgs.get('top');
      if (!top) return;
      const scene = document.querySelector<HTMLElement>('[data-hero]')?.dataset.scene;
      if (scene) { const src = `/photos/${scene}-960.webp`; if (!top.src.endsWith(src)) top.src = src; }
      imgs.forEach((i) => i.getAnimations().forEach((an) => an.cancel()));
      cur = 'top';
      if (no) no.textContent = '01';
      only(top);
      imgs.forEach((i) => { i.loading = 'eager'; });  // nu laden, zodat de eerste hover niet op een leeg beeld veegt
    },
  };
})();

if (nav && glass) {
  // Chromium: lensbreking op de achtergrond. Firefox (Zen) en Safari: mat glas via een gewone backdrop-blur. De
  // meescrollende kopie met lens gaf daar een haperende achtergrond (JS loopt een beeldje achter op de scroll en de
  // hele pagina werd dubbel getekend), dus die bestaat enkel nog achter ?lens=clone om te testen.
  const clone = forced === 'clone';
  document.documentElement.classList.add(canBackdrop ? 'glass-warp' : clone ? 'glass-clone' : 'glass-blur');
  if (clone) buildClone();
  sizeMap();
  new ResizeObserver(() => { sizeMap(); lastY = -1; update(); }).observe(glass);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { lastY = -1; onScroll(); });
  update();
}
