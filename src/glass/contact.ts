// Contactformulier met al zijn statussen: leeg, fout per veld (met samenvatting), bezig, verstuurd en mislukt.
// Met een formulierdienst (data-endpoint, uit PUBLIC_CONTACT_ENDPOINT bij de build) gaat het via fetch; zonder
// opent het mailprogramma met het bericht erin. Zonder JS verstuurt de browser het formulier zelf (action).
const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const fields = form.querySelector<HTMLFieldSetElement>('[data-fields]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const label = submit.querySelector<HTMLElement>('[data-label]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const endpoint = form.dataset.endpoint ?? '';
  const mail = form.dataset.mail ?? '';
  const el = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement;
  // teksten staan in de HTML (per taal) en wisselen mee met de taalknop
  const msg = (k: string) => form.querySelector<HTMLElement>(`[data-msgs] [data-msg="${k}"]`)?.textContent ?? '';
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const touched = new Set<string>();
  let state: { kind: 'idle' | 'ok' | 'fail' | 'offline' | 'timeout' | 'mailto'; } = { kind: 'idle' };

  const check = (n: string): string => {
    const v = el(n).value.trim();
    if (n === 'name') return v ? '' : 'name';
    if (n === 'email') return !v ? 'emailEmpty' : EMAIL.test(v) ? '' : 'emailBad';
    if (n === 'message') return v.length >= 10 ? '' : 'message';
    return '';
  };
  const show = (n: string, key: string) => {
    const input = el(n);
    const err = form.querySelector<HTMLElement>(`#${input.id}-err`)!;
    err.textContent = key ? msg(key) : '';
    input.toggleAttribute('aria-invalid', !!key);
    input.closest('.field')?.classList.toggle('is-error', !!key);
  };
  const NAMES = ['name', 'email', 'message'];

  // pas na het verlaten van een veld controleren; daarna ook tijdens het typen, zodat een fout meteen verdwijnt
  for (const n of NAMES) {
    el(n).addEventListener('blur', () => { if (el(n).value.trim()) touched.add(n); if (touched.has(n)) show(n, check(n)); });
    el(n).addEventListener('input', () => { if (touched.has(n)) show(n, check(n)); if (!summary.hidden && NAMES.every((m) => !check(m))) summary.hidden = true; });
  }

  const mailtoHref = () => {
    const body = `${el('message').value.trim()}\n\n${el('name').value.trim()} <${el('email').value.trim()}>\n${(el('topic') as unknown as HTMLSelectElement).value}`;
    return `mailto:${mail}?subject=${encodeURIComponent(msg('subject'))}&body=${encodeURIComponent(body)}`;
  };

  const render = () => {
    status.className = `contact__status is-${state.kind}`;
    status.textContent = '';
    if (state.kind === 'idle') return;
    const p = document.createElement('p');
    p.textContent = msg(state.kind);
    status.append(p);
    // weg terug bij een fout: het bericht staat er nog en kan ook via het mailprogramma
    if (state.kind === 'fail' || state.kind === 'timeout') {
      const a = document.createElement('a');
      a.className = 'contact__alt'; a.href = mailtoHref(); a.textContent = msg('openMail');
      status.append(a);
    }
  };
  // de melding in beeld brengen (op gsm staat ze onder de knop) en de focus erop zetten voor schermlezers
  const announce = () => {
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const busy = (on: boolean) => {
    fields.disabled = on; submit.disabled = on;
    form.toggleAttribute('aria-busy', on);
    form.classList.toggle('is-busy', on);
    label.textContent = msg(on ? 'sending' : 'send');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    NAMES.forEach((n) => touched.add(n));
    const bad = NAMES.map((n) => [n, check(n)] as const).filter(([, k]) => k);
    NAMES.forEach((n) => show(n, check(n)));
    state = { kind: 'idle' }; render();
    if (bad.length) {
      summary.textContent = msg('summary'); summary.hidden = false;
      el(bad[0][0]).focus();
      return;
    }
    summary.hidden = true;
    if (el('_gotcha').value) return; // spam: niets doen

    if (!endpoint) {
      location.href = mailtoHref();
      state = { kind: 'mailto' }; render();
      return;
    }
    if (!navigator.onLine) { state = { kind: 'offline' }; render(); announce(); return; }

    const data = new FormData(form); // voor busy(): uitgeschakelde velden zitten niet in FormData
    busy(true);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctrl.signal });
      state = { kind: r.ok ? 'ok' : 'fail' };
      if (r.ok) { form.reset(); touched.clear(); }
    } catch (err) {
      state = { kind: (err as Error).name === 'AbortError' ? 'timeout' : navigator.onLine ? 'fail' : 'offline' };
    } finally {
      clearTimeout(timer);
      busy(false);
      render();
      announce();
    }
  });

  // na een taalwissel: melding, foutteksten en knop opnieuw in de nieuwe taal
  document.addEventListener('lang:swapped', () => {
    render();
    label.textContent = msg(form.classList.contains('is-busy') ? 'sending' : 'send');
    NAMES.forEach((n) => { if (form.querySelector(`#${el(n).id}-err`)?.textContent) show(n, check(n)); });
    if (!summary.hidden) summary.textContent = msg('summary');
  });
}
