/* Culinary portfolio — renders content.js and runs the in-page editor.
   You shouldn't need to touch this file; your words live in content.js. */
{
const ELS = [
  { id: 'salt', name: 'Salt' }, { id: 'fat', name: 'Fat' },
  { id: 'acid', name: 'Acid' }, { id: 'heat', name: 'Heat' }
];
const EL = id => ELS.find(e => e.id === id);
const KEY = 'sfah-draft-v2', OLDKEY = 'sfah-draft-v1', CK = 'sfah-checks-v1';
const DEF_COLORS = { salt: '#245a8b', fat: '#e6a812', acid: '#b9c722', heat: '#d03e1c' };
const FONTS = {
  classic: { label: 'Classic', h: 'Young Serif', b: 'Figtree', q: 'family=Young+Serif&family=Figtree:wght@400;500;600;700' },
  editorial: { label: 'Editorial', h: 'Fraunces', b: 'Work Sans', q: 'family=Fraunces:opsz,wght@9..144,500&family=Work+Sans:wght@400;500;600;700' },
  playful: { label: 'Playful', h: 'Shrikhand', b: 'Nunito', q: 'family=Shrikhand&family=Nunito:wght@400;600;700' },
  handwritten: { label: 'Handwritten', h: 'Caveat', b: 'Nunito', q: 'family=Caveat:wght@700&family=Nunito:wght@400;600;700' },
  bold: { label: 'Bold', h: 'Archivo Black', b: 'Archivo', q: 'family=Archivo+Black&family=Archivo:wght@400;500;600;700' },
  brigade: { label: 'Condensed', h: 'Anton', b: 'DM Sans', q: 'family=Anton&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700' },
  supper: { label: 'Elegant', h: 'Crimson Text', b: 'Source Sans 3', q: 'family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Source+Sans+3:wght@400;500;600;700' },
  test: { label: 'Slab', h: 'Bitter', b: 'DM Sans', q: 'family=Bitter:wght@500;700&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700' }
};
/* Whole-site looks: each sets colors, fonts, background and frames, plus layout details in index.html */
const LOOKS = {
  binder: { label: 'Binder', note: 'Bold color blocks and a friendly serif', theme: { salt: '#245a8b', fat: '#e6a812', acid: '#b9c722', heat: '#d03e1c', bg: '', pattern: 'none', font: 'classic', photo: 'rounded' } },
  brigade: { label: 'Brigade', note: 'Chef’s whites and kitchen tickets: crisp, condensed, square', theme: { salt: '#2f5577', fat: '#b07a12', acid: '#6c7a10', heat: '#b3341b', bg: '', pattern: 'none', font: 'brigade', photo: 'square' } },
  supper: { label: 'Supper club', note: 'An evening menu: deep aubergine, italic serif, centered', theme: { salt: '#7ea6d6', fat: '#e3b453', acid: '#cdd65a', heat: '#ec6f52', bg: '#2a1f2d', pattern: 'none', font: 'supper', photo: 'rounded' } },
  testkitchen: { label: 'Test kitchen', note: 'A cook’s notebook: graph paper, slab serif, highlighter', theme: { salt: '#3f7cc0', fat: '#f0b62b', acid: '#b3cc2c', heat: '#e2553e', bg: '', pattern: 'graph', font: 'test', photo: 'polaroid' } }
};
const UNIT_PAGES = { salt: 'testkitchen', fat: 'testkitchen', acid: 'testkitchen', heat: 'testkitchen' };
const BLOCKS = [['text', 'Text'], ['quote', 'Quote'], ['photoText', 'Photo + text'], ['columns', 'Columns'], ['slides', 'Slideshow'], ['beforeAfter', 'Before / after'], ['image', 'Image or GIF'], ['video', 'Video'], ['embed', 'Google embed'], ['list', 'Cards list']];
const BGS = [['auto', 'Default'], ['plain', 'Page'], ['soft', 'Soft gray'], ['tint', 'Unit tint'], ['unit', 'Unit color'], ['salt', 'Salt color'], ['fat', 'Fat color'], ['acid', 'Acid color'], ['heat', 'Heat color'], ['ink', 'Ink'], ['dark', 'Dark'], ['color', 'My color'], ['image', 'Image or GIF']];
const ACADEMIC = ['Test scores', 'Projects & assignments', 'Videos, notes & presentations', 'Achievements & awards'];
const CAREER = ['Resume & post-secondary plans', 'Industry certifications', 'Acceptances, internships & job shadowing', 'Jobs & community service', 'Awards, scholarships & test scores'];
const SECS = {
  recipe: ['intro', 'hero', 'why', 'key', 'process', 'points', 'card', 'video', 'variations', 'extras', 'closing'],
  unit: ['recipe', 'classwork', 'reflection'],
  about: ['hero', 'quote', 'cards', 'story'],
  list: ['head'],
  menu: ['head', 'board', 'gallery']
};
const REQUIRED = ['intro', 'hero', 'why', 'key', 'process', 'card', 'video', 'variations', 'extras', 'closing'];
const SEC_LABEL = (sec, el) => ({
  intro: 'Title, credibility & hook', hero: el ? 'Hero photo' : 'Intro & photo', why: 'Why I made it', key: 'Key ingredients',
  process: 'Step-by-step photos', points: `Where ${el ? el.name.toLowerCase() : 'it'} enters`, card: 'Recipe card', video: 'Video',
  variations: 'Variations', extras: 'Extras', closing: 'Closing line', recipe: 'Recipes', classwork: 'Classwork', reflection: 'Reflection',
  quote: 'Quote', cards: 'Unit cards', story: 'My story', head: 'Page title', board: 'Menu board', gallery: 'Photo gallery'
}[sec] || sec);

/* ---------- helpers ---------- */
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = v => String(v ?? '').replace(/<br\s*\/?>|<\/(div|p)>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ').replace(/&[#\w]+;/g, 'x');
const has = v => /\S/.test(plain(v));
const words = s => (plain(s).match(/\S+/g) || []).length;
const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const hex = v => (/^#[0-9a-f]{6}$/i.test(String(v || '').trim()) ? String(v).trim() : '');
const safeUrl = u => (/^\s*(javascript|data|vbscript):/i.test(u) ? '#' : u);
const isVid = v => /\.(mp4|m4v|mov|webm)(\?|#|$)/i.test(v);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const sess = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
const CE = (() => { try { const d = document.createElement('div'); d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; } catch (e) { return 'true'; } })();
function onColor(c) {
  const h = hex(c); if (!h) return '#fff';
  const ch = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2] > 0.33 ? '#1c1a17' : '#fff';
}

/* ---------- rich text (bold, italic, underline, links, color, size) ---------- */
const SIZES = { 1: 't-xs', 2: 't-sm', 4: 't-md', 5: 't-lg', 6: 't-xl', 7: 't-xl' };
const okColor = c => /^#[0-9a-f]{3,8}$/i.test(c) || /^rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(,\s*[\d.]+\s*)?\)$/i.test(c);
function sanitize(html) {
  const t = document.createElement('template');
  t.innerHTML = String(html ?? '');
  const walk = node => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) continue;
      if (n.nodeType !== 1) { n.remove(); continue; }
      const tag = n.tagName;
      if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|TEMPLATE|SVG|MATH|IMG|VIDEO|AUDIO|INPUT|BUTTON|SELECT|TEXTAREA|FORM|LINK|META)$/.test(tag)) { n.remove(); continue; }
      walk(n);
      let k = null;
      if (tag === 'B' || tag === 'STRONG') k = document.createElement('b');
      else if (tag === 'I' || tag === 'EM') k = document.createElement('i');
      else if (tag === 'U') k = document.createElement('u');
      else if (tag === 'BR') { n.replaceWith(document.createElement('br')); continue; }
      else if (tag === 'DIV' || tag === 'P') k = document.createElement('div');
      else if (tag === 'A') {
        const h = (n.getAttribute('href') || '').trim();
        if (h && !/^\s*(javascript|data|vbscript):/i.test(h)) { k = document.createElement('a'); k.setAttribute('href', h); k.setAttribute('target', '_blank'); k.setAttribute('rel', 'noopener'); }
      } else if (tag === 'FONT' || tag === 'SPAN') {
        k = document.createElement('span');
        const c = (n.getAttribute('color') || (n.style && n.style.color) || '').trim();
        if (c && okColor(c)) k.style.color = c;
        const sz = n.getAttribute('size') || ((n.className || '').match(/t-(xs|sm|md|lg|xl)/) || [])[0];
        const cls = SIZES[sz] || (/^t-/.test(sz || '') ? sz : '');
        if (cls) k.className = cls;
        if (!k.getAttribute('style') && !k.className) k = null;
      }
      if (k) { while (n.firstChild) k.appendChild(n.firstChild); n.replaceWith(k); }
      else n.replaceWith(...n.childNodes);
    }
  };
  walk(t.content);
  return t.innerHTML;
}
const richHTML = v => (/<[a-z!/]/i.test(String(v ?? '')) ? sanitize(v) : esc(v));

/* ---------- data shape ---------- */
const NEW = {
  ingredients: () => '',
  group: () => ({ group: '' }),
  steps: () => ({ action: '', heat: '', time: '', cue: '', temp: '', point: false }),
  process: () => ({ media: '', text: '', cue: '', point: false }),
  keyIngredients: () => ({ item: '', why: '', source: '', swap: '' }),
  elementPoints: () => ({ where: '', why: '' }),
  variations: () => ({ title: '', text: '' }),
  classwork: () => ({ media: '', title: '', text: '' }),
  slides: () => ({ media: '', title: '', text: '' }),
  items: () => ({ title: '', text: '', media: '', link: '' }),
  cols: () => ({ media: '', heading: '', text: '' }),
  recipes: () => newRecipe()
};
const secItem = sec => ({ sec, hidden: false, bg: 'auto', color: '#f4d35e', bgImage: '' });
const newBlock = (type = 'text') => ({
  type, bg: 'auto', color: '#f4d35e', bgImage: '', heading: '', text: '', media: '', media2: '',
  caption: '', by: '', flip: false, size: 'medium', split: 'half', count: 2, url: '', ratio: 'wide',
  slides: type === 'slides' ? [NEW.slides(), NEW.slides()] : [],
  cols: type === 'columns' ? [NEW.cols(), NEW.cols(), NEW.cols()] : [],
  items: type === 'list' ? [NEW.items()] : []
});
const newRecipe = () => ({
  title: '', description: '', heroPhoto: '', heroAlt: '', heroCaption: '',
  trust: '', hook: '', whyMade: '', headings: {},
  keyIngredients: [NEW.keyIngredients()], process: [NEW.process()], elementPoints: [NEW.elementPoints()],
  yield: '', portion: '', prepTime: '', cookTime: '', totalTime: '', leadTime: '',
  ingredients: [''], steps: [NEW.steps()], notes: '', storage: '', allergens: '', map: '',
  video: { src: '', caption: '' }, variations: [NEW.variations(), NEW.variations()],
  mistakes: '', scaling: '', pairings: '', closing: '', layout: SECS.recipe.map(secItem)
});
const newUnit = () => ({
  title: '', quote: '', quoteBy: '', intro: '', heroBg: '', sticker: '', headings: {},
  recipes: [newRecipe(), newRecipe()], classIntro: '', classwork: [NEW.classwork()], reflection: '', layout: SECS.unit.map(secItem)
});
const listPage = heads => ({ title: '', intro: '', layout: [secItem('head'), ...heads.map(h => Object.assign(newBlock('list'), { heading: h }))] });
const baseTheme = () => Object.assign({ look: 'brigade', bgImage: '', pages: Object.assign({}, UNIT_PAGES) }, LOOKS.brigade.theme);
const ROOT = () => ({
  theme: baseTheme(),
  site: { cookName: '', subtitle: '' },
  about: { photo: '', photoAlt: '', sticker: '', tagline: '', quote: '', quoteBy: '', bio: '', hobbies: '', goals: '', certifications: '', contact: '', headings: {}, layout: SECS.about.map(secItem) },
  academic: listPage(ACADEMIC),
  units: {},
  career: listPage(CAREER),
  menu: { name: '', intro: '', headings: {}, layout: SECS.menu.map(secItem) }
});
function fill(o, d) {
  for (const k in d) {
    if (o[k] === undefined || o[k] === null) o[k] = clone(d[k]);
    else if (k !== 'pages' && obj(d[k]) === d[k] && obj(o[k]) === o[k]) fill(o[k], d[k]);
  }
  return o;
}
const list = (a, make, min = 1) => { a = Array.isArray(a) ? a : []; while (a.length < min) a.push(make()); return a; };
const items = (a, make, min = 1) => list(a, make, min).map(x => fill(obj(x), make()));
function normBlock(b) {
  b = obj(b);
  if (b.type === 'list' && !Array.isArray(b.items)) b.items = [];
  b = fill(b, newBlock(BLOCKS.some(x => x[0] === b.type) ? b.type : 'text'));
  if (!BLOCKS.some(x => x[0] === b.type)) b.type = 'text';
  b.slides = items(b.slides, NEW.slides, b.type === 'slides' ? 1 : 0);
  b.cols = items(b.cols, NEW.cols, b.type === 'columns' ? 3 : 0);
  b.items = items(b.items, NEW.items, b.type === 'list' ? 1 : 0);
  return b;
}
function normLayout(layout, secs, legacy = [], before = null) {
  let L;
  if (Array.isArray(layout)) L = layout.map(obj);
  else {
    L = secs.map(secItem);
    if (legacy.length) { const at = before ? L.findIndex(x => x.sec === before) : -1; L.splice(at < 0 ? L.length : at, 0, ...legacy); }
  }
  const seen = new Set();
  L = L.filter(x => {
    if (x.sec) { if (!secs.includes(x.sec) || seen.has(x.sec)) return false; seen.add(x.sec); return true; }
    return !!x.type;
  });
  for (const s of secs) if (!seen.has(s)) L.push(secItem(s));
  return L.map(x => (x.sec ? fill(x, secItem(x.sec)) : normBlock(x)));
}
function migrate(s) {
  const units = {};
  for (const e of ELS) {
    const r = Object.assign({}, obj(s.recipes[e.id]));
    if (typeof r.variations === 'string') r.variations = [{ title: '', text: r.variations }, NEW.variations()];
    if (r.pointsHeading) r.headings = { points: r.pointsHeading };
    delete r.pointsHeading;
    units[e.id] = { recipes: [r, newRecipe()] };
  }
  s.units = units; delete s.recipes;
  return s;
}
function normalize(s) {
  s = obj(s);
  if (s.recipes && !s.units) migrate(s);
  if (s.theme && !s.theme.pages) s.theme.pages = {};
  if (s.theme && !s.theme.look) s.theme.look = 'binder';
  for (const [k, heads] of [['academic', ACADEMIC], ['career', CAREER]]) {
    const P = s[k];
    if (P && !Array.isArray(P.layout)) {
      const secs = Array.isArray(P.sections) ? P.sections : heads.map(h => ({ heading: h }));
      const legacy = secs.map(x => Object.assign(newBlock('list'), { heading: x.heading || '', text: x.text || '', items: Array.isArray(x.items) ? x.items : [] }))
        .concat(Array.isArray(P.blocks) ? P.blocks : []);
      P.layout = normLayout(undefined, SECS.list, legacy);
      delete P.sections; delete P.blocks;
    }
  }
  for (const k of ['about', 'menu']) {
    const P = s[k];
    if (P && !Array.isArray(P.layout)) { P.layout = normLayout(undefined, SECS[k], Array.isArray(P.blocks) ? P.blocks : []); delete P.blocks; }
  }
  fill(s, ROOT());
  for (const e of ELS) {
    const u = s.units[e.id] = obj(s.units[e.id]);
    if (!Array.isArray(u.layout)) { u.layout = normLayout(undefined, SECS.unit, Array.isArray(u.blocks) ? u.blocks : []); delete u.blocks; }
    fill(u, newUnit());
    u.recipes = list(u.recipes, newRecipe).map(r => {
      r = obj(r);
      if (!Array.isArray(r.layout)) { r.layout = normLayout(undefined, SECS.recipe, Array.isArray(r.blocks) ? r.blocks : [], 'closing'); delete r.blocks; }
      r = fill(r, newRecipe());
      r.steps = list(r.steps, NEW.steps).map(x => fill(typeof x === 'string' ? { action: x } : obj(x), NEW.steps()));
      r.ingredients = list(r.ingredients, NEW.ingredients).map(x => (x && typeof x === 'object' && 'group' in x ? { group: String(x.group ?? '') } : String(x ?? '')));
      r.process = items(r.process, NEW.process);
      r.keyIngredients = items(r.keyIngredients, NEW.keyIngredients);
      r.elementPoints = items(r.elementPoints, NEW.elementPoints);
      r.variations = items(r.variations, NEW.variations);
      r.layout = normLayout(r.layout, SECS.recipe);
      return r;
    });
    u.classwork = items(u.classwork, NEW.classwork);
    u.layout = normLayout(u.layout, SECS.unit);
  }
  s.about.layout = normLayout(s.about.layout, SECS.about);
  s.menu.layout = normLayout(s.menu.layout, SECS.menu);
  s.academic.layout = normLayout(s.academic.layout, SECS.list);
  s.career.layout = normLayout(s.career.layout, SECS.list);
  return s;
}

/* ---------- state ---------- */
const base = normalize(clone(window.PORTFOLIO || {}));
let state = null, draft = false;
for (const k of [KEY, OLDKEY]) {
  if (state) break;
  try { const d = store.get(k); if (d) { state = normalize(JSON.parse(d)); draft = true; } } catch (e) { state = null; }
}
if (!state) state = clone(base);
let editing = sess.get('sfah-edit') === '1';
let drawer = null; // 'checks' | 'style' | null
let insertAt = null; // { list, at }
let checks = {}; try { checks = obj(JSON.parse(store.get(CK) || '{}')); } catch (e) { checks = {}; }
const blobs = {};
const app = document.getElementById('app');
const get = p => p.split('.').reduce((o, k) => (o == null ? o : o[k]), state);
function set(p, v) { const ks = p.split('.'); const last = ks.pop(); const o = ks.reduce((o, k) => o[k], state); o[last] = v; }
const cssUrl = v => `url("${String(blobs[v] || v).replace(/["\\\n\r]/g, '')}")`;

/* ---------- theme ---------- */
const loaded = { classic: 1 };
function loadFonts(keys) {
  for (const k of keys) {
    if (loaded[k] || !FONTS[k]) continue;
    loaded[k] = 1;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?${FONTS[k].q}&display=swap`;
    document.head.appendChild(l);
  }
}
function pageLook(page) {
  const t = state.theme, pl = t.pages && t.pages[page];
  return pl && LOOKS[pl] && pl !== t.look ? pl : null;
}
function applyTheme() {
  const t = state.theme, R = document.documentElement.style, page = route().page;
  const over = pageLook(page);
  const src = over ? Object.assign({}, t, (({ bg, pattern, font, photo }) => ({ bg, pattern, font, photo }))(LOOKS[over].theme)) : t;
  for (const e of ELS) { const c = hex(t[e.id]) || DEF_COLORS[e.id]; R.setProperty('--' + e.id, c); R.setProperty('--' + e.id + '-on', onColor(c)); }
  if (hex(src.bg)) {
    const dark = onColor(src.bg) === '#fff';
    R.setProperty('--bg', src.bg); R.setProperty('--ink', dark ? '#f1eee8' : '#1c1a17'); R.setProperty('color-scheme', dark ? 'dark' : 'light');
  } else { R.removeProperty('--bg'); R.removeProperty('--ink'); R.removeProperty('color-scheme'); }
  const f = FONTS[src.font] || FONTS.classic;
  loadFonts([src.font]);
  R.setProperty('--fh', `"${f.h}", Georgia, serif`); R.setProperty('--fb', `"${f.b}", system-ui, sans-serif`);
  document.body.dataset.pattern = src.pattern === 'image' && !has(t.bgImage) ? 'none' : src.pattern;
  document.body.dataset.photo = src.photo;
  document.body.dataset.look = over || (LOOKS[t.look] ? t.look : 'binder');
  if (has(t.bgImage)) R.setProperty('--pageimg', cssUrl(t.bgImage)); else R.removeProperty('--pageimg');
}

/* ---------- drawings ---------- */
function cube(x, y, s) {
  const h = s / 2;
  return `<polygon class="a-l" points="${x - s},${y} ${x},${y + h} ${x},${y + h + s} ${x - s},${y + s}"/>` +
    `<polygon class="a-c" points="${x},${y + h} ${x + s},${y} ${x + s},${y + s} ${x},${y + h + s}"/>` +
    `<polygon class="a-w" points="${x},${y - h} ${x + s},${y} ${x},${y + h} ${x - s},${y}"/>`;
}
const ART = {
  salt: `<ellipse class="a-sh" cx="100" cy="172" rx="78" ry="11"/>${cube(68, 118, 30)}${cube(134, 128, 24)}${cube(102, 88, 28)}`,
  fat: `<ellipse class="a-sh" cx="100" cy="182" rx="56" ry="9"/><path class="a-c" d="M100 22C128 70 152 98 152 128a52 52 0 0 1-104 0C48 98 72 70 100 22Z"/><ellipse class="a-hl" cx="78" cy="122" rx="10" ry="20" transform="rotate(18 78 122)"/><path class="a-sh" d="M152 128a52 52 0 0 1-70 49c34-4 56-28 58-64 6 5 12 9 12 15Z"/>`,
  acid: `<ellipse class="a-sh" cx="100" cy="180" rx="66" ry="10"/><circle class="a-c" cx="100" cy="102" r="66"/><circle class="a-w" cx="100" cy="102" r="57"/><circle class="a-c2" cx="100" cy="102" r="51"/>${[0, 45, 90, 135].map(a => `<line class="a-s" x1="100" y1="51" x2="100" y2="153" transform="rotate(${a} 100 102)"/>`).join('')}<circle class="a-w" cx="100" cy="102" r="6"/>`,
  heat: `<ellipse class="a-sh" cx="100" cy="184" rx="58" ry="9"/><path class="a-c" d="M100 18c22 40 52 62 50 110a50 50 0 0 1-100 0c-2-30 18-48 28-72 8 16 14 20 22 22C102 60 98 40 100 18Z"/><path class="a-y" d="M100 86c14 22 28 32 26 52a26 26 0 0 1-52 0c0-20 14-30 26-52Z"/><path class="a-hl" d="M66 118c-2 18 4 30 12 38-14-4-22-18-20-32 2-6 6-8 8-6Z"/>`
};
const art = (id, cls = 'art') => `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true"><style>.a-c{fill:var(--c)}.a-c2{fill:var(--c);opacity:.6}.a-w{fill:#fff}.a-l{fill:#dbe4ec}.a-sh{fill:#000;opacity:.12}.a-hl{fill:#fff;opacity:.5}.a-y{fill:#ffcf3f}.a-s{stroke:#fff;stroke-width:3;stroke-linecap:round}</style>${ART[id] || ''}</svg>`;
const icon = id => art(id, 'ico-art');

/* ---------- field builders ---------- */
function F(path, tag, ph, cls = '', opt = {}) {
  const v = get(path) || '';
  if (!editing && !has(v) && opt.optional) return '';
  const rich = !!opt.multi;
  if (rich && tag === 'p') { tag = 'div'; cls += ' para'; }
  const ce = editing ? ` contenteditable="${rich ? 'true' : CE}" spellcheck="true"` : '';
  return `<${tag} class="f ${cls}" data-k="${esc(path)}" data-ph="${esc(ph)}"${rich ? ' data-multi="1" data-rich="1"' : ''}${ce}>${rich ? richHTML(v) : esc(v)}</${tag}>`;
}
function HD(path, def, tag = 'h2', cls = '') {
  const v = get(path) || '', text = has(v) ? v : def;
  if (!editing) return `<${tag}${cls ? ` class="${cls}"` : ''}>${esc(text)}</${tag}>`;
  return `<${tag} class="f ${cls}" data-k="${esc(path)}" data-def="${esc(def)}" data-ph="${esc(def)}" contenteditable="${CE}" title="Heading: click to rename">${esc(text)}</${tag}>`;
}
function rowCtl(listPath, i, n, what) {
  return `<div class="rc">
    <button type="button" data-act="up" data-list="${listPath}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move ${what} up">↑</button>
    <button type="button" data-act="down" data-list="${listPath}" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="Move ${what} down">↓</button>
    <button type="button" data-act="del" data-list="${listPath}" data-i="${i}" aria-label="Remove ${what}">×</button></div>`;
}
const addBtn = (listPath, label, kind = '') => (editing ? `<button type="button" class="add" data-act="add" data-list="${listPath}"${kind ? ` data-kind="${kind}"` : ''}>+ ${esc(label)}</button>` : '');

function mediaView(v, alt = '') {
  const src = blobs[v] || v;
  const yt = v.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
  if (yt) return `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(alt || 'Video')}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  const gd = v.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (gd) return `<iframe src="https://drive.google.com/file/d/${gd[1]}/preview" title="${esc(alt || 'Video')}" allow="fullscreen" allowfullscreen></iframe>`;
  if (isVid(v)) return `<video src="${esc(src)}" controls playsinline preload="metadata"></video>`;
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
}
function mediaCtl(path, o = {}) {
  const acc = o.accept === 'image' ? 'image/*' : o.accept === 'video' ? 'video/*' : 'image/*,video/*';
  const v = get(path) || '';
  return `<div class="mctl"><label class="btn">${esc(o.btn || 'Choose file')}<input type="file" accept="${acc}" data-media="${esc(path)}"></label>` +
    `<input type="text" data-path="${esc(path)}" value="${esc(v)}" placeholder="${esc(o.ph || 'media/file.jpg, .gif, .mp4 or a link')}" aria-label="File path or link">` +
    (o.alt ? `<input type="text" data-path="${esc(o.alt)}" value="${esc(get(o.alt) || '')}" placeholder="Describe the photo (for screen readers)" aria-label="Photo description">` : '') + `</div>`;
}
function MS(path, o = {}) {
  const v = get(path) || '';
  if (!editing && !has(v) && o.optional) return '';
  const inner = has(v) ? mediaView(v, o.alt ? get(o.alt) || '' : '')
    : o.el ? art(o.el, 'art big') : `<span class="phl">${esc(o.label || 'Photo or GIF')}</span>`;
  const frame = `<div class="pic ${o.cls || ''}${has(v) && isVid(v) ? ' isvid' : ''}">${inner}</div>`;
  return editing && !o.noCtl ? frame + mediaCtl(path, o) : frame;
}
const stickerImg = v => (has(v) ? `<img class="sticker" src="${esc(blobs[v] || v)}" alt="">` : '');

function slideshow(listPath, o = {}) {
  const arr = get(listPath), n = arr.length, proc = !!o.proc;
  const slides = arr.map((s, i) => {
    const p = `${listPath}.${i}`;
    return `<article class="slide" aria-roledescription="slide" aria-label="${i + 1} of ${n}">
      <div>${MS(p + '.media', { label: proc ? 'Photo or clip of this step' : 'Photo, GIF or clip', btn: 'Choose photo or clip' })}</div>
      <div>
        <p class="count">${proc ? 'Step ' : ''}${i + 1} of ${n}${!editing && proc && s.point ? `<span class="badge">${esc(o.name)} point</span>` : ''}</p>
        ${proc ? F(p + '.text', 'p', 'What to do in this step', 'slt', { multi: 1 })
          : F(p + '.title', 'h3', 'Title (optional)', '', { optional: 1 }) + F(p + '.text', 'p', 'Caption or note', 'slt', { multi: 1, optional: 1 })}
        ${proc && (editing || has(s.cue)) ? `<div class="cues"><div class="cue"><span class="cl">What to look for</span>${F(p + '.cue', 'span', 'The cue: color, sound, texture or temperature')}</div></div>` : ''}
        ${proc && editing ? `<label class="tog"><input type="checkbox" data-bool="${p}.point"${s.point ? ' checked' : ''}> ${esc(o.name)} point in this step</label>` : ''}
        ${editing ? rowCtl(listPath, i, n, 'slide') : ''}
      </div></article>`;
  }).join('');
  return `<div class="ss">
    <div class="ss-track" tabindex="0" aria-label="Slideshow, use arrow keys">${slides}</div>
    ${!editing && n > 1 ? `<div class="ss-nav"><button type="button" data-ss="-1" aria-label="Previous slide">←</button><span class="ss-pos">1 / ${n}</span><button type="button" data-ss="1" aria-label="Next slide">→</button></div>` : ''}
    ${addBtn(listPath, o.addLabel || 'Add slide')}
  </div>`;
}
function entryHTML(listPath, j, n) {
  const p = `${listPath}.${j}`, it = get(p);
  return `<article class="entry">${MS(p + '.media', { optional: 1, label: 'Photo, GIF or clip (optional)' })}<div class="body">
    ${F(p + '.title', 'h3', 'Title')}${F(p + '.text', 'p', 'Details: date, score, what it was', '', { multi: 1 })}
    ${has(it.link) && !editing ? `<a class="elink" href="${esc(safeUrl(it.link))}" target="_blank" rel="noopener">Open</a>` : ''}
    ${editing ? `<input type="text" data-path="${p}.link" value="${esc(it.link)}" placeholder="Link (resume, certificate, Drive…) optional" aria-label="Link">${rowCtl(listPath, j, n, 'item')}` : ''}
  </div></article>`;
}
function embedUrl(u) {
  u = String(u || '').trim(); if (!/^https:\/\//i.test(u)) return '';
  let m;
  if ((m = u.match(/docs\.google\.com\/presentation\/d\/(e\/)?([\w-]+)/))) return m[1] ? u.replace(/\/pub(\?|$)/, '/embed$1') : `https://docs.google.com/presentation/d/${m[2]}/embed?start=false&loop=false`;
  if ((m = u.match(/docs\.google\.com\/document\/d\/(e\/)?([\w-]+)/))) return m[1] ? u : `https://docs.google.com/document/d/${m[2]}/preview`;
  if ((m = u.match(/docs\.google\.com\/spreadsheets\/d\/(e\/)?([\w-]+)/))) return m[1] ? u : `https://docs.google.com/spreadsheets/d/${m[2]}/preview`;
  if ((m = u.match(/docs\.google\.com\/forms\/d\/e\/([\w-]+)/))) return `https://docs.google.com/forms/d/e/${m[1]}/viewform?embedded=true`;
  if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return `https://drive.google.com/file/d/${m[1]}/preview`;
  if ((m = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/))) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
  if ((m = u.match(/canva\.com\/design\/([\w-]+)\/([\w-]+)/))) return `https://www.canva.com/design/${m[1]}/${m[2]}/view?embed`;
  return '';
}
const EMBED_NAME = u => (/presentation/.test(u) ? 'Google Slides' : /document/.test(u) ? 'Google Doc' : /spreadsheets/.test(u) ? 'Google Sheet' : /forms/.test(u) ? 'Google Form' : /drive\.google/.test(u) ? 'Google Drive file' : /youtu/.test(u) ? 'YouTube video' : /canva/.test(u) ? 'Canva design' : 'link');

/* ---------- routes ---------- */
const NAV = [['about', 'About me'], ['academic', 'Academic'], ...ELS.map(e => [e.id, e.name]), ['career', 'Career'], ['menu', 'My menu']];
const recipeHash = (uid, i) => (i ? `${uid}-${i + 1}` : uid);
function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^(salt|fat|acid|heat)(?:-(\d+))?$/);
  if (m) { const n = state.units[m[1]].recipes.length; let i = m[2] ? +m[2] - 1 : 0; if (i < 0 || i >= n) i = 0; return { page: m[1], unit: m[1], ri: i }; }
  return { page: ['academic', 'career', 'menu'].includes(h) ? h : 'about' };
}
function header(rt) {
  return `<header class="top">
    <a class="brand" href="#about">${esc(state.site.cookName) || 'My portfolio'}</a>
    <nav class="tabs" aria-label="Pages">${NAV.map(([id, name]) => {
      const el = EL(id);
      return `<a href="#${id}"${el ? ` class="el-${id}"` : ''}${id === rt.page ? ' aria-current="page"' : ''}>${el ? '<span class="dot"></span>' : ''}${name}</a>`;
    }).join('')}</nav>
  </header>`;
}

/* ---------- layouts: every page is a list of sections you can move, hide and add to ---------- */
function bgOf(it, def = 'plain') {
  const bg = !it.bg || it.bg === 'auto' ? def : it.bg;
  if (EL(bg)) return { cls: `el-${bg} bg-el`, style: '' };
  if (bg === 'color') { const c = hex(it.color) || '#f4d35e'; return { cls: 'bg-color', style: ` style="${esc(`--bc:${c};--bon:${onColor(c)}`)}"` }; }
  if (bg === 'image') return has(it.bgImage) ? { cls: 'bg-img', style: ` style="${esc('--bimg:' + cssUrl(it.bgImage))}"` } : { cls: 'pl', style: '' };
  return { cls: { tint: 'tint', soft: 'bg-soft', unit: 'bg-el', ink: 'bg-ink', dark: 'bg-dark' }[bg] || 'pl', style: '' };
}
function gap(path, at) {
  if (!editing) return '';
  const open = insertAt && insertAt.list === path && insertAt.at === at;
  return `<div class="ins${open ? ' open' : ''}">${open
    ? `<div class="ins-menu"><span>Add a section here:</span>${BLOCKS.map(([t, l]) => `<button type="button" data-act="insert" data-list="${path}" data-at="${at}" data-type="${t}">${l}</button>`).join('')}<button type="button" data-act="insclose" aria-label="Cancel">Cancel</button></div>`
    : `<button type="button" class="ins-btn" data-act="insmenu" data-list="${path}" data-at="${at}">+ Add section</button>`}</div>`;
}
function toolsHTML(path, i, n, it, label, extra = '') {
  const p = `${path}.${i}`, bg = it.bg || 'auto';
  return `<div class="blk-tools"><span class="drag" draggable="true" title="Drag to move this section" aria-hidden="true">⠿</span><strong>${esc(label)}</strong>
    <label>Background <select data-path="${p}.bg">${BGS.map(([v, l]) => `<option value="${v}"${v === bg ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    ${bg === 'color' ? `<input type="color" data-path="${p}.color" value="${esc(hex(it.color) || '#f4d35e')}" aria-label="Section color">` : ''}
    ${extra}
    <div class="rc">
      <button type="button" data-act="up" data-list="${path}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move section up">↑</button>
      <button type="button" data-act="down" data-list="${path}" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="Move section down">↓</button>
      ${it.sec ? `<button type="button" data-act="hide" data-p="${p}">Hide</button>` : `<button type="button" data-act="del" data-list="${path}" data-i="${i}" aria-label="Delete section">Delete</button>`}
    </div>
    ${bg === 'image' ? mediaCtl(p + '.bgImage', { accept: 'image', btn: 'Choose background', ph: 'media/background.gif' }) : ''}</div>`;
}
function layoutHTML(path, R, el) {
  const L = get(path);
  let out = '';
  L.forEach((it, i) => {
    out += gap(path, i);
    const dnd = editing ? ` data-dl="${path}" data-di="${i}"` : '';
    if (!it.sec) { out += blockHTML(path, it, i, L.length, dnd); return; }
    const label = SEC_LABEL(it.sec, el);
    if (it.hidden) {
      if (editing) out += `<div class="hiddenbar"${dnd}><div class="wrap"><span>Hidden: <b>${esc(label)}</b></span><button type="button" data-act="unhide" data-p="${path}.${i}">Show</button></div></div>`;
      return;
    }
    const r = R[it.sec] && R[it.sec]();
    if (!r) return;
    const tools = editing ? toolsHTML(path, i, L.length, it, label) : '';
    if (r.raw) { out += `<div class="raw"${dnd}>${tools ? `<div class="band rawtools"><div class="wrap">${tools}</div></div>` : ''}${r.html}</div>`; return; }
    const b = bgOf(it, r.bg);
    out += `<section class="band ${r.cls || ''} ${b.cls}"${b.style}${dnd}>${tools ? `<div class="wrap">${tools}</div>` : ''}<div class="wrap ${r.wrap || ''}">${r.inner}</div></section>`;
  });
  out += gap(path, L.length);
  return out;
}
function blockHTML(listPath, b, i, n, dnd) {
  const p = `${listPath}.${i}`;
  const bb = bgOf(b, 'plain');
  const label = (BLOCKS.find(x => x[0] === b.type) || BLOCKS[0])[1];
  const sel = (path, val, opts) => `<select data-path="${path}">${opts.map(([v, l]) => `<option value="${v}"${String(v) === String(val) ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  const extra = b.type === 'photoText' ? `<label class="tog"><input type="checkbox" data-bool="${p}.flip"${b.flip ? ' checked' : ''}> Photo on the right</label><label>Photo size ${sel(p + '.split', b.split, [['third', 'Small'], ['half', 'Half'], ['twothirds', 'Large']])}</label>`
    : b.type === 'image' ? `<label>Size ${sel(p + '.size', b.size, [['small', 'Small'], ['medium', 'Medium'], ['full', 'Full width']])}</label>`
    : b.type === 'columns' ? `<label>Columns ${sel(p + '.count', b.count, [[2, '2'], [3, '3']])}</label>`
    : b.type === 'embed' ? `<label>Shape ${sel(p + '.ratio', b.ratio, [['wide', 'Wide (slides, video)'], ['tall', 'Tall (doc, PDF, form)'], ['square', 'Square']])}</label>` : '';
  const tools = editing ? toolsHTML(listPath, i, n, b, label, extra) : '';
  let body;
  switch (b.type) {
    case 'quote': body = `<blockquote class="bq">${F(p + '.text', 'p', 'The quote', 'q', { multi: 1 })}${F(p + '.by', 'cite', '— who said it (optional)', '', { optional: 1 })}</blockquote>`; break;
    case 'photoText': body = `<div class="pt pt-${esc(b.split || 'half')}${b.flip ? ' flip' : ''}"><div>${MS(p + '.media', { label: 'Photo, GIF or clip' })}</div><div>${F(p + '.heading', 'h2', 'Heading')}${F(p + '.text', 'div', 'Your text', 'prose', { multi: 1 })}</div></div>`; break;
    case 'columns': {
      const c = Math.min(3, Math.max(2, +b.count || 2));
      body = `${F(p + '.heading', 'h2', 'Heading (optional)', '', { optional: 1 })}<div class="cols c${c}">${b.cols.slice(0, c).map((x, j) => `<div class="col">${MS(`${p}.cols.${j}.media`, { optional: 1, label: 'Photo or GIF (optional)' })}${F(`${p}.cols.${j}.heading`, 'h3', 'Column heading (optional)', '', { optional: 1 })}${F(`${p}.cols.${j}.text`, 'div', 'Column text', '', { multi: 1 })}</div>`).join('')}</div>`;
      break;
    }
    case 'slides': body = `${F(p + '.heading', 'h2', 'Slideshow heading (optional)', '', { optional: 1 })}${slideshow(p + '.slides')}`; break;
    case 'beforeAfter': body = `${F(p + '.heading', 'h2', 'Heading (optional)', '', { optional: 1 })}<div class="ba"><figure>${MS(p + '.media', { label: 'Before' })}<figcaption>Before</figcaption></figure><figure>${MS(p + '.media2', { label: 'After' })}<figcaption>After</figcaption></figure></div>${F(p + '.text', 'p', 'What changed (optional)', '', { optional: 1, multi: 1 })}`; break;
    case 'video': body = `${F(p + '.heading', 'h2', 'Heading (optional)', '', { optional: 1 })}<div class="vid">${MS(p + '.media', { cls: 'vbox', accept: 'video', label: 'Video', btn: 'Choose MP4', ph: 'media/clip.mp4 or a YouTube link' })}${F(p + '.caption', 'p', 'Caption (optional)', 'cap', { optional: 1 })}</div>`; break;
    case 'image': body = `<figure class="img-${esc(b.size || 'medium')}">${MS(p + '.media', { label: 'Image or GIF', cls: 'free' })}${F(p + '.caption', 'figcaption', 'Caption (optional)', '', { optional: 1 })}</figure>`; break;
    case 'embed': {
      const e = embedUrl(b.url);
      body = `${F(p + '.heading', 'h2', 'Heading (optional)', '', { optional: 1 })}
        ${e ? `<div class="emb emb-${esc(b.ratio || 'wide')}"><iframe src="${esc(e)}" title="${esc(plain(b.heading) || EMBED_NAME(b.url))}" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>`
          : has(b.url) ? '' : `<div class="emb emb-wide emb-empty"><span class="phl">Paste a Google Slides, Docs, Drive, Forms, Canva or YouTube link</span></div>`}
        ${has(b.url) ? `<p class="emb-link"><a href="${esc(safeUrl(b.url))}" target="_blank" rel="noopener">Open the ${esc(EMBED_NAME(b.url))} in a new tab</a></p>` : ''}
        ${editing ? `<div class="mctl"><input type="text" data-path="${p}.url" value="${esc(b.url)}" placeholder="https://docs.google.com/presentation/d/…" aria-label="Link to embed"></div><p class="mut">In Google, set sharing to “Anyone with the link can view”. Embeds show on your hosted site; the Claude preview only shows the link.</p>` : ''}
        ${F(p + '.caption', 'p', 'Caption (optional)', 'cap', { optional: 1 })}`;
      break;
    }
    case 'list': body = `${F(p + '.heading', 'h2', 'Section heading')}${F(p + '.text', 'p', 'A sentence about this section (optional)', 'prose', { optional: 1, multi: 1 })}
      <div class="entries">${b.items.map((x, j) => entryHTML(p + '.items', j, b.items.length)).join('')}</div>${addBtn(p + '.items', 'Add item')}`; break;
    default: body = `${F(p + '.heading', 'h2', 'Heading', '', { optional: 1 })}${F(p + '.text', 'div', 'Your text', 'prose', { multi: 1 })}`;
  }
  return `<section class="band blk blk-${b.type} ${bb.cls}"${bb.style}${dnd}>${tools ? `<div class="wrap">${tools}</div>` : ''}<div class="wrap">${body}</div></section>`;
}

/* ---------- pages ---------- */
function aboutPage() {
  const A = state.about;
  return `<main>${layoutHTML('about.layout', {
    hero: () => ({ cls: 'ahero', wrap: 'agrid', inner: `
      <div class="pwrap">${MS('about.photo', { cls: 'portrait', alt: 'about.photoAlt', label: 'Your photo', accept: 'image', btn: 'Choose photo', ph: 'media/me.jpg' })}${stickerImg(A.sticker)}</div>
      <div>
        <p class="kicker">About me</p>
        ${F('site.cookName', 'h1', 'Your name')}
        ${F('about.tagline', 'p', 'One line about you as a cook', 'lede')}
        ${F('site.subtitle', 'p', 'Culinary Arts 3, school, graduation year', 'meta')}
        ${editing ? `<p class="mut" style="margin-top:18px">Sticker or GIF on your photo (optional)</p>${mediaCtl('about.sticker', { accept: 'image', btn: 'Choose sticker', ph: 'media/sticker.gif' })}` : ''}
      </div>` }),
    quote: () => (editing || has(A.quote) ? { cls: 'qband', bg: 'soft', inner: `<blockquote>${F('about.quote', 'p', 'A quote that sums you up (optional)', 'q', { multi: 1 })}${F('about.quoteBy', 'cite', '— who said it', '', { optional: 1 })}</blockquote>` } : null),
    cards: () => ({ raw: 1, html: `<section class="cards" aria-label="The four units">${ELS.map(e => {
      const recs = state.units[e.id].recipes.filter(r => has(r.title));
      return `<a class="card el-${e.id}" href="#${e.id}"><span class="disc">${icon(e.id)}</span>
        <span class="name">${esc(state.units[e.id].title) || e.name}</span>
        <span class="t">${recs.length ? recs.map(r => esc(r.title)).join(' · ') : 'Recipes coming soon'}</span>
        <span class="go">Open the ${e.name.toLowerCase()} unit</span></a>`;
    }).join('')}</section>` }),
    story: () => ({ wrap: 'story', inner: `
      <div class="wide">${HD('about.headings.bio', 'My story')}${F('about.bio', 'div', 'A brief biography: who you are and how you got into cooking', '', { multi: 1 })}</div>
      <div>${HD('about.headings.hobbies', 'Hobbies & interests', 'h3')}${F('about.hobbies', 'p', 'What you love outside the kitchen', '', { multi: 1 })}</div>
      <div>${HD('about.headings.goals', 'Goals, sports & activities', 'h3')}${F('about.goals', 'p', 'Your goals, sports and extracurriculars', '', { multi: 1 })}</div>
      <div>${HD('about.headings.certs', 'Culinary certifications', 'h3')}${F('about.certifications', 'p', 'e.g. Food Handler’s, ServSafe', '', { multi: 1 })}</div>
      ${editing || has(A.contact) ? `<div class="wide">${HD('about.headings.contact', 'Contact', 'h3')}${F('about.contact', 'p', 'Email or portfolio link (optional)', '', { optional: 1 })}</div>` : ''}` })
  })}</main>`;
}

function listPageHTML(key, title, intro) {
  return `<main>${layoutHTML(key + '.layout', {
    head: () => ({ cls: 'phead', bg: 'soft', inner: `${HD(key + '.title', title, 'h1')}${F(key + '.intro', 'p', intro, 'lede', { multi: 1 })}` })
  })}</main>`;
}

function unitPage(uid, ri) {
  const E = EL(uid), U = state.units[uid], u = `units.${uid}`, lower = E.name.toLowerCase();
  return `<main class="el-${uid}">
  <section class="band hero${has(U.heroBg) ? ' has-img' : ''}"${has(U.heroBg) ? ` style="${esc('--himg:' + cssUrl(U.heroBg))}"` : ''}><div class="wrap">
    <div>
      <p class="kicker">${icon(uid)} Unit</p>
      ${HD(u + '.title', E.name, 'h1')}
      ${editing || has(U.quote) ? `<blockquote>${F(u + '.quote', 'p', 'A quote to open this unit', 'q', { multi: 1 })}${F(u + '.quoteBy', 'cite', '— who said it', '', { optional: 1 })}</blockquote>` : ''}
      ${F(u + '.intro', 'p', 'A line or two introducing this unit (optional)', 'lede', { optional: 1, multi: 1 })}
    </div>
    <div class="uart">${art(uid, 'art')}${stickerImg(U.sticker)}</div>
  </div>
  ${editing ? `<div class="wrap hero-extras"><div><span>Background image or GIF (optional)</span>${mediaCtl(u + '.heroBg', { accept: 'image', btn: 'Choose image', ph: `media/${uid}-background.gif` })}</div><div><span>Sticker or GIF (optional)</span>${mediaCtl(u + '.sticker', { accept: 'image', btn: 'Choose sticker', ph: 'media/sticker.gif' })}</div></div>` : ''}
  </section>
  ${layoutHTML(u + '.layout', {
    recipe: () => ({ raw: 1, html: `<nav class="band pl rswitch" aria-label="Recipes in this unit"><div class="wrap">
        <span class="mut">Recipes in this unit</span>
        <div class="pills">${U.recipes.map((R, i) => `<a href="#${recipeHash(uid, i)}"${i === ri ? ' aria-current="page"' : ''}>Recipe ${i + 1}${has(R.title) ? ': ' + esc(R.title) : ''}</a>`).join('')}
        ${editing ? `<button type="button" data-act="add" data-list="${u}.recipes">+ Add recipe</button>${U.recipes.length > 1 ? `<button type="button" data-act="delrecipe" data-unit="${uid}" data-i="${ri}">Remove recipe ${ri + 1}</button>` : ''}` : ''}</div>
      </div></nav>${recipePost(uid, ri)}` }),
    classwork: () => ({ inner: `${HD(u + '.headings.classwork', 'Classwork')}
      ${F(u + '.classIntro', 'p', 'Notes, photos of you working, before and after shots: a line to introduce them (optional)', 'prose', { optional: 1, multi: 1 })}
      ${slideshow(u + '.classwork', { addLabel: 'Add photo' })}` }),
    reflection: () => ({ bg: 'tint', wrap: 'prose', inner: `${HD(u + '.headings.reflection', `What I learned in the ${lower} unit`)}${F(u + '.reflection', 'div', 'Your reflection on this unit', '', { multi: 1 })}` })
  }, E)}
  </main>`;
}

function recipePost(uid, ri) {
  const E = EL(uid), lower = E.name.toLowerCase(), r = `units.${uid}.recipes.${ri}`, R = get(r);
  const h = k => `${r}.headings.${k}`;
  const stat = (k, label, ph, opt) => (!editing && opt && !has(R[k]) ? '' : `<div class="stat"><span class="mut">${label}</span>${F(r + '.' + k, 'span', ph)}</div>`);
  const extras = [['mistakes', 'Mistakes I made', 'What went wrong in testing or on cook day, and how you fixed it'], ['scaling', 'Scaling', `How to make it for 2 or for 20. Does the ${lower} scale exactly?`], ['pairings', 'Pairings', `A side or drink that balances the ${lower}`]];
  return layoutHTML(r + '.layout', {
    intro: () => ({ inner: `
      <p class="kicker">${icon(uid)} ${E.name}, recipe ${ri + 1}</p>
      ${F(r + '.title', 'h2', 'Recipe title: dish + technique', 'rtitle')}
      ${F(r + '.description', 'p', `Short description (1–2 sentences): what ${lower} does here and what it tastes like`, 'lede', { multi: 1 })}
      <div class="duo">
        <div>${HD(h('trust'), 'Why trust me with this dish', 'h3')}${F(r + '.trust', 'p', 'What you learned in the unit, how many times you tested it, who you cooked it for', '', { multi: 1 })}</div>
        <div>${HD(h('hook'), 'Cook it tonight', 'h3')}${F(r + '.hook', 'p', `One or two sentences that make someone want to cook this tonight. Lead with what ${lower} does.`, '', { multi: 1 })}</div>
      </div>` }),
    hero: () => ({ wrap: 'hero-photo', inner: `
      ${MS(r + '.heroPhoto', { el: uid, cls: 'wide', alt: r + '.heroAlt', accept: 'image', btn: 'Choose hero photo', ph: `media/${uid}-${ri + 1}-hero.jpg` })}
      ${F(r + '.heroCaption', 'p', 'Caption: dish name + technique', 'caption')}` }),
    why: () => ({ wrap: 'prose', inner: `${HD(h('why'), 'Why I made it')}
      ${F(r + '.whyMade', 'p', 'Where this dish comes from for you (family, culture, a restaurant, a class lab). What inspired it? Credit any source by name.', '', { multi: 1 })}` }),
    key: () => ({ bg: 'tint', inner: `${HD(h('key'), 'Key ingredients')}
      <p class="rule">Not every ingredient: the ones that make the dish.</p>
      <table class="stack"><thead><tr><th>Ingredient</th><th>Why it's here</th><th>${E.name} source?</th><th>Swap, and what changes</th>${editing ? '<th><span class="sr">Edit</span></th>' : ''}</tr></thead>
      <tbody>${R.keyIngredients.map((k, i) => { const p = `${r}.keyIngredients.${i}`; return `<tr><td>${F(p + '.item', 'span', 'Ingredient')}</td><td>${F(p + '.why', 'span', 'What it does')}</td><td>${F(p + '.source', 'span', 'Y / N')}</td><td>${F(p + '.swap', 'span', 'Swap + what changes')}</td>${editing ? `<td>${rowCtl(r + '.keyIngredients', i, R.keyIngredients.length, 'key ingredient')}</td>` : ''}</tr>`; }).join('')}</tbody></table>
      ${addBtn(r + '.keyIngredients', 'Add key ingredient')}` }),
    process: () => ({ inner: `${HD(h('process'), 'Step by step, in photos')}
      <p class="rule">One photo or clip per step, with the cue that tells you it worked.</p>
      ${editing ? `<button type="button" class="ghost" data-act="fromcard" data-r="${r}">Copy my recipe-card steps in here</button>` : ''}
      ${slideshow(r + '.process', { proc: 1, name: E.name, addLabel: 'Add step' })}` }),
    points: () => ({ cls: 'points', bg: 'tint', inner: `${HD(h('points'), `Where ${lower} enters`)}
      <ul>${R.elementPoints.map((pt, i) => `<li>
        <h3>${icon(uid)}${F(`${r}.elementPoints.${i}.where`, 'span', `Where ${lower} enters`)}</h3>
        ${F(`${r}.elementPoints.${i}.why`, 'p', 'Why it enters here, and what it does', '', { multi: 1 })}
        ${editing ? rowCtl(r + '.elementPoints', i, R.elementPoints.length, 'point') : ''}</li>`).join('')}</ul>
      ${addBtn(r + '.elementPoints', `Add a ${lower} point`)}` }),
    card: () => ({ inner: `${HD(h('card'), 'The recipe')}
      <article class="rcard">
        <header class="rc-head"><h3>${has(R.title) ? esc(R.title) : '<span class="mut">Recipe title (edit it at the top)</span>'}</h3>${has(R.description) ? `<div class="para">${richHTML(R.description)}</div>` : ''}</header>
        <div class="stats">
          ${stat('yield', 'Yield', 'portions')}${stat('portion', 'Portion', 'size in oz and g')}
          ${stat('prepTime', 'Prep', 'time')}${stat('cookTime', 'Cook', 'time')}${stat('totalTime', 'Total', 'time')}
          ${stat('leadTime', 'Lead time', 'brine, chill… (optional)', 1)}
        </div>
        <div class="rc-body">
          <div class="ing">
            <h4>Ingredients</h4><p class="rule">By weight, in the order you use them</p>
            <ul>${R.ingredients.map((x, i) => {
              const p = `${r}.ingredients.${i}`, ctl = editing ? rowCtl(r + '.ingredients', i, R.ingredients.length, 'line') : '';
              return typeof x === 'object' ? `<li class="grp">${F(p + '.group', 'span', 'Component name (e.g. sauce)')}${ctl}</li>` : `<li>${F(p, 'span', 'Amount · unit · item, prep note')}${ctl}</li>`;
            }).join('')}</ul>
            ${addBtn(r + '.ingredients', 'Add ingredient')}${addBtn(r + '.ingredients', 'Add component heading', 'group')}
          </div>
          <div class="steps">
            <h4>Instructions</h4><p class="rule">One action per step, with heat, time and a cue on every cooking step</p>
            <ol>${R.steps.map((s, i) => stepHTML(r, i, R.steps.length, E.name)).join('')}</ol>
            ${addBtn(r + '.steps', 'Add step')}
          </div>
        </div>
        <div class="rc-foot">
          <div><h4>Notes</h4>${F(r + '.notes', 'p', 'Tips and make-ahead', '', { multi: 1 })}</div>
          <div><h4>Storage, cooling &amp; reheating</h4>${F(r + '.storage', 'p', 'Cool safely, how many days it keeps, reheat temperature', '', { multi: 1 })}</div>
          <div class="allergen"><h4>Allergens</h4>${F(r + '.allergens', 'p', 'Every allergen, hidden sources too', '', { multi: 1 })}</div>
          <div><h4>${E.name} map</h4>${F(r + '.map', 'p', `Every ${lower} point in one line`, '', { multi: 1 })}</div>
        </div>
      </article>` }),
    video: () => ({ cls: 'video', bg: 'dark', inner: `${HD(h('video'), 'Watch it')}
      <div class="vid">${MS(r + '.video.src', { el: uid, cls: 'vbox', accept: 'video', btn: 'Choose MP4', ph: `media/${uid}-${ri + 1}-video.mp4 or a YouTube link` })}${F(r + '.video.caption', 'p', 'Caption (optional)', 'cap', { optional: 1 })}</div>` }),
    variations: () => ({ inner: `${HD(h('variations'), 'Variations')}
      <p class="rule">Ways to change this dish, and what happens to the ${lower} in each.</p>
      <div class="vgrid">${R.variations.map((v, i) => { const p = `${r}.variations.${i}`; return `<div class="vcard">${F(p + '.title', 'h3', 'Variation name')}${F(p + '.text', 'p', `What changes, and what happens to the ${lower}`, '', { multi: 1 })}${editing ? rowCtl(r + '.variations', i, R.variations.length, 'variation') : ''}</div>`; }).join('')}</div>
      ${addBtn(r + '.variations', 'Add variation')}` }),
    extras: () => (editing || extras.some(([k]) => has(R[k])) ? { bg: 'tint', inner: `${HD(h('extras'), 'Extras')}
      ${editing ? '<p class="rule">Pick the two that fit your dish (storage in the recipe card counts as one). Empty ones stay hidden.</p>' : ''}
      <div class="xgrid">${extras.map(([k, label, ph]) => (!editing && !has(R[k]) ? '' : `<div>${HD(h('x_' + k), label, 'h3')}${F(r + '.' + k, 'p', ph, '', { multi: 1 })}</div>`)).join('')}</div>` } : null),
    closing: () => ({ cls: 'closing', bg: 'unit', inner: F(r + '.closing', 'p', 'Closing line: what should the reader do or remember?', '', { multi: 1 }) })
  }, E);
}

function stepHTML(r, i, n, name) {
  const p = `${r}.steps.${i}`, s = get(p);
  const chip = (k, label, ph, cls = '') => (!editing && !has(s[k]) ? '' : `<div class="cue ${cls}"><span class="cl">${label}</span>${F(`${p}.${k}`, 'span', ph)}</div>`);
  return `<li>
    <div class="num" aria-hidden="true">${i + 1}</div>
    <div>
      ${F(p + '.action', 'p', 'One action. Use ingredients in the order listed.', 'act')}
      <div class="cues">${chip('heat', 'Heat', 'Level')}${chip('time', 'Time', 'Range')}${chip('cue', 'Cue', 'What you see, hear or smell')}${chip('temp', 'Safe temp (CCP)', 'Number + where you probe', 'temp')}
      ${!editing && s.point ? `<span class="badge">${esc(name)} point</span>` : ''}</div>
      ${editing ? `<label class="tog"><input type="checkbox" data-bool="${p}.point"${s.point ? ' checked' : ''}> ${esc(name)} point</label>` : ''}
    </div>
    ${editing ? rowCtl(r + '.steps', i, n, 'step') : ''}
  </li>`;
}

function menuPage() {
  const pics = ELS.flatMap(e => state.units[e.id].recipes.map((R, i) => ({ e, R, i }))).filter(x => has(x.R.heroPhoto));
  return `<main>${layoutHTML('menu.layout', {
    head: () => ({ cls: 'mhead', bg: 'ink', inner: `${HD('menu.name', 'My menu', 'h1')}${F('menu.intro', 'p', 'A line to introduce your menu (optional)', 'lede', { optional: 1, multi: 1 })}
      ${editing ? '<p style="opacity:.8;font-size:14px">This menu fills itself from each recipe’s title, description and hero photo.</p>' : ''}` }),
    board: () => ({ wrap: 'mgrid', inner: ELS.map(e => `<div class="el-${e.id}"><div class="mcol"><h2>${icon(e.id)} ${esc(state.units[e.id].title) || e.name}</h2>
      ${state.units[e.id].recipes.map((R, i) => `<a class="dish" href="#${recipeHash(e.id, i)}"><div class="pic round">${has(R.heroPhoto) ? mediaView(R.heroPhoto, R.heroAlt) : art(e.id, 'art')}</div>
        <div><h3>${has(R.title) ? esc(R.title) : `<span class="mut">Recipe ${i + 1}</span>`}</h3>${has(R.description) ? `<div class="dd">${richHTML(R.description)}</div>` : ''}</div></a>`).join('')}</div></div>`).join('') }),
    gallery: () => (pics.length ? { inner: `${HD('menu.headings.gallery', 'From my kitchen')}<div class="gallery">${pics.map(({ e, R }) => `<figure class="el-${e.id}"><div class="pic">${mediaView(R.heroPhoto, R.heroAlt)}</div><figcaption>${esc(R.heroCaption || R.title)}</figcaption></figure>`).join('')}</div>` }
      : editing ? { inner: '<p class="mut">Your hero photos will show here as a gallery once you add them.</p>' } : null)
  })}</main>`;
}

function footer() {
  return `<footer class="band foot">
    <span>${esc(state.site.cookName) || 'My portfolio'}, Culinary Arts portfolio</span>
    ${editing ? '' : '<button type="button" data-act="edit">Edit site</button>'}
  </footer>`;
}

/* ---------- checklists ---------- */
const A = (label, ok, note = '', warn = false) => ({ label, s: ok ? 'ok' : warn ? 'warn' : 'todo', d: ok ? '' : note });
const M = (k, label, d = '') => ({ label, k, d });
function outsideWords(R) {
  const blocks = R.layout.filter(x => !x.sec);
  return words([R.trust, R.hook, R.whyMade, R.heroCaption, R.mistakes, R.scaling, R.pairings, R.closing,
    ...R.keyIngredients.flatMap(k => [k.item, k.why, k.swap]), ...R.process.flatMap(p => [p.text, p.cue]),
    ...R.elementPoints.flatMap(p => [p.where, p.why]), ...R.variations.flatMap(v => [v.title, v.text]),
    ...blocks.flatMap(b => [b.heading, b.text, b.caption, ...b.slides.flatMap(s => [s.title, s.text]), ...b.cols.flatMap(c => [c.heading, c.text])])].join(' '));
}
function recipeChecks(uid, ri) {
  const E = EL(uid), R = state.units[uid].recipes[ri], n = E.name.toLowerCase(), k = x => `${uid}.${ri}.${x}`;
  const lines = R.ingredients.filter(x => typeof x === 'string' && has(x));
  const st = R.steps.map((s, i) => [s, i]);
  const texts = [...lines, ...R.steps.map(s => s.action)].filter(has);
  const tasteBad = texts.filter(t => /to taste/i.test(t) && !/[\d¼½¾⅓⅔⅛]|pinch/i.test(t));
  const noAmt = lines.filter(t => !/^\s*([\d¼½¾⅓⅔⅛]|an? |one |two |three |four |pinch|handful|dash)/i.test(t));
  const doneBad = st.filter(([s]) => /until (it'?s |it is )?(done|cooked)\b/i.test(s.action));
  const heatBad = st.filter(([s]) => has(s.heat) && !(has(s.time) && has(s.cue)));
  const twoBad = st.filter(([s]) => /\band then\b/i.test(s.action));
  const portionOk = /\boz\b/i.test(R.portion) && /\d\s*g\b/i.test(R.portion);
  const keys = R.keyIngredients.filter(x => has(x.item));
  const proc = R.process.filter(p => has(p.text) || has(p.media));
  const vars = R.variations.filter(v => has(v.text)).length;
  const ex = [R.storage, R.mistakes, R.scaling, R.pairings].filter(has).length;
  const wc = outsideWords(R);
  const hidden = R.layout.filter(x => x.sec && x.hidden && REQUIRED.includes(x.sec));
  const groups = [
    [`Recipe ${ri + 1}: opening`, [
      A('Credibility: why trust me with this dish', has(R.trust)), A(`Hook that leads with what ${n} does`, has(R.hook)),
      A('Hero photo near the top', has(R.heroPhoto)), A('Hero caption: dish name + technique', has(R.heroCaption)),
      A('Why I made it', has(R.whyMade)), M(k('credit'), 'Credited any source by name'),
      M(k('hero'), `Hero photo: side light, clean rim, in focus, ${n} visible, my own photo`)]],
    ['Key ingredients', [
      A('Each key ingredient says why it’s here', keys.length && keys.every(x => has(x.why)), keys.length ? 'One row is missing its “why”' : '', !!keys.length),
      A(`Every ${n} source marked Y or N`, keys.length && keys.every(x => has(x.source))),
      A('At least one swap, and what it changes', keys.some(x => has(x.swap)))]],
    ['Step-by-step photos', [
      A('Each step has a photo or clip', proc.length && proc.every(p => has(p.media)), proc.some(p => !has(p.media)) ? 'A step is missing its photo' : ''),
      A('Each step has a cue', proc.length && proc.every(p => has(p.cue))),
      A(`${E.name} points marked`, R.process.some(p => p.point) || R.steps.some(s => s.point))]],
    ['Recipe card', [
      A('Title: dish + technique', has(R.title)), A('Short description, 1–2 sentences', has(R.description)),
      A('Yield + portion in oz and g', has(R.yield) && portionOk, has(R.portion) && !portionOk ? 'Give the portion in both oz and g' : '', has(R.portion) && !portionOk),
      A('Prep, cook and total time', has(R.prepTime) && has(R.cookTime) && has(R.totalTime)),
      M(k('lead'), 'Any lead time (brine, cure, chill) listed separately'),
      M(k('order'), 'Ingredients in order of use, grouped by component'),
      A('Every line: amount · unit · item · prep', lines.length && !noAmt.length, noAmt.length ? `Check: “${noAmt[0]}”` : '', !!noAmt.length),
      M(k('twice'), 'Used twice? Listed once with the total, marked divided'),
      A('No “to taste” without a starting amount', lines.length && !tasteBad.length, tasteBad.length ? `Give a start, then how to adjust: “${tasteBad[0]}”` : '', !!tasteBad.length),
      A('One action per step', texts.length && !twoBad.length, twoBad.length ? `Step ${twoBad[0][1] + 1} says “and then”: probably two steps` : '', !!twoBad.length),
      M(k('same'), 'Steps use ingredients in the order listed'),
      A('Heat + time + cue on every cooking step', R.steps.some(s => has(s.heat)) && !heatBad.length, heatBad.length ? `Step ${heatBad[0][1] + 1} needs a time and a cue` : '', !!heatBad.length),
      A('Never “cook until done”', texts.length && !doneBad.length, doneBad.length ? `Step ${doneBad[0][1] + 1} says “until done”: give the cue instead` : '', !!doneBad.length),
      A('CCP temperature + where you probe', R.steps.some(s => /\d/.test(s.temp)), 'e.g. 165°F, thickest part, not touching bone'),
      A(`${E.name} points in the steps and in the ${n} map`, R.steps.some(s => s.point) && has(R.map)),
      A('Notes', has(R.notes)), A('Storage with safe cooling + reheating', has(R.storage)), A('Allergens, hidden sources too', has(R.allergens))]],
    ['Finish', [
      A(`Two variations, with the ${n} effect`, vars >= 2, vars === 1 ? 'Add a second variation' : ''),
      A('Two extras that fit the dish', ex >= 2, ex === 1 ? 'One more (storage counts as one)' : ''),
      A('Video', has(R.video.src)), A('Closing line', has(R.closing)),
      M(k('headings'), 'Every heading covers something different')]],
    ['Before you submit', [
      A(`${wc} words outside the card (aim for 300–500+)`, wc >= 300),
      M(k('cold'), 'Read it cold', 'Could someone cook it without asking you a question?'),
      M(k('spell'), 'Spell-checked and read aloud')]]
  ];
  if (hidden.length) groups.unshift(['Hidden sections', hidden.map(x => A(`“${SEC_LABEL(x.sec, E)}” is hidden`, false, 'Your chef’s guide expects this section. Click Show to bring it back.', true))]);
  return groups;
}
function pageChecks(rt) {
  if (rt.unit) {
    const U = state.units[rt.unit], E = EL(rt.unit), k = x => `${rt.unit}.${x}`;
    return [[`${E.name} unit`, [
      A('2 recipes (at least one from the unit)', U.recipes.filter(r => has(r.title)).length >= 2),
      A('Classwork photos', U.classwork.some(c => has(c.media))),
      M(k('notes'), 'Classwork notes'), M(k('working'), 'Photos of me working'), M(k('ba'), 'Before and after product photos'),
      A('Reflection: what I learned', has(U.reflection))]], ...recipeChecks(rt.unit, rt.ri)];
  }
  const S = state;
  if (rt.page === 'academic') return [['Academic page', ['Test scores', 'Projects and assignments', 'Videos, notes or presentations', 'Achievements and awards'].map((l, i) => M('academic.' + i, l))]];
  if (rt.page === 'career') return [['Career Development page', ['Resume and post-secondary plans', 'Industry certifications (e.g. Food Handler’s)', 'Acceptance letters, internships or job shadowing, awards', 'Jobs outside school or community service', 'Scholarships and test scores (ACT, ASVAB)'].map((l, i) => M('career.' + i, l))]];
  if (rt.page === 'menu') {
    const recs = ELS.flatMap(e => S.units[e.id].recipes);
    return [['My Menu page', [A('Every recipe has a title', recs.every(r => has(r.title))), A('High-quality photo of every dish', recs.every(r => has(r.heroPhoto)))]]];
  }
  return [['About Me page', [
    A('A brief biography', has(S.about.bio)), A('Hobbies and interests', has(S.about.hobbies)),
    A('Goals, sports and extracurriculars', has(S.about.goals)), A('Culinary certifications', has(S.about.certifications)),
    A('Your photo', has(S.about.photo))]],
  ['Whole site', [M('site.design', 'Design: fonts, colors and images look professional'), M('site.spell', 'No spelling or grammar errors on any page')]]];
}
const isOptional = it => /optional/i.test(it.label);
function remaining(rt) { return pageChecks(rt).flatMap(g => g[1]).filter(it => (it.k ? !checks[it.k] : it.s !== 'ok' && !isOptional(it))).length; }

function checksHTML(rt) {
  return `<header><div><h2>Checklist</h2><p class="mut">${remaining(rt)} left on this page</p></div><button type="button" data-act="closedrawer" aria-label="Close">×</button></header>
  ${pageChecks(rt).map(([g, its]) => `<h3>${esc(g)}</h3><ul>${its.map(it => {
    const id = 'ck-' + String(it.k || '').replace(/[^\w-]/g, '-');
    return it.k
      ? `<li><input type="checkbox" id="${id}" data-ck="${esc(it.k)}"${checks[it.k] ? ' checked' : ''}><label for="${id}">${esc(it.label)}${it.d ? `<small>${esc(it.d)}</small>` : ''}</label></li>`
      : `<li><span class="ico ${it.s}" aria-label="${it.s === 'ok' ? 'done' : it.s === 'warn' ? 'needs a fix' : 'to do'}">${it.s === 'ok' ? '✓' : it.s === 'warn' ? '!' : ''}</span><span>${esc(it.label)}${it.d ? `<small>${esc(it.d)}</small>` : ''}</span></li>`;
  }).join('')}</ul>`).join('')}
  <p class="mut" style="margin-top:18px">Circles update as you type. Checkboxes are for things only you can judge.</p>`;
}
function styleHTML() {
  const t = state.theme, page = route().page, pageName = (NAV.find(x => x[0] === page) || NAV[0])[1];
  const chip = (path, val, label) => `<button type="button" class="chip${(get(path) || '') === val ? ' on' : ''}" data-act="set" data-path="${path}" data-val="${val}">${label}</button>`;
  const lookBtn = (act, k, on) => { const L = LOOKS[k]; return `<button type="button" class="lookchip${on ? ' on' : ''}" data-act="${act}" data-val="${k}">
    <span class="lk-sw">${ELS.map(e => `<i style="background:${L.theme[e.id]}"></i>`).join('')}</span>
    <span style="font-family:'${FONTS[L.theme.font].h}'">${L.label}</span><small>${L.note}</small></button>`; };
  const pl = (t.pages || {})[page] || '';
  const isCombo = t.look === 'brigade' && ELS.every(e => (t.pages || {})[e.id] === 'testkitchen');
  return `<header><div><h2>Style</h2><p class="mut">Changes show instantly and save with your draft.</p></div><button type="button" data-act="closedrawer" aria-label="Close">×</button></header>
  <button type="button" class="combo${isCombo ? ' on' : ''}" data-act="combo"><b>Brigade site + Test kitchen units</b><small>Professional About, Academic, Career and Menu pages; notebook-style Salt, Fat, Acid and Heat pages</small></button>
  <h3>Look for the whole site</h3><div class="looks">${Object.keys(LOOKS).map(k => lookBtn('look', k, (t.look || 'binder') === k)).join('')}</div>
  <p class="mut">Picking a whole-site look resets the colors, fonts and frames to match it. Your words and photos stay put.</p>
  <h3>Look for this page only (${esc(pageName)})</h3><div class="chips"><button type="button" class="chip${!pl || pl === t.look ? ' on' : ''}" data-act="pagelook" data-val="">Same as site</button>${Object.keys(LOOKS).map(k => `<button type="button" class="chip${pl === k && pl !== t.look ? ' on' : ''}" data-act="pagelook" data-val="${k}">${LOOKS[k].label}</button>`).join('')}</div>
  <h3>Unit colors</h3><div class="swatches">${ELS.map(e => `<label class="sw">${e.name}<input type="color" data-path="theme.${e.id}" value="${esc(hex(t[e.id]) || DEF_COLORS[e.id])}"></label>`).join('')}</div>
  <h3>Page color</h3><div class="chips"><label class="sw">Pick<input type="color" data-path="theme.bg" value="${esc(hex(t.bg) || '#ffffff')}"></label>${chip('theme.bg', '', 'Default (white, or dark at night)')}</div>
  <h3>Page background</h3><div class="chips">${[['none', 'Plain'], ['paper', 'Paper'], ['dots', 'Dots'], ['grid', 'Grid'], ['graph', 'Graph paper'], ['stripes', 'Stripes'], ['image', 'Image or GIF']].map(([v, l]) => chip('theme.pattern', v, l)).join('')}</div>
  ${t.pattern === 'image' ? mediaCtl('theme.bgImage', { accept: 'image', btn: 'Choose image', ph: 'media/background.gif' }) : ''}
  <h3>Fonts</h3><div class="fonts">${Object.entries(FONTS).map(([k, f]) => `<button type="button" class="fontchip${t.font === k ? ' on' : ''}" data-act="set" data-path="theme.font" data-val="${k}"><span style="font-family:'${f.h}'">${f.label}</span><small style="font-family:'${f.b}'">${f.h} + ${f.b}</small></button>`).join('')}</div>
  <h3>Photo frames</h3><div class="chips">${[['rounded', 'Rounded'], ['square', 'Square'], ['polaroid', 'Polaroid']].map(([v, l]) => chip('theme.photo', v, l)).join('')}</div>
  <p class="mut">Colors, fonts, background and frames here apply to pages that use the whole-site look. Every section also has its own background picker.</p>
  <p style="margin-top:18px"><button type="button" data-act="resetstyle">Reset style</button></p>`;
}
function drawerHTML(rt) {
  const open = !!drawer;
  return `<aside class="drawer${open ? ' open' : ''}${rt.unit ? ' el-' + rt.unit : ''}" aria-label="${drawer === 'style' ? 'Style' : 'Checklist'}"${open ? '' : ' inert'}>${drawer === 'style' ? styleHTML() : checksHTML(rt)}</aside>`;
}

/* ---------- bars + modals ---------- */
function barHTML(rt) {
  if (editing) return `<div class="bar" role="toolbar" aria-label="Editor">
    <span class="st" id="st">Editing · saves in this browser</span>
    <button type="button" data-act="style">Style</button>
    <button type="button" data-act="checklist">Checklist <b>${remaining(rt)}</b></button>
    <button type="button" data-act="export">Copy content.js</button>
    <button type="button" data-act="discard">Discard draft</button>
    <button type="button" class="pri" data-act="done">Done</button></div>`;
  if (draft) return `<div class="draftnote"><span>You're seeing your browser draft. Visitors see content.js until you replace it.</span>
    <button type="button" data-act="export">Copy content.js</button><button type="button" data-act="edit">Keep editing</button></div>`;
  return '';
}
const exportText = () => `/* Portfolio content: paste this over the whole of content.js. */\nwindow.PORTFOLIO = ${JSON.stringify(state, null, 2)};\n`;
function modal(html) {
  closeModal();
  const m = document.createElement('div');
  m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = `<div class="sheet">${html}</div>`;
  m.addEventListener('click', ev => { if (ev.target === m) closeModal(); });
  document.body.appendChild(m);
  const f = m.querySelector('[data-focus]') || m.querySelector('button'); if (f) f.focus();
}
function closeModal() { document.querySelectorAll('.modal').forEach(m => m.remove()); }

/* ---------- format toolbar (shows when you select text in a paragraph) ---------- */
const SWATCHES = ['#1c1a17', '#b3341b', '#2f5577', '#b07a12', '#6c7a10', '#7a3fa0', '#ffffff'];
const fmt = document.createElement('div');
fmt.className = 'fmt'; fmt.setAttribute('role', 'toolbar'); fmt.setAttribute('aria-label', 'Text formatting'); fmt.hidden = true;
fmt.innerHTML = `<button type="button" data-f="bold" aria-label="Bold"><b>B</b></button><button type="button" data-f="italic" aria-label="Italic"><i>I</i></button><button type="button" data-f="underline" aria-label="Underline"><u>U</u></button>
  <span class="sep"></span><button type="button" data-f="size" data-v="2" aria-label="Small text">A<sub>s</sub></button><button type="button" data-f="size" data-v="3" aria-label="Normal text">A</button><button type="button" data-f="size" data-v="5" aria-label="Large text">A<sup>+</sup></button><button type="button" data-f="size" data-v="6" aria-label="Extra large text">A<sup>++</sup></button>
  <span class="sep"></span>${SWATCHES.map(c => `<button type="button" class="sw-b" data-f="color" data-v="${c}" style="--s:${c}" aria-label="Text color ${c}"></button>`).join('')}<label class="sw-pick" aria-label="Pick any text color"><input type="color" data-fcolor value="#b3341b"></label>
  <span class="sep"></span><button type="button" data-f="link" aria-label="Add link">Link</button><button type="button" data-f="clear" aria-label="Clear formatting">Clear</button>
  <span class="fmt-link" hidden><input type="text" data-flink placeholder="https://…" aria-label="Link address"><button type="button" data-f="linkok">Add</button></span>`;
document.body.appendChild(fmt);
let fmtRange = null, fmtField = null;
const richField = node => { const e = node && (node.nodeType === 1 ? node : node.parentElement); return e && e.closest ? e.closest('[data-rich][contenteditable="true"]') : null; };
function placeFmt() {
  if (!editing) { fmt.hidden = true; return; }
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return;
  const f = richField(sel.anchorNode);
  if (!f || sel.isCollapsed) { if (!fmt.contains(document.activeElement)) fmt.hidden = true; return; }
  fmtRange = sel.getRangeAt(0).cloneRange(); fmtField = f;
  const r = fmtRange.getBoundingClientRect();
  fmt.hidden = false;
  fmt.querySelector('.fmt-link').hidden = true;
  const w = fmt.offsetWidth, hgt = fmt.offsetHeight;
  fmt.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  fmt.style.top = (r.top > hgt + 16 ? r.top - hgt - 10 : r.bottom + 10) + 'px';
}
document.addEventListener('selectionchange', () => { if (editing) placeFmt(); });
function restoreSel() { if (!fmtRange) return false; const s = window.getSelection(); s.removeAllRanges(); s.addRange(fmtRange); return true; }
function fmtDo(cmd, val) {
  if (!fmtField || !restoreSel()) return;
  try { document.execCommand('styleWithCSS', false, false); } catch (e) {}
  if (cmd === 'size') document.execCommand('fontSize', false, val);
  else if (cmd === 'color') document.execCommand('foreColor', false, val);
  else if (cmd === 'clear') { document.execCommand('removeFormat'); document.execCommand('unlink'); }
  else if (cmd === 'link') { if (val) document.execCommand('createLink', false, val); }
  else document.execCommand(cmd);
  fmtField.dispatchEvent(new Event('input', { bubbles: true }));
  const s = window.getSelection(); if (s.rangeCount) fmtRange = s.getRangeAt(0).cloneRange();
}
fmt.addEventListener('mousedown', ev => { if (!ev.target.closest('input')) ev.preventDefault(); });
fmt.addEventListener('click', ev => {
  const b = ev.target.closest('[data-f]'); if (!b) return;
  const f = b.dataset.f;
  if (f === 'link') { const box = fmt.querySelector('.fmt-link'); box.hidden = false; box.querySelector('input').value = ''; box.querySelector('input').focus(); return; }
  if (f === 'linkok') {
    let u = fmt.querySelector('[data-flink]').value.trim();
    if (u && !/^(https?:|mailto:|#|\/|media\/)/i.test(u)) u = 'https://' + u;
    fmtDo('link', safeUrl(u)); fmt.querySelector('.fmt-link').hidden = true; return;
  }
  fmtDo(f, b.dataset.v);
});
fmt.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.matches('[data-flink]')) { ev.preventDefault(); fmt.querySelector('[data-f=linkok]').click(); } });
fmt.addEventListener('change', ev => { if (ev.target.matches('[data-fcolor]')) fmtDo('color', ev.target.value); });

/* ---------- render + save ---------- */
function render(keep) {
  const y = window.scrollY, rt = route();
  document.body.classList.toggle('editing', editing);
  applyTheme();
  const page = rt.unit ? unitPage(rt.unit, rt.ri)
    : rt.page === 'academic' ? listPageHTML('academic', 'Academic', 'A line about your academic work (optional)')
    : rt.page === 'career' ? listPageHTML('career', 'Career development', 'Where you’re headed after this program')
    : rt.page === 'menu' ? menuPage() : aboutPage();
  app.innerHTML = header(rt) + page + footer() + (editing ? drawerHTML(rt) : '') + barHTML(rt);
  fmt.hidden = true;
  const nm = has(state.site.cookName) ? state.site.cookName : 'Culinary Portfolio';
  const R = rt.unit && state.units[rt.unit].recipes[rt.ri];
  document.title = rt.unit ? `${has(R.title) ? plain(R.title) : EL(rt.unit).name} · ${nm}` : `${(NAV.find(n => n[0] === rt.page) || NAV[0])[1]} · ${nm}`;
  if (keep) window.scrollTo(0, y);
}
let tm;
function save(soft) {
  draft = true;
  clearTimeout(tm);
  tm = setTimeout(() => {
    const ok = store.set(KEY, JSON.stringify(state));
    const st = document.getElementById('st');
    if (st) st.textContent = ok ? 'Saved in this browser' : 'Couldn’t save here: copy content.js now';
    if (soft) refreshChecks();
  }, 300);
}
function refreshChecks() {
  if (!editing) return;
  const rt = route();
  if (drawer === 'checks') { const d = document.querySelector('.drawer'); if (d) { const sc = d.scrollTop; d.innerHTML = checksHTML(rt); d.scrollTop = sc; } }
  const b = document.querySelector('.bar [data-act=checklist] b'); if (b) b.textContent = remaining(rt);
}
function moveItem(listPath, from, to) {
  const arr = get(listPath);
  if (from === to || from < 0 || from >= arr.length) return;
  const [it] = arr.splice(from, 1);
  arr.splice(Math.max(0, Math.min(arr.length, to)), 0, it);
}

/* ---------- events ---------- */
document.addEventListener('input', ev => {
  const el = ev.target;
  if (el.dataset && el.dataset.k && el.isContentEditable) {
    let v;
    if (el.dataset.rich) {
      if (!has(el.innerHTML)) { v = ''; if (el.innerHTML) el.innerHTML = ''; } else v = sanitize(el.innerHTML);
    } else {
      v = el.innerText.replace(/\n$/, '');
      if (!v.trim()) { v = ''; if (el.innerHTML) el.innerHTML = ''; }
      if (el.dataset.def && v === el.dataset.def) v = '';
    }
    set(el.dataset.k, v); save(true);
  } else if (el.dataset && el.dataset.path) {
    set(el.dataset.path, el.value.trim());
    if (el.dataset.path.startsWith('theme.')) applyTheme();
    save(true);
  }
});
document.addEventListener('change', ev => {
  const el = ev.target;
  if (fmt.contains(el)) return;
  if (el.dataset.path) {
    if (el.tagName === 'SELECT' && /\.count$/.test(el.dataset.path)) set(el.dataset.path, +el.value);
    if (!(el.type === 'color' && el.dataset.path.startsWith('theme.'))) { save(); render(true); }
  }
  if (el.dataset.media && el.files && el.files[0]) {
    const f = el.files[0], v = 'media/' + f.name;
    try { blobs[v] = URL.createObjectURL(f); } catch (e) {}
    set(el.dataset.media, v); save(true); render(true);
  }
  if (el.dataset.bool) { set(el.dataset.bool, el.checked); save(true); render(true); }
  if (el.dataset.ck) { checks[el.dataset.ck] = el.checked; store.set(CK, JSON.stringify(checks)); refreshChecks(); }
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') {
    if (document.querySelector('.modal')) closeModal();
    else if (!fmt.hidden) fmt.hidden = true;
    else if (insertAt) { insertAt = null; render(true); }
    else if (drawer) { drawer = null; render(true); }
  }
  const el = ev.target;
  if (ev.key === 'Enter' && el.dataset && el.dataset.k && el.isContentEditable && !el.dataset.multi) ev.preventDefault();
  if (editing && el.dataset && el.dataset.rich && (ev.ctrlKey || ev.metaKey) && ['b', 'i', 'u'].includes(ev.key.toLowerCase())) {
    ev.preventDefault(); document.execCommand({ b: 'bold', i: 'italic', u: 'underline' }[ev.key.toLowerCase()]);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if ((ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') && el.classList && el.classList.contains('ss-track')) {
    ev.preventDefault(); el.scrollBy({ left: (ev.key === 'ArrowLeft' ? -1 : 1) * el.clientWidth, behavior: 'smooth' });
  }
});
document.addEventListener('scroll', ev => {
  const t = ev.target;
  if (t === document) { if (!fmt.hidden) placeFmt(); return; }
  if (!t.classList || !t.classList.contains('ss-track')) return;
  const pos = t.parentElement.querySelector('.ss-pos');
  if (pos) pos.textContent = `${Math.round(t.scrollLeft / t.clientWidth) + 1} / ${t.children.length}`;
}, true);
document.addEventListener('paste', ev => {
  const el = ev.target.closest && ev.target.closest('[data-k]');
  if (!el || (CE === 'plaintext-only' && !el.dataset.rich)) return;
  ev.preventDefault();
  document.execCommand('insertText', false, (ev.clipboardData || window.clipboardData).getData('text/plain'));
});

/* drag sections to move them */
let dragSrc = null;
const clearDrop = () => document.querySelectorAll('.drop-before,.drop-after,.dragging').forEach(x => x.classList.remove('drop-before', 'drop-after', 'dragging'));
const dropTarget = (node, listPath) => node && node.closest && node.closest(`[data-dl="${listPath}"]`);
document.addEventListener('dragstart', ev => {
  const h = ev.target.closest && ev.target.closest('.drag'); if (!h) return;
  const s = h.closest('[data-dl]'); if (!s) return;
  dragSrc = { list: s.dataset.dl, i: +s.dataset.di };
  ev.dataTransfer.effectAllowed = 'move';
  try { ev.dataTransfer.setData('text/plain', 'section'); ev.dataTransfer.setDragImage(s, 24, 24); } catch (e) {}
  s.classList.add('dragging');
});
document.addEventListener('dragover', ev => {
  if (!dragSrc) return;
  const s = dropTarget(ev.target, dragSrc.list); if (!s) return;
  ev.preventDefault();
  document.querySelectorAll('.drop-before,.drop-after').forEach(x => x.classList.remove('drop-before', 'drop-after'));
  const r = s.getBoundingClientRect();
  s.classList.add(ev.clientY < r.top + r.height / 2 ? 'drop-before' : 'drop-after');
});
document.addEventListener('drop', ev => {
  if (!dragSrc) return;
  const s = dropTarget(ev.target, dragSrc.list); if (!s) return;
  ev.preventDefault();
  let to = +s.dataset.di + (s.classList.contains('drop-after') ? 1 : 0);
  if (to > dragSrc.i) to--;
  moveItem(dragSrc.list, dragSrc.i, to);
  dragSrc = null; clearDrop(); save(); render(true);
});
document.addEventListener('dragend', () => { dragSrc = null; clearDrop(); });

document.addEventListener('click', ev => {
  if (fmt.contains(ev.target)) return;
  const nav = ev.target.closest('[data-ss]');
  if (nav) { const t = nav.closest('.ss').querySelector('.ss-track'); t.scrollBy({ left: +nav.dataset.ss * t.clientWidth, behavior: 'smooth' }); return; }
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, L = b.dataset.list, i = +b.dataset.i;
  if (a === 'insmenu') { insertAt = { list: L, at: +b.dataset.at }; render(true); return; }
  if (a === 'insclose') { insertAt = null; render(true); return; }
  if (a === 'insert') {
    const at = +b.dataset.at; get(L).splice(at, 0, newBlock(b.dataset.type)); insertAt = null; save(); render(true);
    const f = document.querySelector(`[data-dl="${L}"][data-di="${at}"] [data-k]`); if (f) f.focus({ preventScroll: true });
    return;
  }
  if (a === 'hide' || a === 'unhide') { set(b.dataset.p + '.hidden', a === 'hide'); save(); render(true); return; }
  if (L) {
    const arr = get(L), seg = L.split('.').pop();
    const make = () => (b.dataset.kind ? NEW[b.dataset.kind]() : NEW[seg] ? NEW[seg]() : newBlock());
    if (a === 'add') {
      arr.push(make()); save();
      if (seg === 'recipes') { location.hash = recipeHash(L.split('.')[1], arr.length - 1); return; }
    }
    if (a === 'del') { arr.splice(i, 1); if (!arr.length && NEW[seg] && seg !== 'layout') arr.push(NEW[seg]()); }
    if (a === 'up' && i > 0) moveItem(L, i, i - 1);
    if (a === 'down' && i < arr.length - 1) moveItem(L, i, i + 1);
    save(); render(true);
    const target = a === 'add' ? arr.length - 1 : null;
    if (target != null) { const f = document.querySelector(`[data-k^="${L}.${target}"]`); if (f) f.focus(); }
    return;
  }
  if (a === 'edit') { editing = true; sess.set('sfah-edit', '1'); render(true); }
  if (a === 'done') { editing = false; drawer = null; insertAt = null; sess.set('sfah-edit', '0'); render(true); }
  if (a === 'checklist') { drawer = drawer === 'checks' ? null : 'checks'; render(true); }
  if (a === 'style') { drawer = drawer === 'style' ? null : 'style'; loadFonts(Object.keys(FONTS)); render(true); }
  if (a === 'closedrawer') { drawer = null; render(true); }
  if (a === 'set') { set(b.dataset.path, b.dataset.val); save(); render(true); }
  if (a === 'look' && LOOKS[b.dataset.val]) {
    state.theme = Object.assign({}, state.theme, LOOKS[b.dataset.val].theme, { look: b.dataset.val, pages: {} });
    save(); render(true);
  }
  if (a === 'pagelook') {
    const page = route().page; state.theme.pages = Object.assign({}, state.theme.pages);
    if (b.dataset.val && b.dataset.val !== state.theme.look) state.theme.pages[page] = b.dataset.val; else delete state.theme.pages[page];
    save(); render(true);
  }
  if (a === 'combo') { state.theme = Object.assign(baseTheme(), { bgImage: state.theme.bgImage }); save(); render(true); }
  if (a === 'resetstyle') { state.theme = baseTheme(); save(); render(true); }
  if (a === 'fromcard') {
    const R = get(b.dataset.r), fresh = R.steps.filter(s => has(s.action)).map(s => ({ media: '', text: esc(s.action), cue: s.cue, point: !!s.point }));
    if (!fresh.length) return;
    const kept = R.process.filter(p => has(p.text) || has(p.media) || has(p.cue));
    R.process = kept.length ? kept.concat(fresh) : fresh;
    save(); render(true);
  }
  if (a === 'delrecipe') {
    modal(`<h2>Remove recipe ${i + 1}?</h2><p>Everything written in this recipe is deleted from your draft.</p>
      <div class="row"><button type="button" data-act="close" data-focus>Keep it</button><button type="button" class="pri" data-act="delrecipe-yes" data-unit="${esc(b.dataset.unit)}" data-i="${i}">Remove</button></div>`);
  }
  if (a === 'delrecipe-yes') {
    const recs = state.units[b.dataset.unit].recipes; recs.splice(i, 1);
    if (!recs.length) recs.push(newRecipe());
    save(); closeModal();
    if (location.hash.slice(1) === b.dataset.unit) render(); else location.hash = b.dataset.unit;
  }
  if (a === 'export') {
    const top = (() => { try { return window.self === window.top; } catch (e) { return false; } })();
    modal(`<h2>Your content.js</h2>
      <p class="mut">Copy this and paste it over everything in content.js, or paste it to Claude and ask for the site to be republished.</p>
      <textarea readonly id="out" aria-label="content.js text">${esc(exportText())}</textarea>
      <div class="row">${top ? '<button type="button" data-act="download">Download file</button>' : ''}
      <button type="button" data-act="close">Close</button><button type="button" class="pri" data-act="copy" data-focus>Copy</button></div>`);
  }
  if (a === 'copy') {
    const t = document.getElementById('out'), txt = exportText();
    const done = () => { b.textContent = 'Copied ✓'; };
    const fallback = () => { t.focus(); t.select(); try { if (document.execCommand('copy')) return done(); } catch (e) {} b.textContent = 'Select all and copy'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  }
  if (a === 'download') {
    const url = URL.createObjectURL(new Blob([exportText()], { type: 'text/javascript' }));
    const l = document.createElement('a'); l.href = url; l.download = 'content.js'; document.body.appendChild(l); l.click(); l.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  if (a === 'close') closeModal();
  if (a === 'discard') modal(`<h2>Discard your draft?</h2><p>This throws away the edits saved in this browser, including your style choices, and goes back to what's in content.js.</p>
    <div class="row"><button type="button" data-act="close" data-focus>Keep my draft</button><button type="button" class="pri" data-act="discard-yes">Discard</button></div>`);
  if (a === 'discard-yes') { store.del(KEY); store.del(OLDKEY); state = clone(base); draft = false; closeModal(); render(true); }
});
window.addEventListener('hashchange', () => { insertAt = null; render(); window.scrollTo(0, 0); });
render();
}
