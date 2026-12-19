// Contactformulier (#contact). Zonder JS post het formulier gewoon naar FormSubmit; met JS blijft alles op de pagina:
// controleren per veld, een laadstatus (knop uitgeschakeld), en een bedankt- of foutmelding. Teksten staan in verborgen
// [data-msg]-spans, zodat de taalwissel (lang.ts) ze mee vertaalt.
const form = document.querySelector<HTMLFormElement>('[data-contact]');

if (form) {
  const msg = (k: string) => form.querySelector<HTMLElement>(`[data-msg="${k}"]`)?.textContent ?? '';
  const send = form.querySelector<HTMLButtonElement>('[data-send]')!;
  const label = form.querySelector<HTMLElement>('[data-send-label]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.field__input'));
  const MAIL = 'finnvangronsveld@gmail.com';

  const errorFor = (el: HTMLInputElement | HTMLTextAreaElement) => {
    if (el.validity.valueMissing || !el.value.trim()) return msg(el.name === 'name' ? 'errName' : el.name === 'email' ? 'errEmail' : 'errMessage');
    if (el.name === 'email' && el.validity.typeMismatch) return msg('errEmailBad');
    return '';
  };
  const show = (el: HTMLInputElement | HTMLTextAreaElement, text: string) => {
    const err = document.getElementById(`${el.id}-err`)!;
    err.textContent = text;
    err.hidden = !text;
    el.toggleAttribute('aria-invalid', !!text);
    el.closest('.field')?.classList.toggle('is-invalid', !!text);
  };
  const setStatus = (kind: '' | 'ok' | 'fail') => {
    status.className = `contact__status${kind ? ` is-${kind}` : ''}`;
    status.replaceChildren();
    if (kind === 'ok') status.textContent = msg('ok');
    if (kind === 'fail') {
      const a = document.createElement('a');
      a.href = `mailto:${MAIL}`;
      a.textContent = MAIL;
      status.append(`${msg('fail')} `, a);
    }
  };
  const setSending = (on: boolean) => {
    form.classList.toggle('is-sending', on);
    form.setAttribute('aria-busy', String(on));
    send.disabled = on;
    label.textContent = msg(on ? 'sending' : 'send');
  };

  // een veld dat al een fout toonde, wordt opnieuw nagekeken terwijl je typt; de rest pas bij verlaten of versturen
  for (const el of fields) {
    el.addEventListener('blur', () => { if (el.value) show(el, errorFor(el)); });
    el.addEventListener('input', () => { if (el.hasAttribute('aria-invalid')) show(el, errorFor(el)); if (status.className.includes('is-ok')) setStatus(''); });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.classList.contains('is-sending')) return;
    setStatus('');
    const bad = fields.filter((el) => { const t = errorFor(el); show(el, t); return !!t; });
    summary.hidden = bad.length === 0;
    if (bad.length) { bad[0].focus(); return; }

    setSending(true);
    try {
      // na 15 s geven we op: anders blijft de knop eeuwig "bezig" als de dienst niet antwoordt
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 15000);
      const res = await fetch(form.dataset.endpoint!, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form), signal: ctl.signal }).finally(() => clearTimeout(timer));
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || String(res.status));
      form.reset();
      setStatus('ok');
    } catch {
      setStatus('fail');
    } finally {
      setSending(false);
    }
  });
}
