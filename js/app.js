// Wires the page: language, icons, the engraved tree, counters, chapter animations, video, authors, citation.
const F = window.FATOS;
const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOCALE = { en: 'en-US', pt: 'pt-BR', es: 'es-AR' };
const LINGUAS = ['en', 'pt', 'es'];

let lingua = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (LINGUAS.includes(q)) return q;
  try { const s = localStorage.getItem('chimango-lingua'); if (LINGUAS.includes(s)) return s; } catch (e) {}
  return 'en';
})();

const fmt = (n, casas = 0) => new Intl.NumberFormat(LOCALE[lingua], { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(n);
const t = (k) => (lingua !== 'en' && window.TEXTOS[lingua] && window.TEXTOS[lingua][k]) || window.TEXTOS_EN[k] || '';

// icons: any element with data-icone gets the icon before its content
for (const el of document.querySelectorAll('[data-icone]')) {
  const orcid = el.classList.contains('orcid');
  el.insertAdjacentHTML('afterbegin', window.ICONE(el.dataset.icone, orcid ? 19 : 17));
}

// top bar: a rule under it once the page moves, and the current section marked
const topo = document.getElementById('topo');
const aoRolar = () => topo.classList.toggle('rolou', window.scrollY > 8);
window.addEventListener('scroll', aoRolar, { passive: true });
aoRolar();
const linksNav = [...document.querySelectorAll('.topo nav a')];
const navObs = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) {
    linksNav.forEach(a => a.classList.toggle('atual', a.getAttribute('href') === '#' + e.target.id));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
linksNav.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach(s => navObs.observe(s));

// counters run from zero when they come into view
function contar(el, duracao = 1400) {
  const alvo = parseFloat(el.dataset.ate), casas = parseInt(el.dataset.casas || '0', 10), suf = el.dataset.sufixo || '';
  if (reduzido) { el.textContent = fmt(alvo, casas) + suf; return; }
  const t0 = performance.now();
  const passo = (agora) => {
    const p = Math.min(1, (agora - t0) / duracao);
    el.textContent = fmt(alvo * (1 - Math.pow(1 - p, 3)), casas) + suf;
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
const fixarContadores = (raiz) => raiz.querySelectorAll('.contador').forEach(c =>
  { c.textContent = fmt(parseFloat(c.dataset.ate), parseInt(c.dataset.casas || '0', 10)) + (c.dataset.sufixo || ''); });

const aoVer = new IntersectionObserver((es) => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('anima');
    for (const c of e.target.querySelectorAll('.contador')) contar(c);
    aoVer.unobserve(e.target);
  }
}, { threshold: 0.3 });
document.querySelectorAll('[data-anima]').forEach(el => aoVer.observe(el));

// the engraved tree
const palco = document.getElementById('palco');
const camada = document.getElementById('rotulos');
const contadorFaixa = camada.querySelector('.faixa .contador');
let arvoreAlcancou = false;
(async () => {
  try {
    const { Arvore } = await import('./arvore.js');
    const arvore = new Arvore(document.getElementById('arvore'), camada, {
      reduzido,
      aoAlcancar: (sim) => { arvoreAlcancou = sim; if (sim) contar(contadorFaixa, 1500); else contadorFaixa.textContent = fmt(0); },
    });
    arvore.rotulos = [...camada.querySelectorAll('[data-ancora]')].map(el => {
      const ancora = el.dataset.ancora;
      if (ancora === 'alpine') return { el, ancora, quando: 'tempo', atraso: 0.25 };
      if (ancora === 'zlib') return { el, ancora, quando: 'tempo', atraso: 0.45 };
      return { el, ancora, quando: 'tinta', atraso: arvore.fimTinta * 0.85 };
    });
    document.getElementById('replay').addEventListener('click', () => arvore.replay());
    window.__arvore = arvore;
  } catch (err) {
    console.error(err);
    palco.classList.add('sem-webgl');
  }
})();

// video follows the page language
const filme = document.getElementById('filme');
const NOME_LINGUA = { en: 'English', pt: 'Português', es: 'Español' };
function videoNaLingua() {
  const fonte = filme.querySelector('source');
  const alvo = `assets/video/chimangoscan-${lingua}.mp4`;
  if (fonte.getAttribute('src') === alvo) return;
  const tocando = !filme.paused;
  filme.pause();
  filme.poster = `assets/video/chimangoscan-${lingua}.jpg`;
  fonte.src = alvo;
  const trilha = filme.querySelector('track');
  trilha.src = `assets/video/chimangoscan-${lingua}.vtt`;
  trilha.srclang = lingua;
  trilha.label = NOME_LINGUA[lingua];
  filme.load();
  if (tocando) filme.play().catch(() => {});
}

// authors and companion papers
const ROTULO_LINK = { github: 'GitHub', scholar: 'Google Scholar', lattes: 'Lattes', linkedin: 'LinkedIn', orcid: 'ORCID' };
const ICONE_LINK = { site: 'globe', github: 'github', scholar: 'scholar', lattes: 'lattes', linkedin: 'linkedin', orcid: 'orcid' };
function autores() {
  document.getElementById('lista-autores').innerHTML = F.authors.map(a => {
    const ini = a.name.split(' ').map(p => p[0]).join('');
    const links = Object.entries(a.links).map(([k, url]) =>
      `<li><a href="${url}"${k === 'orcid' ? ' class="link-orcid"' : ''}>${window.ICONE(ICONE_LINK[k], 16)}<span>${k === 'site' ? t('link-site') : ROTULO_LINK[k]}</span></a></li>`).join('');
    return `<li class="cartao-autor"><span class="monograma" aria-hidden="true">${ini}</span><h3>${a.name}</h3>
      <p class="orcid-id"><a href="https://orcid.org/${a.orcid}">${window.ICONE('orcid', 15)} ${a.orcid}</a></p><ul>${links}</ul></li>`;
  }).join('');
  document.getElementById('lista-relacionados').innerHTML = F.related.map(r =>
    `<li><em>${r.title}</em>, ${r.venue}. <a href="${r.paper}">${t('link-artigo')}</a> &middot; <a href="${r.code}">${t('link-codigo')}</a></li>`).join('');
}

// chapters: each figure[data-cap] has its own module, js/cap-<name>.js, loaded when it comes near the screen.
// The module exports iniciar(figura, site) and owns the figure's content; site carries what it needs.
const ouvintesLingua = [];
const site = {
  get lingua() { return lingua; },
  locale: () => LOCALE[lingua],
  fmt: (n, casas = 0) => fmt(n, casas),
  reduzido,
  fatos: F,
  icone: (id, t) => window.ICONE(id, t),
  aoTrocarLingua: (fn) => { ouvintesLingua.push(fn); },
  css: (nome) => {
    if (document.querySelector(`link[data-cap-css="${nome}"]`)) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = `css/${nome}.css`; l.dataset.capCss = nome;
    document.head.appendChild(l);
  },
};
window.SITE = site;
const capObs = new IntersectionObserver((es) => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    capObs.unobserve(e.target);
    const nome = e.target.dataset.cap;
    import(`./cap-${nome}.js`).then(m => m.iniciar && m.iniciar(e.target, site))
      .catch(err => console.error(`chapter ${nome}:`, err));
  }
}, { rootMargin: '700px 0px' });
document.querySelectorAll('[data-cap]').forEach(el => capObs.observe(el));

// language switch in the top bar
const originais = new Map(), originaisAria = new Map();
function aplicarLingua(l, inicial) {
  lingua = l;
  for (const el of document.querySelectorAll('[data-t]')) {
    if (!originais.has(el)) originais.set(el, el.innerHTML);
    const k = el.dataset.t;
    const novo = l === 'en' ? originais.get(el) : (window.TEXTOS[l][k] || originais.get(el));
    if (el.innerHTML !== novo) {
      el.innerHTML = novo;
      if (el.closest('.anima') || reduzido) fixarContadores(el);
    }
  }
  for (const el of document.querySelectorAll('[data-ta]')) {
    if (!originaisAria.has(el)) originaisAria.set(el, el.getAttribute('aria-label'));
    const k = el.dataset.ta;
    el.setAttribute('aria-label', l === 'en' ? originaisAria.get(el) : (window.TEXTOS[l][k] || originaisAria.get(el)));
  }
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
  document.querySelectorAll('.linguas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lingua === l)));
  if (arvoreAlcancou || reduzido) contadorFaixa.textContent = fmt(1129391);
  autores();
  videoNaLingua();
  if (typeof ouvintesLingua !== 'undefined') for (const fn of ouvintesLingua) { try { fn(l); } catch (e) { console.error(e); } }
  if (!inicial) {
    try { localStorage.setItem('chimango-lingua', l); } catch (e) {}
    const u = new URL(location.href);
    if (l === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
    history.replaceState(null, '', u);
  }
}
document.querySelectorAll('.linguas button').forEach(b => b.addEventListener('click', () => aplicarLingua(b.dataset.lingua)));
aplicarLingua(lingua, true);

// citation
document.getElementById('bibtex-texto').textContent = F.paper.bibtex;
const copiar = document.getElementById('copiar');
copiar.addEventListener('click', async () => {
  const rotulo = copiar.querySelector('[data-t]');
  try {
    await navigator.clipboard.writeText(F.paper.bibtex);
    const antes = rotulo.innerHTML;
    rotulo.textContent = t('copiado');
    setTimeout(() => { rotulo.innerHTML = antes; }, 1800);
  } catch (e) {
    const sel = window.getSelection(); const r = document.createRange();
    r.selectNodeContents(document.getElementById('bibtex-texto')); sel.removeAllRanges(); sel.addRange(r);
  }
});
