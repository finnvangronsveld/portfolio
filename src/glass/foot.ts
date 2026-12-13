// Footer: mailadres kopiëren, de klok van Retie, en de naam als wateroppervlak dat opveert onder de cursor.
const end = document.querySelector<HTMLElement>('[data-end]');

if (end) {
  // kopiëren: de knop bestaat enkel met JS (zie site.css) en verdwijnt als het klembord niet beschikbaar is
  const copy = end.querySelector<HTMLButtonElement>('[data-copy]');
  if (copy) {
    if (!navigator.clipboard) copy.remove();
    let timer = 0;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copy.dataset.copy!); } catch { return; }
      copy.classList.add('is-done');
      copy.querySelector('.end__copy-b')?.setAttribute('role', 'status');
      clearTimeout(timer);
      timer = window.setTimeout(() => copy.classList.remove('is-done'), 2200);
    });
  }

  // klok: lokale tijd in België, de dubbele punt knippert (CSS)
  const clock = end.querySelector<HTMLElement>('[data-clock]');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('nl-BE', { timeZone: 'Europe/Brussels', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    let last = '';
    const tick = () => {
      const [h, m] = fmt.format(new Date()).split(':');
      const key = `${h}:${m}`;
      if (key === last && clock.childElementCount) return;
      last = key;
      clock.innerHTML = `${h}<span class="c">:</span>${m}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // golf: elke letter is een veer; de cursor trekt de letters in de buurt omhoog, loslaten laat ze na-deinen
  const name = end.querySelector<HTMLElement>('[data-wave]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (name) {
    const letters = Array.from(name.querySelectorAll<HTMLElement>('.w'));
    const pos = new Float32Array(letters.length), vel = new Float32Array(letters.length), goal = new Float32Array(letters.length);
    const reach = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--end-wave-reach')) || 1.6;
    let raf = 0, px = 0, py = 0, inside = false, prev = 0;

    const aim = () => {
      for (let i = 0; i < letters.length; i++) {
        if (!inside) { goal[i] = 0; continue; }
        const r = letters[i].getBoundingClientRect();
        const dx = (px - (r.left + r.width / 2)) / (r.width * reach);
        const dy = Math.max(0, Math.abs(py - (r.top + r.height / 2)) - r.height / 2) / r.height;
        goal[i] = Math.exp(-(dx * dx) - dy * dy * 4);
      }
    };
    const step = (now: number) => {
      const dt = Math.min((now - (prev || now)) / 1000, 1 / 30) || 1 / 60;
      prev = now;
      let moving = false;
      for (let i = 0; i < letters.length; i++) {
        const a = (goal[i] - pos[i]) * 170 - vel[i] * 11; // stijf en licht gedempt: een beetje na-deinen
        vel[i] += a * dt;
        pos[i] += vel[i] * dt;
        if (Math.abs(vel[i]) > 0.002 || Math.abs(goal[i] - pos[i]) > 0.002) moving = true;
        else pos[i] = goal[i];
        letters[i].style.setProperty('--lift', pos[i].toFixed(3));
      }
      raf = moving ? requestAnimationFrame(step) : 0;
      if (!moving) prev = 0;
    };
    const kick = () => { aim(); if (!raf) raf = requestAnimationFrame(step); };

    name.addEventListener('pointermove', (e) => {
      if (reduce.matches) return;
      px = e.clientX; py = e.clientY; inside = true;
      kick();
    }, { passive: true });
    name.addEventListener('pointerleave', () => { inside = false; kick(); });
    addEventListener('scroll', () => { if (inside) { inside = false; kick(); } }, { passive: true });
  }
}
