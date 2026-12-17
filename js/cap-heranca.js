// Chapter I. One line of a Dockerfile, FROM python:3.12, drops somebody else's tower of layers into
// production, flaw included. Then the same picture at the scale of alpine: many towers of images stand on
// one shared layer, the flaw in that layer inks every tower, and a ribbon counts the pulls it reaches
// (11.8 billion of alpine's own, about 71 billion through images built on it, about 83 billion in all).
// The towers are a schematic; the ribbon is drawn to scale. Numbers: Introduction of arXiv:2608.02669.
const C = 0.866;               // horizontal factor of the oblique view
const AZUL = '#12545a', VERM = '#b0262b';

const TXT = {
  en: {
    dockerfile: 'Your Dockerfile',
    producao: 'production',
    producaoSub: ['someone else’s image,', 'unmodified'],
    falhaA: ['every flaw in its layers', 'comes along'],
    construidas: ['images built on', 'alpine’s layers'],
    falhaB: ['a critical flaw', 'in alpine'],
    propria: 'own pulls', herdada: 'through images built on it',
    cerca: 'about', bi: 'billion',
    totalA: 'a critical flaw in alpine reaches about', totalB: 'billion pulls',
    esquema: 'Schematic',
    legenda: 'Pulls that reach alpine, about 83 billion in all (paper, Introduction).',
    replay: 'Play again',
    alt: (n) => `Schematic drawing in two parts, and a bar. A Dockerfile with one line, FROM python:3.12, brings into production a tower of layers that someone else published, one of them flawed, in red. Then many images built on alpine stand on one shared layer, and the flaw in it reaches all of them. The bar shows alpine’s own pulls, ${n.a} billion, and about ${n.b} billion more through images built on it, about ${n.c} billion in all.`,
  },
  pt: {
    dockerfile: 'Seu Dockerfile',
    producao: 'produção',
    producaoSub: ['a imagem de outra pessoa,', 'sem mudar nada'],
    falhaA: ['toda falha nas camadas', 'dela vem junto'],
    construidas: ['imagens construídas', 'sobre o alpine'],
    falhaB: ['uma falha crítica', 'no alpine'],
    propria: 'pulls próprios', herdada: 'pelas imagens construídas sobre ele',
    cerca: 'cerca de', bi: 'bilhões',
    totalA: 'uma falha crítica no alpine chega a cerca de', totalB: 'bilhões de pulls',
    esquema: 'Esquema',
    legenda: 'Pulls que chegam ao alpine, cerca de 83 bilhões no total (artigo, Introdução).',
    replay: 'Ver de novo',
    alt: (n) => `Desenho esquemático em duas partes, e uma barra. Um Dockerfile com uma linha, FROM python:3.12, leva para produção uma torre de camadas que outra pessoa publicou, uma delas com falha, em vermelho. Depois, muitas imagens construídas sobre o alpine ficam em cima de uma camada compartilhada, e a falha nela chega a todas. A barra mostra os pulls próprios do alpine, ${n.a} bilhões, e cerca de ${n.b} bilhões a mais pelas imagens construídas sobre ele, cerca de ${n.c} bilhões no total.`,
  },
  es: {
    dockerfile: 'Tu Dockerfile',
    producao: 'producción',
    producaoSub: ['la imagen de otra persona,', 'sin cambiar nada'],
    falhaA: ['toda falla en sus capas', 'viene con ella'],
    construidas: ['imágenes construidas', 'sobre alpine'],
    falhaB: ['una falla crítica', 'en alpine'],
    propria: 'pulls propios', herdada: 'por las imágenes construidas sobre ella',
    cerca: 'unos', bi: 'mil millones',
    totalA: 'una falla crítica en alpine llega a unos', totalB: 'mil millones de pulls',
    esquema: 'Esquema',
    legenda: 'Pulls que llegan a alpine, unos 83 mil millones en total (artículo, Introducción).',
    replay: 'Ver otra vez',
    alt: (n) => `Dibujo esquemático en dos partes, y una barra. Un Dockerfile con una línea, FROM python:3.12, lleva a producción una torre de capas que publicó otra persona, una de ellas con falla, en rojo. Después, muchas imágenes construidas sobre alpine se apoyan en una capa compartida, y la falla en ella llega a todas. La barra muestra los pulls propios de alpine, ${n.a} mil millones, y unos ${n.b} mil millones más por las imágenes construidas sobre ella, unos ${n.c} mil millones en total.`,
  },
};

function carregarGsap() {
  if (window.gsap) return Promise.resolve(window.gsap);
  if (window.__gsapPromessa) return window.__gsapPromessa;
  window.__gsapPromessa = new Promise((ok, falha) => {
    const fim = () => (window.gsap ? ok(window.gsap) : falha(new Error('gsap')));
    const ja = document.querySelector('script[src*="gsap.min.js"]');
    if (ja) { ja.addEventListener('load', fim); ja.addEventListener('error', falha); return; }
    const s = document.createElement('script');
    s.src = 'vendor/gsap.min.js'; s.onload = fim; s.onerror = falha;
    document.head.appendChild(s);
  });
  return window.__gsapPromessa;
}

function aleatorio(semente) {              // mulberry32: same towers on every visit
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);

// a box seen from the front corner: top, left and right faces, with engraver's hatching
function caixa(P, x, y, z, w, d, h, o = {}) {
  const top = [P(x, y + h, z), P(x + w, y + h, z), P(x + w, y + h, z + d), P(x, y + h, z + d)];
  const lef = [P(x, y, z + d), P(x + w, y, z + d), P(x + w, y + h, z + d), P(x, y + h, z + d)];
  const rig = [P(x + w, y, z), P(x + w, y, z + d), P(x + w, y + h, z + d), P(x + w, y + h, z)];
  const poly = (pts) => 'M' + pts.map(f1).join('L') + 'Z';
  const gl = o.gl || 3.2, gr = o.gr || 2.1, gt = o.gt || 5;
  let hl = '', hr = '', ht = '';
  const nl = Math.max(2, Math.round(w * C / gl));
  for (let i = 1; i < nl; i++) { const px = x + w * i / nl; hl += `M${f1(P(px, y, z + d))}L${f1(P(px, y + h, z + d))}`; }
  const nr = Math.max(2, Math.round(d * C / gr));
  for (let i = 1; i < nr; i++) { const pz = z + d * i / nr; hr += `M${f1(P(x + w, y, pz))}L${f1(P(x + w, y + h, pz))}`; }
  const nt = Math.max(2, Math.round(w * C / gt));
  for (let i = 1; i < nt; i++) { const px = x + w * i / nt; ht += `M${f1(P(px, y + h, z))}L${f1(P(px, y + h, z + d))}`; }
  return `<g class="cx ${o.cls || ''}"${o.attr || ''}><path class="fa" d="${poly(top)}"/><path class="fa" d="${poly(lef)}"/><path class="fa" d="${poly(rig)}"/>` +
    `<path class="ha hl" d="${hl}"/><path class="ha hr" d="${hr}"/><path class="ha ht" d="${ht}"/></g>`;
}

// layout of the plate, in the units of the SVG viewBox
function layout(largo) {
  if (largo) {
    return {
      largo, VW: 1240, VH: 636, f: 18.5, S: 0.42,
      card: { x: 26, y: 48, w: 336, h: 62, fonte: 25 },
      A: { O: [196, 304], tile: 124, tw: 64, hs: 14, n: 8, flaw: 2, k: 1 },
      B: { O: [706, 160], k: 1, w: 366, d: 216, cell: 50, fw: 32, hs: 9 },
      fita: { x0: 40, x1: 1200, y: 516, h: 34, br: 496 },
      rotA: { x: 338, y: 326 },
      sub: { x: 196, y: 442 },
      tagEsq: { x: 1030, y: 40 },
    };
  }
  return {
    largo, VW: 560, VH: 1010, f: 19, S: 0.42,
    card: { x: 20, y: 36, w: 306, h: 58, fonte: 23 },
    A: { O: [150, 292], tile: 112, tw: 58, hs: 13, n: 8, flaw: 2, k: 0.9 },
    B: { O: [204, 556], k: 0.62, w: 366, d: 216, cell: 50, fw: 32, hs: 9 },
    fita: { x0: 28, x1: 532, y: 800, h: 34, br: 784 },
    rotA: { x: 248, y: 340 },
    sub: { x: 150, y: 424 },
    tagEsq: { x: 532, y: 470 },
  };
}

export function iniciar(figura, site) {
  site.css('cap-heranca');
  figura.closest('section').classList.add('capitulo-largo');
  figura.classList.add('ch');

  let tl = null, gsap = null, comecou = false, larguraAtual = 0, largoAtual = null;
  const T = () => TXT[site.lingua] || TXT.en;

  figura.innerHTML = `
    <div class="ch-palco"><div class="ch-vista"></div>
      <button class="ch-replay" type="button"></button>
    </div>
    <p class="ch-sr"></p>
    <figcaption class="ch-legenda"></figcaption>`;
  const palco = figura.querySelector('.ch-palco');
  const vista = figura.querySelector('.ch-vista');
  const botaoReplay = figura.querySelector('.ch-replay');
  const sr = figura.querySelector('.ch-sr');
  const legenda = figura.querySelector('.ch-legenda');
  botaoReplay.addEventListener('click', () => { if (tl) { tl.timeScale(1); tl.restart(); } });

  const linhas = (x, y, anc, cls, arr, lh) =>
    `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anc}">${arr.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;

  function montar() {
    const t = T();
    const W = Math.max(280, palco.clientWidth || figura.clientWidth || 1000);
    const largo = W >= 720;
    const G = layout(largo);
    larguraAtual = W; largoAtual = largo;
    const S = G.S;
    const proj = (O) => (x, y, z) => [O[0] + (x - z) * C, O[1] + (x + z) * S - y];
    let s = '';
    s += `<rect class="ch-moldura" x="6" y="6" width="${G.VW - 12}" height="${G.VH - 12}"/><rect class="ch-moldura" x="11" y="11" width="${G.VW - 22}" height="${G.VH - 22}"/>`;

    // ---- the Dockerfile
    const c = G.card;
    s += `<g class="ch-dock"><text class="ch-tit" x="${c.x}" y="${c.y - 10}">${t.dockerfile}</text>` +
      `<g class="ch-cartao"><rect class="ch-cartao-r" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}"/>` +
      `<rect class="ch-cartao-r ch-cartao-i" x="${c.x + 4}" y="${c.y + 4}" width="${c.w - 8}" height="${c.h - 8}"/>` +
      `<text class="ch-n" x="${c.x + 20}" y="${c.y + c.h / 2 + c.fonte * 0.3}">1</text>` +
      `<line class="ch-calha" x1="${c.x + 36}" x2="${c.x + 36}" y1="${c.y + 10}" y2="${c.y + c.h - 10}"/>` +
      `<text class="ch-cod" x="${c.x + 52}" y="${c.y + c.h / 2 + c.fonte * 0.3}" style="font-size:${c.fonte}px"><tspan class="ch-kw">FROM</tspan><tspan class="ch-v"> python:3.12</tspan></text>` +
      `<rect class="ch-cursor" x="${c.x + 52 + c.fonte * 0.6 * 16 + 3}" y="${c.y + c.h / 2 - c.fonte * 0.55}" width="${c.fonte * 0.5}" height="${c.fonte * 1.1}"/></g></g>`;

    // ---- tower A, the image that comes along
    const A = G.A, PA = proj(A.O), kA = A.k;
    const tile = A.tile, tw = A.tw, off = (tile - tw) / 2;
    const topoA = A.O[1] + (off + off) * S - A.n * A.hs;   // top-back corner of the tower
    const centroX = A.O[0];
    // arrow from the line to the tower
    const ax = centroX, ay0 = c.y + c.h + 4, ay1 = topoA - 26;
    s += `<g class="ch-seta"><path class="ch-seta-l" d="M${ax} ${ay0}V${ay1}"/><path class="ch-seta-p" d="M${ax - 6} ${ay1 - 8}L${ax} ${ay1}L${ax + 6} ${ay1 - 8}"/></g>`;
    s += `<g class="ch-tile">${caixa(PA, 0, -7, 0, tile, tile, 7, { gl: 2.6, gr: 2, gt: 6, cls: 'tile' })}</g>`;
    let torreA = '';
    for (let i = 0; i < A.n; i++) {
      const falha = i === A.flaw;
      torreA += caixa(PA, off, i * A.hs, off, tw, tw, A.hs, { cls: falha ? 'verm cx-a' : 'cx-a', attr: ` data-i="${i}"`, gl: 3.4 - kA * 0.4, gr: 2.2 });
    }
    // crack on the flawed layer
    {
      const y0 = A.flaw * A.hs, zf = off + tw;
      const pts = [0.16, 0.30, 0.42, 0.55, 0.70, 0.84].map((u, j) => PA(off + tw * u, y0 + (j % 2 ? A.hs * 0.18 : A.hs * 0.82), zf));
      torreA += `<path class="ch-trinca" d="M${pts.map(f1).join('L')}"/>`;
    }
    s += `<g class="ch-torreA">${torreA}</g>`;
    // labels of scene A
    const pFlaw = PA(off + tw, A.flaw * A.hs + A.hs / 2, off + tw * 0.5);
    s += `<g class="ch-rotA"><path class="ch-lider ch-lider-v" d="M${f1([pFlaw[0] + 3, pFlaw[1]])}L${G.rotA.x - 8} ${G.rotA.y - 5}"/>` +
      linhas(G.rotA.x, G.rotA.y, 'start', 'ch-falha', t.falhaA, 21) + '</g>';
    const baseY = A.O[1] + tile * 2 * S;
    s += `<g class="ch-prod"><text class="ch-tit ch-prod-t" x="${G.sub.x}" y="${baseY + 24}" text-anchor="middle">${t.producao}</text>` +
      linhas(G.sub.x, baseY + 46, 'middle', 'ch-nota', t.producaoSub, 20) + '</g>';

    // ---- scene B, alpine and the images on its layers
    const B = G.B, PB = proj(B.O), k = B.k;
    const bw = B.w * k, bd = B.d * k, cell = B.cell * k, fw = B.fw * k, hs = B.hs * k;
    const hAlp = 15 * k, hVer = 8 * k;
    const cols = 7, fil = 4;
    s += `<g class="ch-base">${caixa(PB, 0, 0, 0, bw, bd, hAlp, { cls: 'alpine', gl: 3.4, gr: 2.2 })}</g>`;
    s += `<g class="ch-camadaB">${caixa(PB, 0, hAlp, 0, bw, bd, hVer, { cls: 'verm', gl: 3.2, gr: 2.1 })}`;
    {
      const pts = [0.06, 0.14, 0.2, 0.31, 0.38, 0.47].map((u, j) => PB(bw * u, hAlp + (j % 2 ? hVer * 0.15 : hVer * 0.85), bd));
      s += `<path class="ch-trinca" d="M${pts.map(f1).join('L')}"/></g>`;
    }
    const R = aleatorio(20260802);
    const torres = [];
    const cx0 = (bw - cols * cell) / 2, cz0 = (bd - fil * cell) / 2;
    for (let j = 0; j < fil; j++) for (let i = 0; i < cols; i++) {
      if (R() < 0.12) continue;
      const n = 2 + Math.floor(R() * 6);
      torres.push({ i, j, n, x: cx0 + i * cell + (cell - fw) / 2, z: cz0 + j * cell + (cell - fw) / 2 });
    }
    torres.sort((a, b) => (a.i + a.j) - (b.i + b.j) || a.j - b.j);
    const ctrX = bw / 2, ctrZ = bd / 2;
    let sB = '';
    torres.forEach((tw2, idx) => {
      const dist = Math.hypot(tw2.x - ctrX, tw2.z - ctrZ) / k;
      let sl = '';
      for (let n = 0; n < tw2.n; n++) {
        const at = (dist * 0.0016 + n * 0.07).toFixed(3);
        sl += caixa(PB, tw2.x, hAlp + hVer + n * hs, tw2.z, fw, fw, hs, { cls: 'tinta', attr: ` data-at="${at}" data-n="${n}"`, gl: 3 + (n % 2) * 0.5, gr: 2 + (n % 3) * 0.15 });
      }
      sB += `<g class="torre" data-r="${idx}" data-i="${tw2.i}" data-j="${tw2.j}">${sl}</g>`;
    });
    s += `<g class="ch-grupo">${sB}</g>`;
    // labels of scene B
    const pEsq = PB(0, hAlp * 0.5, bd), pDir = PB(bw, hAlp + hVer * 0.5, bd * 0.04);
    s += `<g class="ch-rotB">`;
    if (largo) {
      s += `<path class="ch-lider" d="M${f1([pEsq[0] - 30, pEsq[1]])}L${f1([pEsq[0] - 2, pEsq[1]])}"/>` +
        `<text class="ch-alpine" x="${pEsq[0] - 38}" y="${pEsq[1] + 6}" text-anchor="end">alpine</text>`;
      s += `<path class="ch-lider ch-lider-v" d="M${f1([pDir[0] + 2, pDir[1]])}L${pDir[0] + 30} ${pDir[1] + 6}"/>` +
        linhas(pDir[0] + 36, pDir[1] + 4, 'start', 'ch-falha', t.falhaB, 21);
      const topo = PB(bw * 0.78, hAlp + hVer + 6 * hs, bd * 0.12);
      s += `<path class="ch-lider ch-lider-c" d="M${f1([topo[0] + 6, topo[1] - 6])}L${topo[0] + 36} ${topo[1] - 34}"/>` +
        linhas(topo[0] + 42, topo[1] - 40, 'start', 'ch-nota', t.construidas, 20);
    } else {
      s += `<text class="ch-alpine" x="${pEsq[0] + 10}" y="${pEsq[1] + 34}" text-anchor="end">alpine</text>`;
      s += `<path class="ch-lider ch-lider-v" d="M${f1([pDir[0] + 2, pDir[1]])}L${pDir[0] + 26} ${pDir[1] + 16}"/>` +
        linhas(pDir[0] + 30, pDir[1] + 22, 'start', 'ch-falha', t.falhaB, 20);
      s += linhas(G.fita.x0, 516, 'start', 'ch-nota', t.construidas, 20);
    }
    s += `</g>`;
    // schematic stamp
    const eq = G.tagEsq;
    s += `<g class="ch-selo"><rect x="${eq.x - 108}" y="${eq.y - 17}" width="108" height="26"/><text x="${eq.x - 54}" y="${eq.y + 1}" text-anchor="middle">${t.esquema}</text></g>`;

    // ---- the ribbon of pulls, drawn to scale
    const F = G.fita, total = F.x1 - F.x0;
    const wProp = total * 11.8 / 83, wHer = total - wProp;     // widths from the paper's own numbers
    const gapRib = 6;
    const xHer = F.x0 + wProp;
    const hatchRib = (() => { let d = ''; const h = F.h, w = wHer; for (let c2 = -h; c2 < w; c2 += 6) { const xa = Math.max(0, c2), ya = h - Math.max(0, -c2); const xb = Math.min(w, c2 + h), yb = h - (xb - c2); if (xb > xa) d += `M${(xHer + xa).toFixed(1)} ${(F.y + ya).toFixed(1)}L${(xHer + xb).toFixed(1)} ${(F.y + yb).toFixed(1)}`; } return d; })();
    s += `<defs><clipPath id="ch-clip-v"><rect class="ch-clip-r" x="${F.x0 - 2}" y="${F.y - 4}" width="${total + 4}" height="${F.h + 8}"/></clipPath>` +
      `<clipPath id="ch-clip-p"><rect class="ch-cp-r" x="${F.x0 - 2}" y="${F.y - 4}" width="${wProp + 3}" height="${F.h + 8}"/></clipPath>` +
      `<clipPath id="ch-clip-h"><rect class="ch-ch-r" x="${xHer + 1}" y="${F.y - 4}" width="${wHer + 3}" height="${F.h + 8}"/></clipPath></defs>`;
    s += `<g class="ch-fita"><g class="ch-fita-p" clip-path="url(#ch-clip-p)">` +
      `<rect class="ch-rib ch-rib-p" x="${F.x0}" y="${F.y}" width="${wProp}" height="${F.h}"/>` +
      `<rect class="ch-rib-p-i" x="${F.x0 + 3}" y="${F.y + 3}" width="${wProp - 6}" height="${F.h - 6}"/></g>` +
      `<g class="ch-fita-h" clip-path="url(#ch-clip-h)"><rect class="ch-rib ch-rib-h" x="${xHer}" y="${F.y}" width="${wHer}" height="${F.h}"/>` +
      `<path class="ch-rib-hatch" d="${hatchRib}"/></g></g>`;
    s += `<g class="ch-fita-v" clip-path="url(#ch-clip-v)">` +
      `<rect class="ch-rib ch-rib-p ch-vm" x="${F.x0}" y="${F.y}" width="${wProp}" height="${F.h}"/>` +
      `<rect class="ch-rib-p-i ch-vm-i" x="${F.x0 + 3}" y="${F.y + 3}" width="${wProp - 6}" height="${F.h - 6}"/>` +
      `<rect class="ch-rib ch-rib-h ch-vm" x="${xHer}" y="${F.y}" width="${wHer}" height="${F.h}"/>` +
      `<path class="ch-rib-hatch ch-vm-h" d="${hatchRib}"/></g>`;
    // bracket and the total
    s += `<g class="ch-colchete"><path class="ch-colchete-l" d="M${F.x0} ${F.br + 7}V${F.br}H${F.x1}V${F.br + 7}"/></g>`;
    const tot = `<text class="ch-total" x="${(F.x0 + F.x1) / 2}" y="${F.br - 12}" text-anchor="middle"><tspan class="ch-total-a">${t.totalA} </tspan><tspan class="ch-total-n" data-n="83">${site.fmt(83)}</tspan><tspan class="ch-total-a"> ${t.totalB}</tspan></text>`;
    s += `<g class="ch-total-g">${tot}</g>`;
    // numbers under the ribbon
    const yn = F.y + F.h + 34;
    s += `<g class="ch-num-p"><text class="ch-nn" x="${F.x0}" y="${yn}"><tspan class="ch-nn-n" data-n="11.8" data-c="1">${site.fmt(11.8, 1)}</tspan><tspan class="ch-nn-u"> ${t.bi}</tspan></text>` +
      `<text class="ch-nd" x="${F.x0}" y="${yn + 23}">${t.propria}</text></g>`;
    s += `<g class="ch-num-h"><text class="ch-nn" x="${F.x1}" y="${yn}" text-anchor="end"><tspan class="ch-nn-u">${t.cerca} </tspan><tspan class="ch-nn-n" data-n="71" data-c="0">${site.fmt(71)}</tspan><tspan class="ch-nn-u"> ${t.bi}</tspan></text>` +
      `<text class="ch-nd" x="${F.x1}" y="${yn + 23}" text-anchor="end">${t.herdada}</text></g>`;

    vista.classList.toggle('ch-preparando', !site.reduzido);
    vista.innerHTML = `<svg class="ch-svg" viewBox="0 0 ${G.VW} ${G.VH}" width="${G.VW}" height="${G.VH}" aria-hidden="true" focusable="false" style="--f:${G.f}px">${s}</svg>`;

    botaoReplay.textContent = t.replay;
    botaoReplay.insertAdjacentHTML('afterbegin', site.icone('rotate-ccw', 15));
    legenda.textContent = t.legenda;
    sr.textContent = t.alt({ a: site.fmt(11.8, 1), b: site.fmt(71), c: site.fmt(83) });
  }

  function animar() {
    if (tl) { tl.kill(); tl = null; }
    if (!gsap || site.reduzido) { figura._tl = null; vista.classList.remove('ch-preparando'); return; }
    const q = (sel, raiz = vista) => [...raiz.querySelectorAll(sel)];
    const linha = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const existe = (a) => a && (a.length === undefined || a.length > 0);
    const t = {
      from: (a, ...r) => existe(a) && linha.from(a, ...r),
      to: (a, ...r) => existe(a) && linha.to(a, ...r),
      fromTo: (a, ...r) => existe(a) && linha.fromTo(a, ...r),
      set: (a, ...r) => existe(a) && linha.set(a, ...r),
      call: (...r) => linha.call(...r),
    };
    const largo = largoAtual;
    const tr = T();
    const tracar = (els, dur, pos, ease = 'power1.inOut') => {
      for (const el of els) {
        const len = el.getTotalLength ? el.getTotalLength() : 100;
        el.style.strokeDasharray = len; el.style.strokeDashoffset = len;
      }
      t.to(els, { strokeDashoffset: 0, duration: dur, ease }, pos);
    };
    const contar = (el, pos, dur) => {
      const alvo = parseFloat(el.dataset.n), casas = parseInt(el.dataset.c || '0', 10);
      const o = { v: 0 };
      t.to(o, { v: alvo, duration: dur, ease: 'power2.out', onUpdate() { el.textContent = site.fmt(o.v, casas); }, onComplete() { el.textContent = site.fmt(alvo, casas); } }, pos);
    };

    // 1. the plate and the Dockerfile line, typed
    t.from(q('.ch-moldura'), { opacity: 0, duration: 0.7, stagger: 0.1 }, 0);
    t.from(q('.ch-dock .ch-tit'), { opacity: 0, y: 6, duration: 0.5 }, 0.2);
    t.from(q('.ch-cartao'), { opacity: 0, y: -10, duration: 0.6 }, 0.3);
    const kw = vista.querySelector('.ch-kw'), vv = vista.querySelector('.ch-v');
    const cursor = vista.querySelector('.ch-cursor');
    const tipo = { n: 0 };
    const total = 16;
    t.set(cursor, { opacity: 0 }, 0);
    t.call(() => cursor.classList.remove('ch-pisca'), null, 0);
    t.fromTo(tipo, { n: 0 }, { n: total, duration: 0.9, ease: 'none',
      onUpdate() { const n = Math.round(tipo.n); kw.textContent = 'FROM'.slice(0, Math.min(n, 4)); vv.textContent = n > 4 ? ' python:3.12'.slice(0, n - 4) : ''; },
      onComplete() { kw.textContent = 'FROM'; vv.textContent = ' python:3.12'; } }, 0.6);
    t.set(cursor, { opacity: 0.9 }, 1.5);
    t.call(() => cursor.classList.add('ch-pisca'), null, 1.5);
    // 2. it pulls an image, layer by layer, into production
    t.from(q('.ch-tile'), { opacity: 0, y: 12, duration: 0.6 }, 1.3);
    tracar(q('.ch-seta-l'), 0.5, 1.6);
    t.from(q('.ch-seta-p'), { opacity: 0, duration: 0.2 }, 2.05);
    const camadasA = q('.ch-torreA .cx');
    t.fromTo(camadasA, { y: -170, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.11 }, 1.9);
    const fimA = 1.9 + 0.11 * (camadasA.length - 1) + 0.5;
    tracar(q('.ch-torreA .ch-trinca'), 0.5, fimA - 0.3);
    t.from(q('.ch-prod'), { opacity: 0, y: 6, duration: 0.5 }, fimA - 0.4);
    t.from(q('.ch-rotA'), { opacity: 0, x: -8, duration: 0.5 }, fimA + 0.1);
    // 3. the same, at the scale of alpine
    const b0 = fimA + 0.7;
    t.from(q('.ch-base .cx'), { opacity: 0, y: 40, duration: 0.6 }, b0);
    t.from(q('.ch-camadaB .cx'), { opacity: 0, y: -50, duration: 0.5 }, b0 + 0.3);
    tracar(q('.ch-camadaB .ch-trinca'), 0.5, b0 + 0.7);
    t.from(q('.ch-rotB .ch-alpine, .ch-rotB .ch-lider:not(.ch-lider-v)'), { opacity: 0, duration: 0.5 }, b0 + 0.4);
    t.from(q('.ch-rotB .ch-lider-v, .ch-rotB .ch-falha'), { opacity: 0, duration: 0.5 }, b0 + 0.8);
    const torres = q('.torre');
    const r0 = b0 + 0.8;
    torres.forEach((el, i) => {
      const lajes = [...el.querySelectorAll('.cx')];
      t.fromTo(lajes, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out', stagger: 0.05 }, r0 + i * 0.03);
    });
    const fimR = r0 + torres.length * 0.03 + 0.6;
    t.from(q('.ch-rotB .ch-nota, .ch-rotB .ch-lider-c'), { opacity: 0, duration: 0.5 }, fimR - 0.6);
    t.from(q('.ch-selo'), { opacity: 0, duration: 0.5 }, b0);
    // 4. the flaw inks every tower from the shared layer upward
    const ink = fimR - 0.3;
    for (const laje of q('.torre .cx')) {
      const at = parseFloat(laje.dataset.at);
      const hach = [...laje.querySelectorAll('.ha')];
      t.fromTo(hach, { stroke: AZUL }, { stroke: VERM, duration: 0.45, ease: 'power1.inOut' }, ink + at);
    }
    // 5. the ribbon counts the pulls
    const rb = ink + 0.5;
    const nP = vista.querySelector('.ch-num-p'), nH = vista.querySelector('.ch-num-h');
    const larg = (sel) => parseFloat(vista.querySelector(sel).getAttribute('width'));
    t.fromTo(vista.querySelector('.ch-cp-r'), { attr: { width: 0 } }, { attr: { width: larg('.ch-cp-r') }, duration: 0.6, ease: 'power2.out' }, rb);
    t.from(nP, { opacity: 0, duration: 0.4 }, rb + 0.1);
    contar(nP.querySelector('.ch-nn-n'), rb + 0.1, 0.6);
    t.fromTo(vista.querySelector('.ch-ch-r'), { attr: { width: 0 } }, { attr: { width: larg('.ch-ch-r') }, duration: 1.0, ease: 'power2.inOut' }, rb + 0.6);
    t.from(nH, { opacity: 0, duration: 0.4 }, rb + 0.7);
    contar(nH.querySelector('.ch-nn-n'), rb + 0.7, 0.9);
    // 6. the red bracket: the flaw reaches all of it
    const rv = rb + 1.7;
    tracar(q('.ch-colchete-l'), 0.7, rv);
    t.from(q('.ch-total-g'), { opacity: 0, y: 8, duration: 0.6 }, rv + 0.3);
    contar(vista.querySelector('.ch-total-n'), rv + 0.4, 1.2);
    t.fromTo(vista.querySelector('.ch-clip-r'), { attr: { width: 0 } }, { attr: { width: parseFloat(vista.querySelector('.ch-clip-r').getAttribute('width')) }, duration: 1.4, ease: 'power2.inOut' }, rv + 0.2);
    tl = linha;
    figura._tl = linha;
    vista.classList.remove('ch-preparando');
    if (comecou) linha.play(0);
  }

  const observador = new IntersectionObserver((es) => {
    for (const e of es) {
      const visivel = e.isIntersecting;
      if (!tl) continue;
      if (visivel && !comecou) { comecou = true; tl.play(0); }
      else if (comecou && tl.progress() < 1) tl.paused(!visivel);
    }
  }, { threshold: 0.25 });

  const iniciarTudo = async () => {
    montar();
    try { gsap = await carregarGsap(); } catch (err) { console.warn('chapter heranca: no animation', err); }
    animar();
    observador.observe(figura);
    let tempo = 0;
    new ResizeObserver(() => {
      const W = palco.clientWidth;
      if (!W || (Math.abs(W - larguraAtual) < 8 && (W >= 720) === largoAtual)) return;
      clearTimeout(tempo);
      tempo = setTimeout(() => { const fim = comecou && tl && tl.progress() === 1; montar(); animar(); if (fim && tl) tl.progress(1); }, 160);
    }).observe(palco);
    site.aoTrocarLingua(() => {
      const fim = !comecou || (tl && tl.progress() === 1) || site.reduzido;
      montar(); animar();
      if (fim && tl) tl.progress(1);
    });
  };
  iniciarTudo();
}
