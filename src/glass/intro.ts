// Intro: het logo verschijnt uit lange schetslijnen, vult zich, en vliegt dan naar zijn plek in de navbar
// terwijl het donker wegtrekt. De foto staat er al achter; naam, slogan en nav komen tijdens die vlucht op.
const root = document.documentElement;
const host = document.querySelector<HTMLElement>('[data-intro]');
const NS = 'http://www.w3.org/2000/svg';

// het logo in zijn eigen eenheden (8192 x 8192)
const RECTS: [number, number, number, number][] = [
  [0, 0, 1534, 8190],
  [0, 0, 8190, 1530],
  [2553, 5113, 1542, 3077],
  [2553, 2557, 5637, 1537],
];
const CIRCLE = { cx: 6661, cy: 6650, r: 1537 };
const UNIT = 8190;

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent?: Element) {
  const node = document.createElementNS(NS, name);
  for (const k in attrs) node.setAttribute(k, String(attrs[k]));
  parent?.appendChild(node);
  return node;
}

function shapes(parent: Element, s: number, ox: number, oy: number, cls?: string) {
  const out: SVGElement[] = [];
  for (const [x, y, w, h] of RECTS) out.push(el('rect', { x: ox + x * s, y: oy + y * s, width: w * s, height: h * s, ...(cls ? { class: cls } : {}) }, parent));
  out.push(el('circle', { cx: ox + CIRCLE.cx * s, cy: oy + CIRCLE.cy * s, r: CIRCLE.r * s, ...(cls ? { class: cls } : {}) }, parent));
  return out;
}

function run(host: HTMLElement) {
  // De maat van de overlay zelf, niet van het venster: innerWidth telt de schuifbalk mee, waardoor de tekening
  // een paar pixels werd samengedrukt en het logo net naast het logo in de navbar landde.
  const box = host.getBoundingClientRect();
  const W = box.width || innerWidth, H = box.height || innerHeight;
  const size = Math.min(W, H) * 0.24;
  const s = size / UNIT;
  const ox = (W - size) / 2, oy = (H - size) / 2;

  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none' });
  const cover = el('rect', { x: 0, y: 0, width: W, height: H, class: 'intro-cover' }, svg);

  // schetslijnen: elke rand van het logo, doorgetrokken over het hele scherm
  const guides = el('g', {}, svg);
  const xs = new Set<number>(), ys = new Set<number>();
  for (const [x, y, w, h] of RECTS) { xs.add(x); xs.add(x + w); ys.add(y); ys.add(y + h); }
  xs.add(CIRCLE.cx - CIRCLE.r); xs.add(CIRCLE.cx); ys.add(CIRCLE.cy - CIRCLE.r); ys.add(CIRCLE.cy);
  const lines: { node: SVGElement; len: number }[] = [];
  let flip = false;
  for (const x of [...xs].sort((a, b) => a - b)) {
    const px = Math.round(ox + x * s) + 0.5;
    lines.push({ node: el('line', flip ? { x1: px, y1: H, x2: px, y2: 0 } : { x1: px, y1: 0, x2: px, y2: H }, guides), len: H });
    flip = !flip;
  }
  for (const y of [...ys].sort((a, b) => a - b)) {
    const py = Math.round(oy + y * s) + 0.5;
    lines.push({ node: el('line', flip ? { x1: W, y1: py, x2: 0, y2: py } : { x1: 0, y1: py, x2: W, y2: py }, guides), len: W });
    flip = !flip;
  }
  const ring = el('circle', { cx: ox + CIRCLE.cx * s, cy: oy + CIRCLE.cy * s, r: CIRCLE.r * s }, guides);
  lines.push({ node: ring, len: 2 * Math.PI * CIRCLE.r * s });
  // een diagonaal door de hoeken, zoals op een constructietekening
  const diag = Math.hypot(W, H);
  lines.push({ node: el('line', { x1: ox - H, y1: oy - H, x2: ox + size + H, y2: oy + size + H }, guides), len: diag * 2 });

  lines.forEach(({ node, len }, i) => {
    node.setAttribute('class', 'intro-guide');
    node.setAttribute('stroke-dasharray', String(len));
    node.animate([{ strokeDashoffset: len, opacity: 0.9 }, { strokeDashoffset: 0, opacity: 0.45 }], { duration: 420, delay: i * 22, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' });
  });

  // het logo vult zich, vorm per vorm
  const solid = el('g', {}, svg);
  const solids = shapes(solid, s, ox, oy, 'intro-solid');
  const FILL_AT = 330;
  solids.forEach((node, i) => node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110, delay: FILL_AT + i * 55, easing: 'ease-out', fill: 'both' }));

  host.appendChild(svg);
  host.classList.add('is-drawn');

  const logoDone = new Promise<void>((r) => setTimeout(r, FILL_AT + solids.length * 55 + 260));
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.hero__photo img'));
  const photoReady = Promise.race([
    Promise.all(imgs.map((img) => img.decode().catch(() => undefined))),
    new Promise((r) => setTimeout(r, 3500)),
  ]);

  void Promise.all([logoDone, photoReady]).then(() => {
    const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';
    const DUR = 700;
    // de schetslijnen trekken zich terug
    lines.forEach(({ node, len }, i) => node.animate([{ strokeDashoffset: 0, opacity: 0.45 }, { strokeDashoffset: -len, opacity: 0 }], { duration: 300, delay: i * 8, easing: 'ease-in', fill: 'both' }));
    // het donker trekt weg
    cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR, easing: 'ease-in-out', fill: 'both' });
    // het logo vliegt naar het logo in de navbar en wordt dat logo
    const live = host.getBoundingClientRect();
    const raw = document.querySelector('.nav__logo')?.getBoundingClientRect();
    const to = raw && { width: raw.width, left: raw.left - live.left, top: raw.top - live.top };
    let flight: Animation | undefined;
    if (to && to.width) {
      const k = to.width / size;
      solid.style.transformOrigin = '0 0';
      flight = solid.animate(
        [{ transform: 'translate(0px, 0px) scale(1)' }, { transform: `translate(${to.left - ox * k}px, ${to.top - oy * k}px) scale(${k})` }],
        { duration: DUR, easing: EASE, fill: 'both' },
      );
    } else {
      flight = solid.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' });
    }
    setTimeout(() => root.classList.add('intro-go'), DUR * 0.3);
    void flight.finished.then(() => {
      root.classList.add('intro-landed'); // het echte logo neemt het over; de animaties van de inhoud lopen nog uit
      host.remove();
      setTimeout(() => root.classList.remove('intro', 'intro-go', 'intro-landed'), 1600);
    });
  });
}

if (root.classList.contains('intro') && host) run(host);

// na een taalwissel de intro niet opnieuw tonen
document.querySelector('[data-lang-switch]')?.addEventListener('click', () => sessionStorage.setItem('skip-intro', '1'));
