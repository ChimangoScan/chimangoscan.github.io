// Chapter III of the ChimangoScan page, "How we traced the family" (figure #fig-metodo).
// Four engraved plates stand on one ground line, in the order the pipeline runs: the crawl, the layer graph,
// the exposure and the scan. Each plate animates by itself and starts when the one before it is nearly done.
// The shapes are schematic (the figure says so); every number on the page is the paper's, read from js/fatos.js
// or copied from Section III with the source named next to it.

const NS = 'http://www.w3.org/2000/svg';
const LARG = 320, ALT = 330, CHAO = 298;      // every plate is drawn on the same 320 x 330 sheet, the ground at y = 298

/* ---------- words, in the three languages (numbers come in through f = site.fmt) ---------- */
const D = {
  en: {
    alt: 'The pipeline in four steps, from the crawl to the scan.',
    t1: 'Crawl', t2: 'Layer graph', t3: 'Exposure', t4: 'Scan',
    f1: (f) => `A search stops at ${f(10000)} results, so a full prefix splits into ${f(38)} children.`,
    f2: () => 'Each image is split into its ordered layers. Layers shared through a common base are one node.',
    f3: () => 'An image\u2019s own pulls plus the pulls of every image built on it.',
    f4: () => 'Six scanners read every image, for software, vulnerabilities, misconfiguration and secrets.',
    api: 'search API', seeds: (f) => `${f(38)} seeds`, cap: (f) => `limit ${f(10000)}`,
    gigantes: (f) => `${f(113)} repositories`, gigantes2: (f) => `${f(60.6, 1)}% of all pulls`,
    mediana: (f) => `median ${f(62)} pulls`,
    compartilhada: 'shared layer', floresta: 'a forest of trees', proprios: 'its own|pulls', herdados: 'pulls of the images|built on it',
    u_consultas: 'prefix queries', u_repos: 'repositories', u_pulls: 'billion recorded pulls',
    u_nos: 'million layer nodes', u_ligacoes: 'IS_BASE_OF links',
    u_expo: 'exposure E of alpine, first in the queue',
    u_imagens: 'highest-exposure images', u_parte: 'of all recorded pulls', u_maq: 'machines', u_med: 'median per image',
    u_achados: 'findings', u_dados: 'dataset',
    dSyft: 'Syft lists the software inside the image.',
    dTrivy: 'Trivy finds package vulnerabilities.',
    dGrype: 'Grype finds package vulnerabilities.',
    dOSV: 'OSV-Scanner finds package vulnerabilities.',
    dDockle: 'Dockle checks the CIS Docker Benchmark for misconfiguration.',
    dTruffle: 'TruffleHog hunts hardcoded secrets.',
    dMaq: (f) => `${f(13)} machines ran the scan.`,
    dRelogio: (f) => `Median scan time, ${f(117)} seconds per image.`,
    dArco: (f) => `${f(84.7, 1)}% of all recorded pulls.`,
    dDados: 'The released dataset.',
    redo: 'Replay this step', replay: 'Run it again',
    esquema: 'Schematic', esquemaNota: 'The shapes are drawn to explain. Every number comes from the paper.',
    sr1: (f) => `Crawl. The search API stops at ${f(10000)} results, so each name prefix that fills up splits into its ${f(38)} children. ${f(2051801)} prefix queries found ${f(12716568)} repositories with ${f(663.8, 1)} billion recorded pulls. The pulls are very uneven, with a median of ${f(62)} and ${f(113)} repositories drawing ${f(60.6, 1)}% of all pulls.`,
    sr2: (f) => `Layer graph. Each image is split into its ordered layers, and layers shared through a common base become one node. The result is a forest of trees with ${f(54382383)} IS_BASE_OF links over ${f(84.7, 1)} million layer nodes.`,
    sr3: () => 'Exposure. An image\u2019s own pulls plus the pulls of every image built on it. The image alpine ranks first, with an exposure of about 8.3 times 10 to the 10th.',
    sr4: (f) => `Scan. Six scanners (Syft, Trivy, Grype, OSV-Scanner, Dockle and TruffleHog) read the ${f(52895)} highest-exposure images, ${f(84.7, 1)}% of all recorded pulls, on ${f(13)} machines, with a median of ${f(117)} seconds per image. They report ${f(170373044)} findings, released as a ${f(283)} GB dataset.`,
  },
  pt: {
    alt: 'O pipeline em quatro passos, do rastreamento à varredura.',
    t1: 'Rastreamento', t2: 'Grafo de camadas', t3: 'Exposição', t4: 'Varredura',
    f1: (f) => `Uma busca para em ${f(10000)} resultados, então um prefixo cheio se divide em ${f(38)} filhos.`,
    f2: () => 'Cada imagem é dividida nas suas camadas, em ordem. Camadas compartilhadas por uma base comum são um só nó.',
    f3: () => 'Os pulls da própria imagem mais os de toda imagem construída sobre ela.',
    f4: () => 'Seis scanners leem cada imagem, atrás de software, vulnerabilidades, configuração errada e segredos.',
    api: 'API de busca', seeds: (f) => `${f(38)} sementes`, cap: (f) => `limite ${f(10000)}`,
    gigantes: (f) => `${f(113)} repositórios`, gigantes2: (f) => `${f(60.6, 1)}% de todos os pulls`,
    mediana: (f) => `mediana de ${f(62)} pulls`,
    compartilhada: 'camada compartilhada', floresta: 'uma floresta de árvores', proprios: 'seus pulls|próprios', herdados: 'pulls das imagens|construídas sobre ela',
    u_consultas: 'consultas por prefixo', u_repos: 'repositórios', u_pulls: 'bilhões de pulls registrados',
    u_nos: 'milhões de nós de camada', u_ligacoes: 'ligações IS_BASE_OF',
    u_expo: 'exposição E do alpine, o primeiro da fila',
    u_imagens: 'imagens de maior exposição', u_parte: 'de todos os pulls registrados', u_maq: 'máquinas', u_med: 'mediana por imagem',
    u_achados: 'achados', u_dados: 'conjunto de dados',
    dSyft: 'O Syft lista os programas dentro da imagem.',
    dTrivy: 'O Trivy acha vulnerabilidades em pacotes.',
    dGrype: 'O Grype acha vulnerabilidades em pacotes.',
    dOSV: 'O OSV-Scanner acha vulnerabilidades em pacotes.',
    dDockle: 'O Dockle confere o CIS Docker Benchmark, atrás de configuração errada.',
    dTruffle: 'O TruffleHog caça segredos escritos no código.',
    dMaq: (f) => `${f(13)} máquinas rodaram a varredura.`,
    dRelogio: (f) => `Tempo mediano da varredura, ${f(117)} segundos por imagem.`,
    dArco: (f) => `${f(84.7, 1)}% de todos os pulls registrados.`,
    dDados: 'O conjunto de dados publicado.',
    redo: 'Repetir este passo', replay: 'Rodar de novo',
    esquema: 'Esquema', esquemaNota: 'As formas são desenhadas para explicar. Todo número vem do artigo.',
    sr1: (f) => `Rastreamento. A API de busca para em ${f(10000)} resultados, então cada prefixo de nome que enche se divide nos seus ${f(38)} filhos. ${f(2051801)} consultas por prefixo acharam ${f(12716568)} repositórios, com ${f(663.8, 1)} bilhões de pulls registrados. Os pulls são muito desiguais, com mediana de ${f(62)} e ${f(113)} repositórios levando ${f(60.6, 1)}% de todos os pulls.`,
    sr2: (f) => `Grafo de camadas. Cada imagem é dividida nas suas camadas, em ordem, e as camadas compartilhadas por uma base comum viram um só nó. O resultado é uma floresta de árvores com ${f(54382383)} ligações IS_BASE_OF entre ${f(84.7, 1)} milhões de nós de camada.`,
    sr3: () => 'Exposição. Os pulls da própria imagem mais os de toda imagem construída sobre ela. A imagem alpine fica em primeiro, com exposição de cerca de 8,3 vezes 10 elevado a 10.',
    sr4: (f) => `Varredura. Seis scanners (Syft, Trivy, Grype, OSV-Scanner, Dockle e TruffleHog) leem as ${f(52895)} imagens de maior exposição, ${f(84.7, 1)}% de todos os pulls registrados, em ${f(13)} máquinas, com mediana de ${f(117)} segundos por imagem. Eles apontam ${f(170373044)} achados, publicados num conjunto de dados de ${f(283)} GB.`,
  },
  es: {
    alt: 'El pipeline en cuatro pasos, del rastreo al escaneo.',
    t1: 'Rastreo', t2: 'Grafo de capas', t3: 'Exposición', t4: 'Escaneo',
    f1: (f) => `Una búsqueda se detiene en ${f(10000)} resultados, así que un prefijo lleno se divide en ${f(38)} hijos.`,
    f2: () => 'Cada imagen se divide en sus capas, en orden. Las capas compartidas por una base común son un solo nodo.',
    f3: () => 'Los pulls de la propia imagen más los de toda imagen construida sobre ella.',
    f4: () => 'Seis escáneres leen cada imagen, en busca de software, vulnerabilidades, mala configuración y secretos.',
    api: 'API de búsqueda', seeds: (f) => `${f(38)} semillas`, cap: (f) => `límite ${f(10000)}`,
    gigantes: (f) => `${f(113)} repositorios`, gigantes2: (f) => `${f(60.6, 1)}% de todos los pulls`,
    mediana: (f) => `mediana de ${f(62)} pulls`,
    compartilhada: 'capa compartida', floresta: 'un bosque de árboles', proprios: 'sus pulls|propios', herdados: 'pulls de las imágenes|construidas sobre ella',
    u_consultas: 'consultas por prefijo', u_repos: 'repositorios', u_pulls: 'mil millones de pulls registrados',
    u_nos: 'millones de nodos de capa', u_ligacoes: 'vínculos IS_BASE_OF',
    u_expo: 'exposición E de alpine, la primera de la cola',
    u_imagens: 'imágenes de mayor exposición', u_parte: 'de todos los pulls registrados', u_maq: 'máquinas', u_med: 'mediana por imagen',
    u_achados: 'hallazgos', u_dados: 'conjunto de datos',
    dSyft: 'Syft lista el software dentro de la imagen.',
    dTrivy: 'Trivy encuentra vulnerabilidades en paquetes.',
    dGrype: 'Grype encuentra vulnerabilidades en paquetes.',
    dOSV: 'OSV-Scanner encuentra vulnerabilidades en paquetes.',
    dDockle: 'Dockle revisa el CIS Docker Benchmark, en busca de mala configuración.',
    dTruffle: 'TruffleHog caza secretos escritos en el código.',
    dMaq: (f) => `${f(13)} máquinas corrieron el escaneo.`,
    dRelogio: (f) => `Tiempo mediano del escaneo, ${f(117)} segundos por imagen.`,
    dArco: (f) => `${f(84.7, 1)}% de todos los pulls registrados.`,
    dDados: 'El conjunto de datos publicado.',
    redo: 'Repetir este paso', replay: 'Correr de nuevo',
    esquema: 'Esquema', esquemaNota: 'Las formas se dibujan para explicar. Todo número viene del artículo.',
    sr1: (f) => `Rastreo. La API de búsqueda se detiene en ${f(10000)} resultados, así que cada prefijo de nombre que se llena se divide en sus ${f(38)} hijos. ${f(2051801)} consultas por prefijo hallaron ${f(12716568)} repositorios, con ${f(663.8, 1)} mil millones de pulls registrados. Los pulls son muy desiguales, con una mediana de ${f(62)} y ${f(113)} repositorios que se llevan el ${f(60.6, 1)}% de todos los pulls.`,
    sr2: (f) => `Grafo de capas. Cada imagen se divide en sus capas, en orden, y las capas compartidas por una base común pasan a ser un solo nodo. El resultado es un bosque de árboles con ${f(54382383)} vínculos IS_BASE_OF entre ${f(84.7, 1)} millones de nodos de capa.`,
    sr3: () => 'Exposición. Los pulls de la propia imagen más los de toda imagen construida sobre ella. La imagen alpine queda primera, con una exposición de cerca de 8,3 por 10 a la 10.',
    sr4: (f) => `Escaneo. Seis escáneres (Syft, Trivy, Grype, OSV-Scanner, Dockle y TruffleHog) leen las ${f(52895)} imágenes de mayor exposición, el ${f(84.7, 1)}% de todos los pulls registrados, en ${f(13)} máquinas, con una mediana de ${f(117)} segundos por imagen. Reportan ${f(170373044)} hallazgos, publicados en un conjunto de datos de ${f(283)} GB.`,
  },
};

/* ---------- small helpers ---------- */
const el = (tag, attrs = {}, pai) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
};
const P1 = (n) => (Math.round(n * 10) / 10).toString();
const semente = (a) => () => {                       // mulberry32: the same drawing on every visit
  a = (a + 0x6D2B79F5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = (R) => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
const rad = (g) => (g * Math.PI) / 180;

function ponta(pai, x, y, a, tam = 5, cls = 't') {   // an arrowhead that ends at (x, y), pointing along angle a
  const f = (d) => `${P1(x - tam * Math.cos(a + d))} ${P1(y - tam * Math.sin(a + d))}`;
  return el('path', { class: cls, d: `M${f(-0.42)} L${P1(x)} ${P1(y)} L${f(0.42)}` }, pai);
}

// Ballistic deposition: each dot falls from above and rests on what is already there. The same pile as a real heap.
function monte(R, tamanhos, { x0, x1, cx, sx, base }) {
  const passo = 1.5, n = Math.ceil((x1 - x0) / passo) + 2;
  const topo = new Float32Array(n).fill(base);
  const alt = (x, r) => {                                  // height of the pile under a dot of radius r at x
    const a = Math.max(0, Math.floor((x - r - x0) / passo)), b = Math.min(n - 1, Math.ceil((x + r - x0) / passo));
    let y = base;
    for (let i = a; i <= b; i++) y = Math.min(y, topo[i]);
    return { y, a, b };
  };
  return tamanhos.map((item) => {
    const r = typeof item === 'number' ? item : item.r, sxx = typeof item === 'number' ? sx : item.sx;
    let x = Math.min(x1, Math.max(x0, cx + gauss(R) * sxx));
    for (let k = 0; k < 70; k++) {                         // a dot rolls downhill until it sits in a hollow
      const c = alt(x, r * 0.3).y, e = alt(x - r * 2, r * 0.3).y, d = alt(x + r * 2, r * 0.3).y;
      if (e > c + r * 0.55 && e >= d) x -= r * 0.7;
      else if (d > c + r * 0.55) x += r * 0.7;
      else break;
      x = Math.min(x1, Math.max(x0, x));
    }
    const { y: ya, a, b } = alt(x, r);
    const y = ya - r;
    for (let i = a; i <= b; i++) topo[i] = Math.min(topo[i], y - r * 0.9);
    return { x, y, r };
  });
}

/* ---------- vendor scripts (no network, no CDN); another chapter may have loaded them already ---------- */
const VENDOR = (nome) => new URL(`../vendor/${nome}`, import.meta.url).href;
function esperar(pronto, src, ms = 8000) {
  return new Promise((ok, erro) => {
    if (pronto()) return ok();
    if (![...document.scripts].some((s) => s.src === src)) {
      const s = document.createElement('script');
      s.src = src; s.async = false; s.onerror = () => erro(new Error('cannot load ' + src));
      document.head.appendChild(s);
    }
    const t0 = performance.now();
    const olha = () => (pronto() ? ok() : performance.now() - t0 > ms ? erro(new Error('timeout ' + src)) : setTimeout(olha, 25));
    olha();
  });
}
async function carregarGsap() {
  await esperar(() => window.gsap, VENDOR('gsap.min.js'));
  await esperar(() => window.DrawSVGPlugin, VENDOR('DrawSVGPlugin.min.js'));
  window.gsap.registerPlugin(window.DrawSVGPlugin);
  return window.gsap;
}

/* ---------- shared pieces of the drawings ---------- */
function defs() {
  const hat = (id, linhas, extra = '', s = 3) => `<pattern id="cm-${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" ${extra}><rect width="${s}" height="${s}" class="cm-fp"/>${linhas(s)}</pattern>`;
  const V = (s) => `<path d="M${s / 2} 0V${s}" class="cm-hl"/>`;
  const H = (s) => `<path d="M0 ${s / 2}H${s}" class="cm-hl"/>`;
  const VH = (s) => V(s) + H(s);
  return `<svg class="cm-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    ${hat('pv', V)}${hat('ph', H)}${hat('pd', V, 'patternTransform="rotate(45)"')}${hat('pe', V, 'patternTransform="rotate(-45)"')}
    ${hat('px', VH)}${hat('po', VH, 'patternTransform="rotate(45) scale(.7)"')}
    ${hat('pw', V, 'patternTransform="rotate(-30)"', 4.6)}${hat('pf', H, '', 4.4)}${hat('pg', V, '', 4.4)}
    <pattern id="cm-pp" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" class="cm-fp"/><circle cx="1" cy="1" r=".8" class="cm-fi"/><circle cx="3" cy="3" r=".8" class="cm-fi"/></pattern>
    <pattern id="cm-pr" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="3" class="cm-fp"/><path d="M1.5 0V3" class="cm-hr"/></pattern>
    <pattern id="cm-pc" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M2 0V4" class="cm-hl cm-fina"/></pattern>
  </defs></svg>`;
}

function chao(svg, comSeta) {                         // the ground line is the thread that runs through the four plates
  const g = el('g', { class: 'cm-chao' }, svg);
  el('path', { class: 't2 cm-base', d: `M0 ${CHAO} H${LARG}` }, g);
  el('path', { class: 't2 cm-base', d: `M0 ${CHAO + 3} H${LARG}` }, g);
  el('rect', { x: 0, y: CHAO + 5, width: LARG, height: 14, fill: 'url(#cm-pc)', opacity: 0.5 }, g);
  const fio = el('path', { class: 't cm-fio', d: `M0 ${CHAO} H${LARG - 2}` }, g);
  const fio2 = el('path', { class: 't2 cm-fio', d: `M0 ${CHAO + 3} H${LARG - 2}` }, g);
  const seta = comSeta ? el('path', { class: 't cm-seta', d: `M${LARG - 15} ${CHAO - 7} L${LARG - 3} ${CHAO} L${LARG - 15} ${CHAO + 7}` }, g) : null;
  return { fio: [fio, fio2], seta };
}

function laje(pai, w, h, d, pad, cls = '') {          // a layer, drawn as a slab with a hatched front and a darker side
  const g = el('g', { class: 'cm-laje ' + cls }, pai);
  const e = d * 0.72;
  el('path', { class: 'cm-top', d: `M${-w / 2} ${-h / 2} L${-w / 2 + d} ${-h / 2 - e} L${w / 2 + d} ${-h / 2 - e} L${w / 2} ${-h / 2} Z` }, g);
  el('path', { class: 'cm-lado', fill: 'url(#cm-po)', d: `M${w / 2} ${-h / 2} L${w / 2 + d} ${-h / 2 - e} L${w / 2 + d} ${h / 2 - e} L${w / 2} ${h / 2} Z` }, g);
  el('rect', { class: 'cm-frente', fill: `url(#cm-p${pad})`, x: -w / 2, y: -h / 2, width: w, height: h }, g);
  return g;
}

/* ---------- I. Crawl ---------- */
function painel1(svg, C) {
  const { gsap, R } = C;
  const tl = gsap.timeline({ paused: true });
  const th = chao(svg, true);
  const g = el('g', {}, svg);
  const gEsp = el('g', {}, g), gSem = el('g', {}, g), gRaj = el('g', {}, g), gPil = el('g', {}, g), gNota = el('g', {}, g), gRaiz = el('g', {}, g);
  const raiz = { x: 160, y: 36 }, R1 = 94, SPAN = 70;
  const ang = (i) => rad(-SPAN + (2 * SPAN * i) / 37);       // measured from straight down
  const sem = (i, r) => ({ x: raiz.x + r * Math.sin(ang(i)), y: raiz.y + r * Math.cos(ang(i)) });
  const CH = 'abcdefghijklmnopqrstuvwxyz0123456789-_';

  const espigas = [], pontos = [];
  for (let i = 0; i < 38; i++) {
    const p = sem(i, R1);
    espigas.push(el('path', { class: 't3', d: `M${raiz.x} ${raiz.y} L${P1(p.x)} ${P1(p.y)}` }, gEsp));
    pontos.push(el('circle', { class: 'cm-ponto', cx: P1(p.x), cy: P1(p.y), r: 1.9 }, gSem));
  }
  const letras = [0, 25, 35, 37].map((i) => {
    const p = sem(i, R1 + 10), t = el('text', { class: 'cm-mono cm-pq', x: P1(p.x), y: P1(p.y + 3), 'text-anchor': 'middle' }, gSem);
    t.textContent = CH[i];
    return t;
  });
  const tSementes = el('text', { class: 'cm-tx', x: 314, y: 38, 'text-anchor': 'end', 'data-k': 'seeds' }, gNota);
  const ligSem = el('path', { class: 't3 cm-lig', d: `M${P1(sem(34, R1).x + 6)} ${P1(sem(34, R1).y - 8)} Q${P1(sem(34, R1).x + 18)} ${P1(sem(34, R1).y - 22)} 262 42` }, gNota);

  // three prefixes fill the cap and split into their 38 children; one child splits again (the paper's example, py)
  const rajadas = [4, 15, 28].map((idx) => {
    const Pn = sem(idx, R1), g0 = el('g', {}, gRaj), raios = [], pontas = [];
    for (let j = 0; j < 38; j++) {
      const a = ang(idx) + rad(96) * (j / 37 - 0.5), L = 23 + 9 * R();
      const q = { x: Pn.x + L * Math.sin(a), y: Pn.y + L * Math.cos(a) };
      raios.push(el('path', { class: 't3', d: `M${P1(Pn.x)} ${P1(Pn.y)} L${P1(q.x)} ${P1(q.y)}` }, g0));
      pontas.push(q);
    }
    const anel = el('circle', { class: 'cm-ouro', cx: P1(Pn.x), cy: P1(Pn.y), r: 6.5 }, g0);
    return { Pn, raios, pontas, anel, idx };
  });
  const py = rajadas[1], q0 = py.pontas[24];
  const aPy = ang(15) + rad(96) * (24 / 37 - 0.5);
  const micro = { raios: [], pontas: [] };
  for (let j = 0; j < 38; j++) {
    const a = aPy + rad(120) * (j / 37 - 0.5), L = 9 + 4 * R();
    const q = { x: q0.x + L * Math.sin(a), y: q0.y + L * Math.cos(a) };
    micro.raios.push(el('path', { class: 't3', d: `M${P1(q0.x)} ${P1(q0.y)} L${P1(q.x)} ${P1(q.y)}` }, gRaj));
    micro.pontas.push(q);
  }
  const tCap = el('text', { class: 'cm-mono cm-pq cm-forte cm-halo', x: 6, y: P1(rajadas[0].Pn.y - 36), 'data-k': 'cap' }, gNota);
  const ligCap = el('path', { class: 't3 cm-lig', d: `M${P1(rajadas[0].Pn.x - 3)} ${P1(rajadas[0].Pn.y - 7)} Q${P1(rajadas[0].Pn.x - 12)} ${P1(rajadas[0].Pn.y - 30)} 52 ${P1(rajadas[0].Pn.y - 35)}` }, gNota);
  const rotP = el('text', { class: 'cm-mono cm-pq cm-forte', x: P1(py.Pn.x - 9), y: P1(py.Pn.y - 12), 'text-anchor': 'end' }, gNota); rotP.textContent = 'p';
  const rotPy = el('text', { class: 'cm-mono cm-pq cm-forte', x: P1(q0.x + 9), y: P1(q0.y - 2), 'text-anchor': 'start' }, gNota); rotPy.textContent = 'py';

  // the root: a magnifier over the public search API
  el('circle', { class: 'cm-raiz', cx: raiz.x, cy: raiz.y, r: 6 }, gRaiz);
  el('path', { class: 't', d: `M${raiz.x + 4.4} ${raiz.y - 4.4} L${raiz.x + 10} ${raiz.y - 10}` }, gRaiz);
  const tApi = el('text', { class: 'cm-tx', x: raiz.x + 15, y: raiz.y - 9, 'data-k': 'api' }, gNota);

  // the repositories: one dot each, most of them tiny, a few giants (sizes are a sketch of the heavy tail)
  const tam = [];
  for (let i = 0; i < 360; i++) tam.push(1.05 + R() * 0.5);
  for (let i = 0; i < 22; i++) tam.push(2 + R() * 0.8);
  const gigantes = [5.6, 5, 4.6, 4.2, 3.8, 3.5, 3.2];
  const pilha = monte(R, [...tam, ...gigantes.map((r) => ({ r, sx: 9 }))], { x0: 30, x1: 290, cx: 160, sx: 44, base: CHAO - 1 });
  const fontes = [...rajadas.flatMap((r) => r.pontas), ...micro.pontas];
  const ordem = pilha.map((_, i) => i).filter((i) => i < tam.length).sort(() => R() - 0.5);
  const nTam = tam.length;
  const dots = pilha.map((p, i) => {
    const gig = i >= nTam, med = !gig && p.r > 2;
    const c = el('circle', { class: gig ? 'cm-gig' : med ? 'cm-med' : 'cm-ponto', cx: P1(p.x), cy: P1(p.y), r: P1(p.r) }, gPil);
    if (gig || med) c.setAttribute('fill', 'url(#cm-pd)');
    return c;
  });
  gsap.set(dots, { opacity: 0 });

  // the two notes on the heavy tail
  const gx = gigantes.map((_, k) => pilha[nTam + k].x).reduce((a, b) => a + b) / gigantes.length;
  const gy = gigantes.map((_, k) => pilha[nTam + k].y).reduce((a, b) => a + b) / gigantes.length;
  const t1 = el('text', { class: 'cm-tx cm-forte', x: 6, y: 176, 'data-k': 'gigantes' }, gNota);
  const t2 = el('text', { class: 'cm-tx', x: 6, y: 191, 'data-k': 'gigantes2' }, gNota);
  const lig1 = el('path', { class: 't3 cm-lig', d: `M96 184 Q${P1(gx - 28)} 184 ${P1(gx - 6)} ${P1(gy - 4)}` }, gNota);
  const menor = pilha.slice(0, nTam).reduce((a, p) => (p.x > a.x && p.y > CHAO - 14 ? p : a), { x: 0 });
  const t3 = el('text', { class: 'cm-tx', x: 314, y: 232, 'text-anchor': 'end', 'data-k': 'mediana' }, gNota);
  const lig2 = el('path', { class: 't3 cm-lig', d: `M303 238 Q${P1(menor.x + 26)} 250 ${P1(menor.x + 2)} ${P1(menor.y - 1)}` }, gNota);

  /* the timeline */
  gsap.set([...espigas, ...rajadas.flatMap((r) => r.raios), ...micro.raios], { drawSVG: '0%' });
  gsap.set([...pontos, ...letras, tSementes, ligSem, tCap, ligCap, rotP, rotPy, tApi, t1, t2, t3, lig1, lig2, gRaiz], { opacity: 0 });
  gsap.set(rajadas.map((r) => r.anel), { scale: 0, transformOrigin: '50% 50%' });
  tl.fromTo(th.fio, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut' }, 0);
  if (th.seta) tl.fromTo(th.seta, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7);
  tl.fromTo(gRaiz, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 0.1);
  tl.to(espigas, { drawSVG: '100%', duration: 0.55, ease: 'power2.out', stagger: 0.012 }, 0.35);
  tl.to(pontos, { opacity: 1, duration: 0.2, stagger: 0.012 }, 0.55);
  tl.to([...letras, tSementes, ligSem, tApi], { opacity: 1, duration: 0.4 }, 1.0);
  rajadas.forEach((r, k) => {
    const t = 1.3 + k * 0.28;
    tl.to(r.anel, { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }, t);
    tl.to(r.raios, { drawSVG: '100%', duration: 0.45, ease: 'power2.out', stagger: 0.008 }, t + 0.25);
  });
  tl.to([tCap, ligCap, rotP], { opacity: 1, duration: 0.3 }, 1.55);
  tl.to(micro.raios, { drawSVG: '100%', duration: 0.35, ease: 'power2.out', stagger: 0.006 }, 2.25);
  tl.to(rotPy, { opacity: 1, duration: 0.3 }, 2.3);
  tl.fromTo(C.c.consultas, { v: 0 }, { v: C.c.consultas.ate, duration: 2.4, ease: 'power1.inOut', onUpdate: () => C.pintar(C.c.consultas) }, 0.5);
  // the rain of repositories
  pilha.forEach((p, i) => {
    const gig = i >= nTam;
    const t0 = gig ? 3.45 + (i - nTam) * 0.12 : 1.85 + (ordem.indexOf(i) / nTam) * 1.55;
    const s = fontes[Math.floor(R() * fontes.length)], dur = 0.55 + 0.2 * R() + (p.y - s.y) / 520;
    tl.set(dots[i], { opacity: 1, attr: { cx: P1(s.x), cy: P1(s.y) } }, t0);
    tl.to(dots[i], { attr: { cx: P1(p.x) }, duration: dur, ease: 'none' }, t0);
    tl.to(dots[i], { attr: { cy: P1(p.y) }, duration: dur, ease: 'power2.in' }, t0);
  });
  tl.fromTo(C.c.repos, { v: 0 }, { v: C.c.repos.ate, duration: 2.1, ease: 'power1.inOut', onUpdate: () => C.pintar(C.c.repos) }, 2.0);
  tl.fromTo(C.c.pulls, { v: 0 }, { v: C.c.pulls.ate, duration: 1.4, ease: 'power2.out', onUpdate: () => C.pintar(C.c.pulls) }, 3.0);
  tl.to([t1, t2, lig1], { opacity: 1, duration: 0.45 }, 4.15);
  tl.fromTo(lig1, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, 4.15);
  tl.fromTo(dots.slice(nTam), { scale: 1 }, { scale: 1.45, duration: 0.22, yoyo: true, repeat: 1, transformOrigin: '50% 50%', stagger: 0.04 }, 4.2);
  tl.to([t3, lig2], { opacity: 1, duration: 0.45 }, 4.5);
  tl.fromTo(lig2, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, 4.5);
  tl.set({}, {}, 5.1);
  return { tl, dur: 5.1 };
}

/* ---------- II. Layer graph ---------- */
function painel2(svg, C) {
  const { gsap } = C;
  const tl = gsap.timeline({ paused: true });
  const th = chao(svg, true);
  const g = el('g', {}, svg);
  const gArestas = el('g', {}, g), gFant = el('g', {}, g), gLig = el('g', {}, g), gLajes = el('g', {}, g), gTxt = el('g', {}, g);
  const W = 54, H = 13, DD = 6, E = DD * 0.72;
  const PAD = { L0: 'v', L1: 'h', A2: 'd', A3: 'x', A4: 'w', B2: 'e', B3: 'p', C1: 'f', C2: 'o', C3: 'g' };     // same hatch, same layer
  const FIM = { L0: [160, 276], L1: [100, 234], C1: [222, 234], A2: [62, 192], B2: [138, 192], C2: [222, 192], A3: [62, 150], B3: [138, 150], C3: [222, 150], A4: [62, 108] };
  const PAI = { L1: 'L0', C1: 'L0', A2: 'L1', B2: 'L1', C2: 'C1', A3: 'A2', B3: 'B2', C3: 'C2', A4: 'A3' };
  const pilhas = [{ x: 62, c: ['L0', 'L1', 'A2', 'A3', 'A4'] }, { x: 160, c: ['L0', 'L1', 'B2', 'B3'] }, { x: 258, c: ['L0', 'C1', 'C2', 'C3'] }];
  const visto = {}, insts = [];
  pilhas.forEach((p, si) => p.c.forEach((id, k) => {
    const dup = !!visto[id]; visto[id] = true;
    insts.push({ id, k, si, dup, g: laje(gLajes, W, H, DD, PAD[id]), x0: p.x, yc: 288 - H / 2 - k * (H + 0.8), ye: 288 - H / 2 - k * (H + 10) });
  }));
  // dashed links between the copies of one layer
  const grupos = {};
  insts.forEach((s) => (grupos[s.id] = grupos[s.id] || []).push(s));
  const ligas = [];
  for (const id of ['L0', 'L1']) {
    const a = grupos[id];
    for (let i = 0; i + 1 < a.length; i++) {
      const y = a[i].ye;
      ligas.push(el('path', { class: 't3 cm-lig', d: `M${a[i].x0 + W / 2 + DD + 2} ${P1(y)} H${a[i + 1].x0 - W / 2 - 2}` }, gLig));
    }
  }
  // the tree the layers settle into
  const arestas = [], pontasE = [];
  for (const [filho, pai] of Object.entries(PAI)) {
    const [px, py] = FIM[pai], [cx, cy] = FIM[filho];
    const x0 = px + 3, y0 = py - H / 2 - E, x1 = cx + 3, y1 = cy + H / 2;
    const m = (y0 + y1) / 2;
    arestas.push(el('path', { class: 't', d: `M${x0} ${P1(y0)} C${x0} ${P1(m)} ${x1} ${P1(m)} ${x1} ${P1(y1 + 1)}` }, gArestas));
    pontasE.push(ponta(gArestas, x1, y1, -Math.PI / 2, 4.6));
  }
  const fantasmas = [[62, 66, 62, 108], [138, 108, 138, 150], [138, 66, 138, 108], [222, 108, 222, 150], [222, 66, 222, 108]];   // the forest goes on
  const fant = fantasmas.map(([x, y, px, py]) => {
    const gg = el('g', { class: 'cm-fant' }, gFant);
    el('g', { transform: `translate(${x} ${y})` }, gg)
      .appendChild(el('path', { class: 't3', d: `M${-W / 2} ${-H / 2} h${W} v${H} h${-W} Z M${-W / 2} ${-H / 2} l${DD} ${-E} h${W} l${-DD} ${E} M${W / 2} ${-H / 2} l${DD} ${-E} v${H} l${-DD} ${E}` }));
    el('path', { class: 't3', d: `M${px + 3} ${P1(py - H / 2 - E)} V${P1(y + H / 2 + 1)}` }, gg);
    return gg;
  });
  const tFloresta = el('text', { class: 'cm-tx cm-halo', x: 160, y: 34, 'text-anchor': 'middle', 'data-k': 'floresta' }, gTxt);
  const tBase = el('text', { class: 'cm-mono cm-pq cm-halo', x: 126, y: 271, 'text-anchor': 'end' }, gTxt); tBase.textContent = 'IS_BASE_OF';
  const ligB = el('path', { class: 't3 cm-lig', d: 'M128 268 L134 258' }, gTxt);
  const tComp = el('text', { class: 'cm-tx cm-halo', x: 200, y: 283, 'data-k': 'compartilhada' }, gTxt);
  const ligC = el('path', { class: 't3 cm-lig', d: 'M193 279 L198 279' }, gTxt);

  /* the timeline */
  gsap.set(arestas, { drawSVG: '0%' });
  gsap.set([...pontasE, ...fant, tFloresta, tBase, ligB, tComp, ligC], { opacity: 0 });
  gsap.set(ligas, { drawSVG: '0%' });
  tl.fromTo(th.fio, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut' }, 0);
  if (th.seta) tl.fromTo(th.seta, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7);
  insts.forEach((s) => {
    gsap.set(s.g, { x: s.x0, y: s.yc - 40, opacity: 0 });
    tl.to(s.g, { y: s.yc, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.2 + s.k * 0.1 + s.si * 0.14);
    tl.to(s.g, { y: s.ye, duration: 0.6, ease: 'power2.inOut' }, 1.35);
  });
  tl.to(ligas, { drawSVG: '100%', duration: 0.5, ease: 'power1.out', stagger: 0.1 }, 1.95);
  tl.to(ligas, { opacity: 0, duration: 0.3 }, 3.05);
  insts.forEach((s) => {
    const [x, y] = FIM[s.id];
    tl.to(s.g, { x, y, duration: 0.95, ease: 'power2.inOut' }, 2.55);
    if (s.dup) tl.to(s.g, { opacity: 0, duration: 0.12 }, 3.38);
  });
  tl.to(arestas, { drawSVG: '100%', duration: 0.42, ease: 'power1.out', stagger: 0.11 }, 3.55);
  tl.to(pontasE, { opacity: 1, duration: 0.15, stagger: 0.11 }, 3.85);
  tl.to([tBase, ligB], { opacity: 1, duration: 0.4 }, 4.2);
  tl.to([tComp, ligC], { opacity: 1, duration: 0.4 }, 4.35);
  tl.to(fant, { opacity: 0.6, duration: 0.5, stagger: 0.1 }, 4.4);
  tl.to(tFloresta, { opacity: 1, duration: 0.5 }, 4.7);
  tl.fromTo(C.c.nos, { v: 0 }, { v: C.c.nos.ate, duration: 2.0, ease: 'power2.out', onUpdate: () => C.pintar(C.c.nos) }, 2.6);
  tl.fromTo(C.c.ligacoes, { v: 0 }, { v: C.c.ligacoes.ate, duration: 1.6, ease: 'power2.out', onUpdate: () => C.pintar(C.c.ligacoes) }, 3.5);
  tl.set({}, {}, 5.2);
  return { tl, dur: 5.2 };
}

/* ---------- III. Exposure ---------- */
function painel3(svg, C) {
  const { gsap, R, site } = C;
  const tl = gsap.timeline({ paused: true });
  const th = chao(svg, true);
  const g = el('g', {}, svg);
  const gRam = el('g', {}, g), gNos = el('g', {}, g), gPips = el('g', {}, g), gDisco = el('g', {}, g), gTxt = el('g', {}, g);
  const Dc = { x: 160, y: 250 }, rIn = 16;
  const f = site.fatos.intro;                                   // intro: alpine's own pulls and the pulls it reaches
  const RT = rIn * Math.sqrt(f.alpineReachPullsB / f.alpineOwnPullsB);   // areas in the ratio 11.8 to 83
  const topo = { x: Dc.x, y: Dc.y - RT };

  // the family of images built on alpine (a sketch; sizes stand for the pulls of each image)
  const N = [
    ['n0', 160, 168, 8, null],
    ['a', 92, 134, 5.6, 'n0'], ['b', 160, 122, 6.6, 'n0'], ['c', 228, 134, 5.6, 'n0'],
    ['a1', 52, 98, 4.2, 'a'], ['a2', 98, 94, 4.2, 'a'], ['b1', 132, 80, 4.4, 'b'], ['b2', 188, 84, 4.6, 'b'], ['c1', 224, 94, 4.2, 'c'], ['c2', 270, 100, 3.9, 'c'],
    ['a1a', 30, 60, 2.9, 'a1'], ['a1b', 66, 56, 2.9, 'a1'], ['a2a', 94, 52, 3.1, 'a2'], ['b1a', 118, 38, 3.1, 'b1'], ['b1b', 148, 42, 2.9, 'b1'],
    ['b2a', 182, 40, 3.1, 'b2'], ['b2b', 208, 46, 2.9, 'b2'], ['c1a', 240, 56, 3.1, 'c1'], ['c2a', 264, 62, 3.1, 'c2'], ['c2b', 294, 66, 2.7, 'c2'],
  ].map(([id, x, y, r, pai]) => ({ id, x, y, r, pai }));
  const por = Object.fromEntries(N.map((n) => [n.id, n]));
  const caminho = (n) => {                                       // from an image down the branches to alpine
    const pts = [n];
    for (let p = n.pai && por[n.pai]; p; p = p.pai && por[p.pai]) pts.push(p);
    pts.push(topo);
    let d = `M${P1(pts[0].x)} ${P1(pts[0].y)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2;
      d += ` C${P1(a.x)} ${P1(m)} ${P1(b.x)} ${P1(m)} ${P1(b.x)} ${P1(b.y)}`;
    }
    return d;
  };
  const ramos = N.map((n) => {
    const pai = n.pai ? por[n.pai] : topo, m = (n.y + pai.y) / 2;
    return el('path', { class: n.id === 'n0' ? 't cm-tronco' : 't', d: `M${P1(pai.x)} ${P1(pai.y)} C${P1(pai.x)} ${P1(m)} ${P1(n.x)} ${P1(m)} ${P1(n.x)} ${P1(n.y)}` }, gRam);
  });
  const caixas = N.map((n) => {
    const c = el('g', { transform: `translate(${n.x} ${n.y})` }, gNos);
    el('rect', { class: 'cm-no', x: -n.r * 1.2, y: -n.r * 0.9, width: 2.4 * n.r, height: 1.8 * n.r, fill: 'url(#cm-pd)' }, c);
    return c;
  });
  const alvos = N.map((n) => { const p = el('path', { d: caminho(n), fill: 'none', stroke: 'none' }, gPips); return { p, L: p.getTotalLength(), n }; });

  // alpine: a solid core (its own pulls) inside a hatched disc that grows as the pulls arrive
  const disco = el('circle', { class: 'cm-disco', cx: Dc.x, cy: Dc.y, r: rIn, fill: 'url(#cm-pd)' }, gDisco);
  const miolo = el('circle', { class: 'cm-miolo', cx: Dc.x, cy: Dc.y, r: rIn }, gDisco);
  const aro = el('circle', { class: 't3', cx: Dc.x, cy: Dc.y, r: rIn - 4 }, gDisco);
  const medalha = el('g', { transform: `translate(197 214)` }, gTxt);
  el('circle', { class: 'cm-ouro cm-cheio', r: 9.5 }, medalha);
  const um = el('text', { class: 'cm-mono cm-forte', x: 0, y: 4.5, 'text-anchor': 'middle', 'font-size': 13 }, medalha); um.textContent = '1';
  const tNome = el('text', { class: 'cm-mono cm-nome', x: 212, y: 219 }, gTxt); tNome.textContent = 'alpine';
  const tProp = el('text', { class: 'cm-tx', x: 100, y: 247, 'text-anchor': 'end', 'data-k': 'proprios' }, gTxt);
  const ligP = el('path', { class: 't3 cm-lig', d: `M106 249 L${Dc.x - 4} 252` }, gTxt);
  const tHer = el('text', { class: 'cm-tx', x: 214, y: 262, 'data-k': 'herdados' }, gTxt);
  const ligH = el('path', { class: 't3 cm-lig', d: `M${Dc.x + RT * 0.72} ${P1(Dc.y + RT * 0.6)} L208 266` }, gTxt);

  // the pulls: one dot per pull flows down to alpine
  const pips = [];
  alvos.forEach((a, i) => {
    const k = Math.max(1, Math.round(a.n.r * 0.62));
    for (let j = 0; j < k; j++) {
      const c = el('circle', { class: 'cm-ponto cm-pip', r: 2.3, cx: -10, cy: -10 }, gPips);
      pips.push({ c, a, t0: 0.5 + R() * 1.7 + (4 - a.n.r * 0.3) * 0.05, dur: 0.85 + 0.12 * (a.L / 60) });
    }
  });
  const prox = { k: 0 };
  const cresce = () => { const r = Math.sqrt(rIn * rIn + (RT * RT - rIn * rIn) * prox.k); disco.setAttribute('r', P1(r)); };

  /* the timeline */
  gsap.set([...ramos], { drawSVG: '0%' });
  gsap.set([...caixas, medalha, tNome, tProp, ligP, tHer, ligH], { opacity: 0 });
  gsap.set(pips.map((p) => p.c), { opacity: 0 });
  tl.fromTo(th.fio, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut' }, 0);
  if (th.seta) tl.fromTo(th.seta, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7);
  tl.fromTo(gDisco, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.1);
  tl.to(ramos, { drawSVG: '100%', duration: 0.5, ease: 'power1.out', stagger: 0.035 }, 0.3);
  tl.to(caixas, { opacity: 1, duration: 0.3, stagger: 0.035 }, 0.45);
  tl.to(tNome, { opacity: 1, duration: 0.3 }, 0.6);
  pips.forEach((p) => {
    const q = { v: 0 };
    tl.set(p.c, { opacity: 1 }, p.t0);
    tl.fromTo(q, { v: 0 }, {
      v: 1, duration: p.dur, ease: 'power1.in',
      onUpdate: () => { const pt = p.a.p.getPointAtLength(q.v * p.a.L); p.c.setAttribute('cx', P1(pt.x)); p.c.setAttribute('cy', P1(pt.y)); },
    }, p.t0);
    tl.set(p.c, { opacity: 0 }, p.t0 + p.dur);
  });
  tl.to(prox, { k: 1, duration: 2.5, ease: 'power1.inOut', onUpdate: cresce }, 1.1);
  tl.fromTo(C.c.expo, { v: 0 }, { v: C.c.expo.ate, duration: 2.5, ease: 'power1.inOut', onUpdate: () => C.pintar(C.c.expo) }, 1.1);
  tl.fromTo(medalha, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.4)' }, 3.75);
  tl.to([tProp, ligP, tHer, ligH], { opacity: 1, duration: 0.45 }, 3.95);
  tl.fromTo([ligP, ligH], { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4 }, 3.95);
  tl.set({}, {}, 4.6);
  return { tl, dur: 4.6, resetar: () => { prox.k = 0; cresce(); } };
}

/* ---------- IV. Scan ---------- */
function painel4(svg, C) {
  const { gsap, R, site } = C;
  const tl = gsap.timeline({ paused: true });
  const th = chao(svg, false);
  const g = el('g', {}, svg);
  const gTrilho = el('g', {}, g), gMaq = el('g', {}, g), gPilha = el('g', {}, g), gFeixes = el('g', {}, g), gLentes = el('g', {}, g), gCaixa = el('g', {}, g), gInstr = el('g', {}, g), gDados = el('g', {}, g);
  const Cx = 160, Cy = 118, RR = 66;
  const ICON = { Syft: 'layers', Trivy: 'shield-alert', Grype: 'shield-alert', 'OSV-Scanner': 'shield-alert', Dockle: 'check', TruffleHog: 'key-round' };
  const NOMES = [['Syft', 'dSyft'], ['Trivy', 'dTrivy'], ['Grype', 'dGrype'], ['OSV-Scanner', 'dOSV'], ['Dockle', 'dDockle'], ['TruffleHog', 'dTruffle']];
  const lentes = NOMES.map(([nome, dk], i) => {
    const a = rad(-90 + 60 * i), x = Cx + RR * Math.cos(a), y = Cy + RR * Math.sin(a);
    const gl = el('g', { class: 'cm-lente', tabindex: 0, role: 'img', 'data-dica': dk, 'data-nome': nome, transform: `translate(${P1(x)} ${P1(y)})` }, gLentes);
    const nucleo = el('g', {}, gl);
    el('circle', { class: 'cm-lente-fundo', r: 14 }, nucleo);
    el('circle', { class: 't3', r: 11 }, nucleo);
    const ic = el('g', { class: 'cm-icone', transform: 'translate(-7 -7) scale(.583)' }, nucleo);
    ic.innerHTML = (window.ICONES_TRACO && window.ICONES_TRACO[ICON[nome]]) || '';
    const lado = i === 0 ? 'cima' : i === 3 ? 'baixo' : i < 3 ? 'dir' : 'esq';
    const tx = lado === 'dir' ? 19 : lado === 'esq' ? -19 : 0;
    const ty = lado === 'cima' ? -20 : lado === 'baixo' ? 27 : 4;
    const t = el('text', { class: 'cm-mono cm-pq cm-halo', x: tx, y: ty, 'text-anchor': lado === 'dir' ? 'start' : lado === 'esq' ? 'end' : 'middle' }, gl);
    t.textContent = nome;
    const feixe = el('path', { class: 'cm-feixe', d: `M${P1(x)} ${P1(y)} L${Cx} ${Cy}` }, gFeixes);
    return { gl, nucleo, x, y, feixe };
  });

  // the conveyor and the crate that is being read
  const trilho = el('path', { class: 't3 cm-trilho', d: `M0 ${Cy + 15} H${LARG}` }, gTrilho);
  const caixa = laje(gCaixa, 34, 22, 7, 'x', 'cm-caixa');
  el('path', { class: 't3', d: 'M-17 -4 H17' }, caixa);
  gsap.set(caixa, { x: -40, y: Cy + 3 });
  // thirteen machines
  const maq = Array.from({ length: 13 }, (_, i) => {
    const m = el('g', { class: 'cm-maq', transform: `translate(${P1(9 + i * 7.6)} ${CHAO - 19})` }, gMaq);
    el('rect', { class: 'cm-maq-c', x: 0, y: 0, width: 5.6, height: 17 }, m);
    el('path', { class: 'cm-maq-l', d: 'M1.4 4 H4.2 M1.4 8 H4.2 M1.4 12 H4.2' }, m);
    return m;
  });
  const zonaMaq = el('rect', { x: 4, y: CHAO - 26, width: 104, height: 28, fill: 'none', 'data-dica': 'dMaq', class: 'cm-zona', tabindex: 0, role: 'img' }, gMaq);
  // the findings pile up as red specks
  const NP = 140, R0 = 1.15;
  const monta = monte(R, Array.from({ length: NP }, () => R0 + R() * 0.55), { x0: 108, x1: 228, cx: 165, sx: 24, base: CHAO - 1 });
  const specks = monta.map((p) => el('circle', { class: 'cm-vm-p', cx: P1(p.x), cy: P1(p.y), r: P1(p.r) }, gPilha));
  gsap.set(specks, { opacity: 0 });
  // two small instruments: a clock for the median time, a ring for the share of pulls
  const relogio = el('g', { class: 'cm-instr', transform: 'translate(30 32)', tabindex: 0, role: 'img', 'data-dica': 'dRelogio' }, gInstr);
  el('circle', { class: 't', r: 14 }, relogio); el('circle', { class: 't3', r: 11 }, relogio);
  for (let k = 0; k < 12; k++) { const a = rad(30 * k); el('path', { class: 't3', d: `M${P1(9.5 * Math.sin(a))} ${P1(-9.5 * Math.cos(a))} L${P1(11 * Math.sin(a))} ${P1(-11 * Math.cos(a))}` }, relogio); }
  const ponteiro = el('path', { class: 't', d: 'M0 0 V-9' }, relogio);
  el('circle', { class: 'cm-ponto', r: 1.6 }, relogio);
  const tRel = el('text', { class: 'cm-tx cm-forte', x: 30, y: 62, 'text-anchor': 'middle' }, gInstr);
  const arcoG = el('g', { class: 'cm-instr', transform: 'translate(290 32)', tabindex: 0, role: 'img', 'data-dica': 'dArco' }, gInstr);
  el('circle', { class: 't3', r: 14 }, arcoG);
  const arco = el('circle', { class: 'cm-arco', r: 11.5, transform: 'rotate(-90)' }, arcoG);
  el('circle', { class: 't3', r: 8.8 }, arcoG);
  const tArc = el('text', { class: 'cm-tx cm-forte', x: 290, y: 62, 'text-anchor': 'middle' }, gInstr);
  // the dataset
  const dados = el('g', { class: 'cm-dados', transform: 'translate(250 258) scale(1.65)', tabindex: 0, role: 'img', 'data-dica': 'dDados' }, gDados);
  const dic = el('g', { class: 'cm-icone cm-icone-d' }, dados);
  dic.innerHTML = (window.ICONES_TRACO && window.ICONES_TRACO.database) || '';
  const tDados = el('text', { class: 'cm-mono cm-pq cm-forte', x: 271, y: 250, 'text-anchor': 'middle' }, gDados); tDados.textContent = `${site.fatos.paper.datasetSize}`;
  const aDados = el('path', { class: 't3 cm-lig', d: `M218 280 Q232 268 246 276` }, gDados);
  const pDados = ponta(gDados, 247, 276.6, 0.55, 4.2, 't3');

  const upd = () => {
    tRel.textContent = `${site.fmt(site.fatos.scan.medianScanS)} s`;
    tArc.textContent = `${site.fmt(site.fatos.scan.pullSharePct, 1)}%`;
  };
  upd();

  /* the timeline: four crates go through the six scanners, the findings fall and pile up */
  const CICLO = 0.92, N_CAIXAS = 4, T0 = 0.85;
  const ate = site.fatos.scan.repos;
  gsap.set([...lentes.map((l) => l.gl), ...maq, relogio, arcoG, tRel, tArc, dados, tDados, aDados, pDados, trilho], { opacity: 0 });
  gsap.set(lentes.map((l) => l.feixe), { drawSVG: '0% 0%', opacity: 0 });
  gsap.set(arco, { drawSVG: '0%' });
  tl.fromTo(th.fio, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut' }, 0);
  tl.to(trilho, { opacity: 1, duration: 0.4 }, 0.1);
  tl.to(lentes.map((l) => l.gl), { opacity: 1, duration: 0.3, stagger: 0.07 }, 0.2);
  tl.fromTo(lentes.map((l) => l.nucleo), { scale: 0.3, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.07 }, 0.2);
  tl.to(maq, { opacity: 1, duration: 0.2, stagger: 0.04 }, 0.25);
  tl.to([relogio, tRel, arcoG, tArc], { opacity: 1, duration: 0.4 }, 0.5);
  tl.to(arco, { drawSVG: `${site.fatos.scan.pullSharePct}%`, duration: 1.4, ease: 'power2.out' }, 0.7);
  let k = 0;
  for (let c = 0; c < N_CAIXAS; c++) {
    const t = T0 + c * CICLO;
    tl.fromTo(caixa, { x: -40, opacity: 1 }, { x: Cx, duration: 0.34, ease: 'power2.out' }, t);
    const ultima = c === N_CAIXAS - 1;
    lentes.forEach((l, i) => {
      tl.fromTo(l.feixe, { drawSVG: '0% 0%', opacity: 1 }, { drawSVG: '0% 100%', duration: 0.1, ease: 'none', immediateRender: false }, t + 0.36 + i * 0.045);
      if (ultima) tl.to(l.feixe, { opacity: 0.4, duration: 0.4 }, t + 0.62 + i * 0.03);          // the last crate stays under the six beams
      else tl.to(l.feixe, { drawSVG: '100% 100%', duration: 0.12, ease: 'none' }, t + 0.46 + i * 0.045);
      tl.fromTo(l.nucleo, { scale: 1 }, { scale: 1.18, duration: 0.09, yoyo: true, repeat: 1, transformOrigin: '50% 50%', immediateRender: false }, t + 0.36 + i * 0.045);
    });
    tl.fromTo(ponteiro, { rotation: 0 }, { rotation: ultima ? 0 : 360, duration: CICLO * 0.9, ease: 'none', transformOrigin: '50% 100%', immediateRender: false }, t);
    if (!ultima) tl.to(caixa, { x: LARG + 40, duration: 0.3, ease: 'power2.in' }, t + 0.66);
    // the specks of this crate burst out and fall on the pile
    const por = Math.ceil(NP / N_CAIXAS);
    for (let j = 0; j < por && k < NP; j++, k++) {
      const p = monta[k], s = specks[k], a = rad(-90 + (R() - 0.5) * 160), v = 18 + R() * 24;
      const mx = Cx + Math.cos(a) * v + (p.x - Cx) * 0.25, my = Cy + 4 + Math.sin(a) * v * 0.9;
      const t1 = t + 0.62 + R() * 0.14, d1 = 0.16 + R() * 0.06, d2 = 0.38 + (p.y - my) / 420 + R() * 0.1;
      tl.set(s, { opacity: 1, attr: { cx: P1(Cx + (R() - 0.5) * 8), cy: P1(Cy + 2) } }, t1);
      tl.to(s, { attr: { cx: P1(mx), cy: P1(my) }, duration: d1, ease: 'power2.out' }, t1);
      tl.to(s, { attr: { cx: P1(p.x) }, duration: d2, ease: 'none' }, t1 + d1);
      tl.to(s, { attr: { cy: P1(p.y) }, duration: d2, ease: 'power2.in' }, t1 + d1);
    }
  }
  const fimCaixas = T0 + N_CAIXAS * CICLO;
  tl.fromTo(C.c.achados, { v: 0 }, { v: C.c.achados.ate, duration: fimCaixas - T0 + 0.3, ease: 'power1.inOut', onUpdate: () => C.pintar(C.c.achados) }, T0 + 0.6);
  tl.fromTo(C.c.imagens, { v: 0 }, { v: C.c.imagens.ate, duration: fimCaixas - T0, ease: 'power1.inOut', onUpdate: () => C.pintar(C.c.imagens) }, T0);
  tl.to([dados, tDados, aDados, pDados], { opacity: 1, duration: 0.5, stagger: 0.1 }, fimCaixas + 0.2);
  tl.fromTo(aDados, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, fimCaixas + 0.2);
  tl.set({}, {}, fimCaixas + 0.9);

  // afterwards, now and then the crate leaves and the next one comes in under the same six beams (no new specks)
  const volta = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.6 });
  volta.fromTo(caixa, { x: Cx }, { x: LARG + 40, duration: 0.3, ease: 'power2.in', immediateRender: false }, 0);
  volta.fromTo(lentes.map((l) => l.feixe), { opacity: 0.4 }, { opacity: 0, duration: 0.2, immediateRender: false }, 0);
  volta.fromTo(caixa, { x: -40 }, { x: Cx, duration: 0.34, ease: 'power2.out', immediateRender: false }, 0.7);
  lentes.forEach((l, i) => {
    volta.fromTo(l.feixe, { drawSVG: '0% 0%', opacity: 1 }, { drawSVG: '0% 100%', duration: 0.1, ease: 'none', immediateRender: false }, 1.06 + i * 0.045);
    volta.to(l.feixe, { opacity: 0.4, duration: 0.4 }, 1.32 + i * 0.03);
    volta.fromTo(l.nucleo, { scale: 1 }, { scale: 1.12, duration: 0.09, yoyo: true, repeat: 1, transformOrigin: '50% 50%', immediateRender: false }, 1.06 + i * 0.045);
  });
  return { tl, dur: fimCaixas + 0.9, volta, upd, resetar: () => { gsap.set(caixa, { x: -40 }); } };
}

/* ---------- the figure ---------- */
export async function iniciar(figura, site) {
  // until the new drawing is built, the old placeholder stays hidden, so no half-made state is ever on screen
  figura.style.visibility = 'hidden';
  site.css('cap-metodo');
  const folha = document.querySelector('link[data-cap-css="cap-metodo"]');
  const folhaPronta = new Promise((ok) => {
    if (!folha || folha.sheet) return ok();
    folha.addEventListener('load', ok, { once: true });
    folha.addEventListener('error', ok, { once: true });
    setTimeout(ok, 4000);
  });
  let gsap;
  try { [gsap] = await Promise.all([carregarGsap(), folhaPronta]); } catch (e) { console.error(e); figura.style.visibility = ''; return; }
  const secao = figura.closest('.capitulo');
  if (secao) secao.classList.add('cm-capitulo');
  figura.classList.add('cm');
  const F = site.fatos;
  const T = (k) => {
    const v = (D[site.lingua] && D[site.lingua][k] !== undefined) ? D[site.lingua][k] : D.en[k];
    return typeof v === 'function' ? v(site.fmt) : v;
  };

  const redo = site.icone('rotate-ccw', 15);
  const cab = (i, num, k) => `<header class="cm-cab"><span class="cm-num" aria-hidden="true">${num}</span><h3 id="cm-t${i}" data-k="${k}"></h3>
        <button class="cm-redo" type="button" data-ak="redo" data-i="${i - 1}">${redo}</button></header>`;
  figura.innerHTML = `${defs()}
    <div class="cm-placa" role="group" data-ak="alt">
      <div class="cm-paineis">
        <article class="cm-painel" data-i="0" aria-labelledby="cm-t1">
          ${cab(1, 'I', 't1')}
          <div class="cm-desenho"><svg viewBox="0 0 ${LARG} ${ALT}" aria-hidden="true" focusable="false"></svg></div>
          <div class="cm-leg">
            <p class="cm-grande" aria-hidden="true"><b data-c="repos"></b> <span data-k="u_repos"></span></p>
            <p class="cm-frase" data-k="f1"></p>
            <ul class="cm-miudos" aria-hidden="true">
              <li><b data-c="consultas"></b> <span data-k="u_consultas"></span></li>
              <li><b data-c="pulls"></b> <span data-k="u_pulls"></span></li>
            </ul>
            <p class="cm-sr" data-k="sr1"></p>
          </div>
        </article>
        <article class="cm-painel" data-i="1" aria-labelledby="cm-t2">
          ${cab(2, 'II', 't2')}
          <div class="cm-desenho"><svg viewBox="0 0 ${LARG} ${ALT}" aria-hidden="true" focusable="false"></svg></div>
          <div class="cm-leg">
            <p class="cm-grande" aria-hidden="true"><b data-c="ligacoes"></b> <span data-k="u_ligacoes"></span></p>
            <p class="cm-frase" data-k="f2"></p>
            <ul class="cm-miudos" aria-hidden="true">
              <li><b data-c="nos"></b> <span data-k="u_nos"></span></li>
            </ul>
            <p class="cm-sr" data-k="sr2"></p>
          </div>
        </article>
        <article class="cm-painel" data-i="2" aria-labelledby="cm-t3">
          ${cab(3, 'III', 't3')}
          <div class="cm-desenho"><svg viewBox="0 0 ${LARG} ${ALT}" aria-hidden="true" focusable="false"></svg></div>
          <div class="cm-leg">
            <p class="cm-grande" aria-hidden="true"><b data-c="expo"></b> <span data-k="u_expo"></span></p>
            <p class="cm-frase" data-k="f3"></p>
            <p class="cm-sr" data-k="sr3"></p>
          </div>
        </article>
        <article class="cm-painel cm-ultimo" data-i="3" aria-labelledby="cm-t4">
          ${cab(4, 'IV', 't4')}
          <div class="cm-desenho"><svg viewBox="0 0 ${LARG} ${ALT}" role="group" focusable="false" data-ak="t4"></svg></div>
          <div class="cm-leg">
            <p class="cm-grande cm-grande-vm" aria-hidden="true"><b data-c="achados"></b> <span data-k="u_achados"></span></p>
            <p class="cm-frase" data-k="f4"></p>
            <ul class="cm-miudos" aria-hidden="true">
              <li><b data-c="imagens"></b> <span data-k="u_imagens"></span>, <b data-c="parte"></b> <span data-k="u_parte"></span></li>
              <li><b data-c="maq"></b> <span data-k="u_maq"></span></li>
              <li><b data-c="med"></b> <span data-k="u_med"></span></li>
              <li><b data-c="dados"></b> <span data-k="u_dados"></span></li>
            </ul>
            <p class="cm-sr" data-k="sr4"></p>
          </div>
        </article>
      </div>
      <div class="cm-pe">
        <p class="cm-selo"><span class="selo-esquema" data-k="esquema"></span> <span data-k="esquemaNota"></span></p>
        <button class="cm-replay" type="button">${redo}<span data-k="replay"></span></button>
      </div>
      <div class="cm-dica" role="tooltip" hidden></div>
    </div>`;

  /* counters: each one a number that climbs while its drawing happens */
  const contadores = [];
  const pintar = (c) => { if (c.html) c.el.innerHTML = c.fm(c.v); else c.el.textContent = c.fm ? c.fm(c.v) : site.fmt(c.v, c.casas); };
  const c = {};
  const novo = (chave, ate, casas = 0, fm = null, html = false, fixo = false) => {
    const e = figura.querySelector(`[data-c="${chave}"]`);
    const o = { el: e, v: fixo ? ate : 0, ate, casas, fm, html, fixo };
    contadores.push(o); c[chave] = o; pintar(o);
    return o;
  };
  novo('repos', F.crawl.repositories);
  novo('consultas', F.crawl.prefixQueries);
  novo('pulls', Math.round(F.crawl.totalPulls / 1e8) / 10, 1);
  novo('ligacoes', F.crawl.edges);
  novo('nos', F.crawl.layerNodesM, 1);
  novo('expo', 8.3, 1, (v) => `\u2248 ${site.fmt(v, 1)} \u00d7 10<sup>10</sup>`, true);
  novo('achados', F.scan.findings);
  novo('imagens', F.scan.repos);
  novo('parte', F.scan.pullSharePct, 1, (v) => `${site.fmt(v, 1)}%`, false, true);
  novo('maq', F.scan.workers, 0, null, false, true);
  novo('med', F.scan.medianScanS, 0, (v) => `${site.fmt(v)} s`, false, true);
  novo('dados', 283, 0, () => F.paper.datasetSize, false, true);

  const rotular = () => {
    for (const n of figura.querySelectorAll('[data-k]')) {
      const txt = T(n.dataset.k);
      if (n instanceof SVGTextElement && txt.includes('|')) {
        const x = n.getAttribute('x');
        n.textContent = '';
        txt.split('|').forEach((linha, i) => { const s = el('tspan', { x, dy: i ? '1.16em' : '0' }, n); s.textContent = linha; });
      } else n.textContent = txt;
    }
    for (const n of figura.querySelectorAll('[data-ak]')) { const t = T(n.dataset.ak); n.setAttribute('aria-label', t); if (n.tagName === 'BUTTON') n.title = t; }
    for (const n of figura.querySelectorAll('.cm-lente')) n.setAttribute('aria-label', `${n.dataset.nome}. ${T(n.dataset.dica)}`);
    for (const n of figura.querySelectorAll('.cm-zona, .cm-instr, .cm-dados')) n.setAttribute('aria-label', T(n.dataset.dica));
    contadores.forEach(pintar);
    if (P4) P4.upd();
  };

  const C = { gsap, site, R: semente(20260802), c, pintar };
  const svgs = [...figura.querySelectorAll('.cm-desenho svg')];
  const P1p = painel1(svgs[0], C), P2p = painel2(svgs[1], C), P3p = painel3(svgs[2], C), P4 = painel4(svgs[3], C);
  const paineis = [P1p, P2p, P3p, P4].map((p, i) => Object.assign(p, { i, el: figura.querySelectorAll('.cm-painel')[i], visivel: false, iniciado: false }));
  rotular();
  site.aoTrocarLingua(rotular);
  figura.style.visibility = '';

  /* the little tooltip on the scanners, the machines and the instruments */
  const dica = figura.querySelector('.cm-dica'), placa = figura.querySelector('.cm-placa');
  const mostrar = (alvo) => {
    dica.textContent = T(alvo.dataset.dica);
    dica.hidden = false;
    const a = alvo.getBoundingClientRect(), b = placa.getBoundingClientRect();
    const w = dica.offsetWidth;
    dica.style.left = `${Math.max(6, Math.min(b.width - w - 6, a.left - b.left + a.width / 2 - w / 2))}px`;
    dica.style.top = `${a.top - b.top - dica.offsetHeight - 8}px`;
  };
  const esconder = () => { dica.hidden = true; };
  for (const n of figura.querySelectorAll('[data-dica]')) {
    n.addEventListener('pointerenter', () => mostrar(n));
    n.addEventListener('pointerleave', esconder);
    n.addEventListener('focus', () => mostrar(n));
    n.addEventListener('blur', esconder);
  }

  /* playing: a plate starts when it is on screen and the one before it is nearly done */
  const GATILHO = 0.66;                                            // the next plate starts when this fraction of the plate before it has played
  const reiniciar = (p) => {
    p.tl.pause(0, false);
    p.el.classList.remove('cm-ligado');
    for (const o of contadores) if (!o.fixo && o.el.closest('.cm-painel') === p.el) { o.v = 0; pintar(o); }
    if (p.resetar) p.resetar();
    p.tl.play(0);
  };
  const concluir = (p) => { p.el.classList.add('cm-ligado'); p.tl.pause(p.dur, false); for (const o of contadores) if (o.el.closest('.cm-painel') === p.el) { o.v = o.ate; pintar(o); } };
  const agendar = () => {
    for (const p of paineis) {
      if (p.iniciado || !p.visivel) continue;
      const ant = paineis[p.i - 1];
      if (ant && ant.visivel && (!ant.iniciado || ant.tl.time() < ant.dur * GATILHO)) continue;   // wait for the plate before it
      p.iniciado = true;
      if (site.reduzido) concluir(p); else reiniciar(p);
    }
  };
  for (const p of paineis) {
    p.tl.call(agendar, null, p.dur * GATILHO);
    p.tl.call(() => p.el.classList.add('cm-ligado'), null, p.dur * 0.3);        // the words and numbers appear once the drawing is under way
    p.tl.eventCallback('onComplete', () => { p.pronto = true; if (p.volta && p.visivel && !window.__capMetodoPara) p.volta.play(); });
  }
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const p = paineis[+e.target.dataset.i];
      p.visivel = e.isIntersecting;
      if (p.volta) { if (e.isIntersecting && p.pronto) p.volta.play(); else p.volta.pause(); }
    }
    agendar();
  }, { threshold: 0.35 });
  if (site.reduzido) paineis.forEach((p) => { p.iniciado = true; concluir(p); });   // no motion, every plate shows its final state
  else paineis.forEach((p) => io.observe(p.el));

  figura.querySelector('.cm-replay').addEventListener('click', () => {
    for (const p of paineis) { p.iniciado = false; p.pronto = false; p.el.classList.remove('cm-ligado'); if (p.volta) p.volta.pause(0); p.tl.pause(0, false); for (const o of contadores) if (!o.fixo && o.el.closest('.cm-painel') === p.el) { o.v = 0; pintar(o); } if (p.resetar) p.resetar(); }
    agendar();
  });
  for (const b of figura.querySelectorAll('.cm-redo')) b.addEventListener('click', () => {
    const p = paineis[+b.dataset.i]; p.iniciado = true; p.pronto = false; if (p.volta) p.volta.pause(0); reiniciar(p);
  });

  // a way to look at any moment of the drawing (used to check it by screenshots)
  window.__capMetodo = {
    ir(s) {
      window.__capMetodoPara = true;                 // no ambient loop while a screenshot is being taken
      let t0 = 0;
      for (const p of paineis) {
        p.iniciado = true; if (p.volta) p.volta.pause(0);
        p.tl.pause(Math.max(0, Math.min(p.dur, s - t0)), false);
        p.el.classList.toggle('cm-ligado', p.tl.time() >= p.dur * 0.3);
        t0 += p.dur * GATILHO;
      }
      for (const o of contadores) if (o.fixo) pintar(o);
    },
    fim() { window.__capMetodoPara = true; paineis.forEach((p) => { p.iniciado = true; if (p.volta) p.volta.pause(0); concluir(p); }); },
    paineis,
  };
}
