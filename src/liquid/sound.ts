// Geluid van het wezen. Bestaande samples (zie CREDITS.md), nooit zelf gesynthetiseerd.
// Ontbreekt een bestand, dan blijft dat geluid gewoon stil.
const FILES = {
  wrap: '/sounds/wrap.mp3',     // zacht blub als het water iets omhult
  press: '/sounds/press.mp3',   // plop bij een klik
  splash: '/sounds/splash.mp3', // spatje bij een klik naast alles
  reveal: '/sounds/reveal.mp3', // druppel als een foto verschijnt
  flood: '/sounds/flood.mp3',   // golf bij een taal- of paginawissel
  morph: '/sounds/morph.mp3',   // verandering van stof
} as const;

export type SoundName = keyof typeof FILES;
const KEY = 'liquid-sound';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const buffers = new Map<SoundName, AudioBuffer>();
let loading = false;
let on = false;

export function soundEnabled() { return on; }
export function soundPreference() { return localStorage.getItem(KEY) === 'on'; }

async function load() {
  if (loading || !ctx) return;
  loading = true;
  await Promise.all((Object.keys(FILES) as SoundName[]).map(async (name) => {
    try {
      const res = await fetch(FILES[name]);
      if (!res.ok || !(res.headers.get('content-type') ?? '').startsWith('audio')) return;
      buffers.set(name, await ctx!.decodeAudioData(await res.arrayBuffer()));
    } catch { /* geen bestand: stil */ }
  }));
}

/** Moet uit een klik of toets komen (autoplay-regels van de browser). */
export function setSound(enabled: boolean) {
  on = enabled;
  localStorage.setItem(KEY, enabled ? 'on' : 'off');
  if (!enabled) { void ctx?.suspend(); return; }
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  void ctx.resume();
  void load();
}

/** intensity 0..1 bepaalt volume; rate verschuift de toonhoogte lichtjes zodat geen twee druppels gelijk klinken. */
export function play(name: SoundName, intensity = 0.6, rate = 1) {
  if (!on || !ctx || !master) return;
  const buf = buffers.get(name);
  if (!buf) return;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = rate * (0.94 + Math.random() * 0.12);
  const g = ctx.createGain();
  g.gain.value = Math.min(1, 0.25 + intensity * 0.75);
  src.connect(g).connect(master);
  src.start();
}
