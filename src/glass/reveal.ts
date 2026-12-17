// Secties met [data-reveal] krijgen `is-in` zodra ze in beeld komen; de CSS doet de rest (letters, rijen, laptop).
const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { threshold: 0.15 });
els.forEach((el) => io.observe(el));

// Trackrecord: filter op soort, en een lijn die meevult met de scrolpositie.
const track = document.querySelector<HTMLElement>('[data-track]');
if (track) {
  const rows = Array.from(track.querySelectorAll<HTMLElement>('.track__row'));
  const chips = Array.from(track.querySelectorAll<HTMLButtonElement>('[data-kind-pick]'));
  chips.forEach((c) => c.addEventListener('click', () => {
    const k = c.dataset.kindPick!;
    chips.forEach((o) => { const on = o === c; o.classList.toggle('is-active', on); o.setAttribute('aria-pressed', String(on)); });
    rows.forEach((r) => r.classList.toggle('is-dim', k !== 'all' && r.dataset.kind !== k));
    // schermlezers horen hoeveel regels er na het filteren uitgelicht zijn
    const status = track.querySelector<HTMLElement>('[data-track-status]');
    if (status) status.textContent = (status.dataset.template ?? '').replace('{n}', String(rows.filter((r) => !r.classList.contains('is-dim')).length)).replace('{total}', String(rows.length));
  }));
  const list = track.querySelector<HTMLElement>('.track__list')!;
  let ticking = false, near = false;
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) update(); }, { rootMargin: '20% 0px' }).observe(track);
  const update = () => {
    ticking = false;
    const r = list.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.6 - r.top) / Math.max(r.height, 1), 0), 1);
    list.style.setProperty('--tp', p.toFixed(3));
    rows.forEach((row) => row.classList.toggle('is-passed', row.getBoundingClientRect().top < innerHeight * 0.6));
  };
  addEventListener('scroll', () => { if (near && !ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
