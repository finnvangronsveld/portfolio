// Taalwissel zonder de pagina opnieuw te laden: de andere taal wordt opgehaald en enkel de woorden worden vervangen.
// Foto's, scrolpositie en alle toestand blijven staan, dus er is geen flits; de tekst vervaagt uit en weer in.
const root = document.documentElement;
const AREAS = ['[data-page]', '.menu', '.nav__mark', '.nav__burger'];
const ATTRS = ['href', 'hreflang', 'lang', 'aria-label', 'alt', 'title', 'data-open', 'data-close'];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function sync(a: Node, b: Node) {
  if (a.nodeType === 3 && b.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (!(a instanceof Element) || !(b instanceof Element) || a.tagName !== b.tagName) return;
  for (const n of ATTRS) { const v = b.getAttribute(n); if (v !== null && a.getAttribute(n) !== v) a.setAttribute(n, v); }
  const ca = Array.from(a.childNodes), cb = Array.from(b.childNodes);
  if (ca.length !== cb.length && !a.querySelector('a, button, img, [data-page]')) { a.innerHTML = b.innerHTML; return; } // bv. losse letters
  for (let i = 0; i < Math.min(ca.length, cb.length); i++) sync(ca[i], cb[i]);
}

let busy = false;
async function swap(href: string, push: boolean) {
  if (busy) return;
  busy = true;
  try {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('lang-out');
    const [html] = await Promise.all([fetch(href).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); }), wait(reduce ? 0 : 260)]);
    const doc = new DOMParser().parseFromString(html, 'text/html');
    for (const sel of AREAS) { const src = doc.querySelector(sel); if (src) document.querySelectorAll(sel).forEach((live) => sync(live, src)); }
    root.lang = doc.documentElement.lang;
    document.title = doc.title;
    const d = doc.querySelector('meta[name="description"]')?.getAttribute('content');
    if (d) document.querySelector('meta[name="description"]')?.setAttribute('content', d);
    if (push) history.pushState({}, '', href);
    requestAnimationFrame(() => root.classList.remove('lang-out'));
  } catch {
    sessionStorage.setItem('skip-intro', '1');
    location.href = href;
  }
  busy = false;
}

// Gekozen taal onthouden: `/` stuurt daarna naar die taal in plaats van naar de taal van de browser (server.mjs).
function remember(lang: string) {
  if (lang === 'nl' || lang === 'en') document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-lang-switch]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  remember(a.hreflang);
  void swap(a.href, true);
});
addEventListener('popstate', () => void swap(location.href, false));
