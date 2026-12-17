// Chapter II. Every study is a column of scanner lenses standing at the number of images it measured.
// Horizontal: images measured on a log scale (each tick ten times more). Vertical: scanners used.
// The four big studies are single lenses lying low on the right, the two scanner comparisons are tall
// columns pressed against the left edge, and the hatched zone between them, many images and many
// scanners, was empty until this work. Data: Table I and Related Work of arXiv:2608.02669.
const NS = 'http://www.w3.org/2000/svg';

const ESTUDOS = [
  { id: 'shu',   nome: 'Shu et al.',       ano: 2017, imgs: 356218,  sc: 1, olhou: ['vuln'] },
  { id: 'liu',   nome: 'Liu et al.',       ano: 2020, imgs: 2227244, sc: 1, olhou: ['vuln'] },
  { id: 'dah',   nome: 'Dahlmanns et al.', ano: 2023, imgs: 337171,  sc: 1, olhou: ['seg'] },
  { id: 'drd',   nome: 'Dr. Docker',       ano: 2025, imgs: 33952,   sc: 1, olhou: ['vuln', 'conf', 'seg'] },
  { id: 'kaur',  nome: 'Kaur et al.',      ano: 2021, imgs: 44,      sc: 4, olhou: ['vuln'], compara: true },
  { id: 'mills', nome: 'Mills et al.',     ano: 2023, imgs: 380,     sc: 6, olhou: ['vuln'], compara: true },
  { id: 'nos',   nome: null,               ano: 2026, imgs: 52895,   sc: 6, olhou: ['vuln', 'conf', 'seg'], compara: true, nos: true },
];

const TXT = {
  en: {
    eixoY: 'scanners used',
    eixoX: 'images measured (each tick is ten times the last)',
    um: 'one scanner each',
    vazio: 'No prior work here',
    ordens: 'two orders of magnitude more images',
    nos: 'This work',
    img: 'images', um1: 'scanner', n: 'scanners',
    olhou: 'Checked for', e: 'and', compara: 'Compared scanners.',
    vuln: 'vulnerabilities', conf: 'misconfiguration', seg: 'secrets',
    legenda: 'Images measured and scanners used in each study (paper, Table I and Related Work).',
    replay: 'Play again',
    alt: (f) => `Chart of seven studies of Docker Hub images, by images measured and scanners used. ${f.lista} No earlier study combines many images with many scanners. This work does, with ${f.nos} images and six scanners.`,
  },
  pt: {
    eixoY: 'scanners usados',
    eixoX: 'imagens medidas (cada marca é dez vezes a anterior)',
    um: 'um scanner cada',
    vazio: 'Nenhum trabalho anterior aqui',
    ordens: 'duas ordens de grandeza a mais de imagens',
    nos: 'Este trabalho',
    img: 'imagens', um1: 'scanner', n: 'scanners',
    olhou: 'Procurou', e: 'e', compara: 'Comparou scanners.',
    vuln: 'vulnerabilidades', conf: 'configuração incorreta', seg: 'segredos',
    legenda: 'Imagens medidas e scanners usados em cada estudo (artigo, Tabela I e Trabalhos Relacionados).',
    replay: 'Ver de novo',
    alt: (f) => `Gráfico de sete estudos de imagens do Docker Hub, por imagens medidas e scanners usados. ${f.lista} Nenhum estudo anterior junta muitas imagens com muitos scanners. Este trabalho junta, com ${f.nos} imagens e seis scanners.`,
  },
  es: {
    eixoY: 'escáneres usados',
    eixoX: 'imágenes medidas (cada marca es diez veces la anterior)',
    um: 'un escáner cada uno',
    vazio: 'Ningún trabajo anterior aquí',
    ordens: 'dos órdenes de magnitud más de imágenes',
    nos: 'Este trabajo',
    img: 'imágenes', um1: 'escáner', n: 'escáneres',
    olhou: 'Buscó', e: 'y', compara: 'Comparó escáneres.',
    vuln: 'vulnerabilidades', conf: 'configuración incorrecta', seg: 'secretos',
    legenda: 'Imágenes medidas y escáneres usados en cada estudio (artículo, Tabla I y Trabajos Relacionados).',
    replay: 'Ver otra vez',
    alt: (f) => `Gráfico de siete estudios de imágenes de Docker Hub, por imágenes medidas y escáneres usados. ${f.lista} Ningún estudio anterior reúne muchas imágenes con muchos escáneres. Este trabajo lo hace, con ${f.nos} imágenes y seis escáneres.`,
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

// geometry, in the units of the SVG viewBox
const D0 = 1.15, D1 = 6.75;          // log10 of images at the left and right edge of the plot
function geometria(largo) {
  if (largo) {
    const g = { largo, VW: 1240, VH: 592, L: 92, R: 1218, T: 62, base: 492, Y1: 414, pitch: 58, r: 10.5, f: 18.5 };
    return g;
  }
  return { largo, VW: 560, VH: 900, L: 56, R: 540, T: 56, base: 810, Y1: 740, pitch: 100, r: 8, f: 16 };
}

export function iniciar(figura, site) {
  site.css('cap-antes');
  figura.closest('section').classList.add('capitulo-largo');
  figura.classList.add('ca');

  let tl = null, gsap = null, visivel = false, comecou = false, larguraAtual = 0, largoAtual = null;
  const T = () => TXT[site.lingua] || TXT.en;
  const nomeDe = (e) => (e.nos ? T().nos : e.nome) + ' ' + e.ano;

  figura.innerHTML = `
    <div class="ca-palco"><div class="ca-vista"></div>
      <button class="ca-replay" type="button"></button>
    </div>
    <p class="ca-sr"></p>
    <figcaption class="ca-legenda"></figcaption>`;
  const palco = figura.querySelector('.ca-palco');
  const vista = figura.querySelector('.ca-vista');
  const botaoReplay = figura.querySelector('.ca-replay');
  const sr = figura.querySelector('.ca-sr');
  const legenda = figura.querySelector('.ca-legenda');
  botaoReplay.addEventListener('click', () => { if (tl) { tl.timeScale(1); tl.restart(); } });

  function hachura(x0, y0, x1, y1, passo) {     // 45 degree lines clipped to a rectangle
    let d = '';
    const h = y1 - y0, w = x1 - x0;
    for (let c = -h; c < w; c += passo) {
      const xa = Math.max(0, c), ya = h - Math.max(0, -c);
      const xb = Math.min(w, c + h), yb = h - (xb - c);
      if (xb > xa) d += `M${(x0 + xa).toFixed(1)} ${(y0 + ya).toFixed(1)}L${(x0 + xb).toFixed(1)} ${(y0 + yb).toFixed(1)}`;
    }
    return d;
  }

  function lente(r, nos) {
    return `<g class="ca-lente${nos ? ' ca-lente-nos' : ''}">${nos ? `<circle class="ca-anel" r="${r + 5}"/>` : ''}` +
      `<circle class="ca-l-c" r="${r}"/><circle class="ca-l-i" r="${r * 0.62}"/><circle class="ca-l-o" r="${r * 0.26}"/></g>`;
  }

  function montar() {
    const t = T();
    const W = Math.max(280, palco.clientWidth || figura.clientWidth || 1000);
    const largo = W >= 720;
    const G = geometria(largo);
    larguraAtual = W; largoAtual = largo;
    const { VW, VH, L, R, T: topo, base, Y1, pitch, r } = G;

    // in the narrow layout the two axes swap: scanners across, images up
    const X = (v) => largo ? L + (Math.log10(v) - D0) * (R - L) / (D1 - D0) : L + 40 + (v - 1) * ((R - L - 60) / 5.4);
    const Yimg = (v) => base - (Math.log10(v) - D0) * (base - topo) / (D1 - D0);
    const pos = (e, k) => largo ? [X(e.imgs), Y1 - (k - 1) * pitch] : [X(k), Yimg(e.imgs)];   // k-th lens of study e

    let s = '';
    // frame, a double rule like the opening plate
    s += `<rect class="ca-moldura" x="6" y="6" width="${VW - 12}" height="${VH - 12}"/><rect class="ca-moldura" x="11" y="11" width="${VW - 22}" height="${VH - 22}"/>`;

    // empty zone, drawn first so everything sits on top of it
    let zona;
    if (largo) {
      const zx0 = X(33952), zy0 = 96, zy1 = Y1 - pitch + r + 6;
      zona = { x0: zx0, y0: zy0, x1: R, y1: zy1 };
    } else {
      const zy1 = Yimg(33952);
      zona = { x0: X(2) - 34, y0: topo + 6, x1: R, y1: zy1 };
    }
    s += `<g class="ca-zona"><path class="ca-hach" d="${hachura(zona.x0, zona.y0, zona.x1, zona.y1, 11)}"/>` +
      `<rect class="ca-zona-borda" x="${zona.x0}" y="${zona.y0}" width="${zona.x1 - zona.x0}" height="${zona.y1 - zona.y0}"/></g>`;

    // axes
    if (largo) {
      let g = '';
      for (let k = 1; k <= 6; k++) g += `<line class="ca-grade" x1="${L}" x2="${R}" y1="${Y1 - (k - 1) * pitch}" y2="${Y1 - (k - 1) * pitch}"/>`;
      s += `<g class="ca-eixos">${g}<line class="ca-eixo" x1="${L}" x2="${R}" y1="${base}" y2="${base}"/><line class="ca-eixo" x1="${L}" x2="${L}" y1="${topo}" y2="${base}"/>`;
      for (let d = 1; d <= 6; d++) for (let m = 1; m < 10; m++) {
        const v = m * Math.pow(10, d), lg = Math.log10(v);
        if (lg < D0 || lg > D1) continue;
        const x = X(v), maior = m === 1;
        s += `<line class="ca-marca" x1="${x}" x2="${x}" y1="${base}" y2="${base + (maior ? 10 : 5)}"/>`;
        if (maior && d >= 2) s += `<text class="ca-tick" x="${x}" y="${base + 32}" text-anchor="middle">${site.fmt(v)}</text>`;
      }
      for (let k = 1; k <= 6; k++) s += `<text class="ca-tick ca-tick-y" x="${L - 16}" y="${Y1 - (k - 1) * pitch + 6}" text-anchor="end">${k}</text>`;
      s += `<text class="ca-tit" x="${L}" y="${topo - 16}">${t.eixoY}</text>`;
      s += `<text class="ca-tit" x="${R}" y="${base + 70}" text-anchor="end">${t.eixoX}</text></g>`;
    } else {
      let g = '';
      for (let k = 1; k <= 6; k++) g += `<line class="ca-grade" x1="${X(k)}" x2="${X(k)}" y1="${topo}" y2="${base}"/>`;
      s += `<g class="ca-eixos">${g}<line class="ca-eixo" x1="${L}" x2="${R}" y1="${base}" y2="${base}"/><line class="ca-eixo" x1="${L}" x2="${L}" y1="${topo}" y2="${base}"/>`;
      for (let d = 1; d <= 6; d++) for (let m = 1; m < 10; m++) {
        const v = m * Math.pow(10, d), lg = Math.log10(v);
        if (lg < D0 || lg > D1) continue;
        const y = Yimg(v), maior = m === 1;
        s += `<line class="ca-marca" x1="${L}" x2="${L - (maior ? 9 : 4)}" y1="${y}" y2="${y}"/>`;
        if (maior && d >= 2) s += `<text class="ca-tick" x="${L - 14}" y="${y + 5}" text-anchor="end">${site.fmt(v)}</text>`;
      }
      for (let k = 1; k <= 6; k++) s += `<text class="ca-tick ca-tick-y" x="${X(k)}" y="${base + 30}" text-anchor="middle">${k}</text>`;
      s += `<text class="ca-tit" x="${(L + R) / 2}" y="${base + 66}" text-anchor="middle">${t.eixoY}</text>`;
      s += `<text class="ca-tit" x="${L}" y="${topo - 20}">${t.eixoX}</text></g>`;
    }

    // zone label
    if (largo) s += `<text class="ca-vazio" x="${(zona.x0 + zona.x1) / 2 + 40}" y="258" text-anchor="middle">${t.vazio}</text>`;
    else s += `<text class="ca-vazio" x="${zona.x1 - 12}" y="${topo + 110}" text-anchor="end">${t.vazio}</text>`;

    // the studies
    const por = Object.fromEntries(ESTUDOS.map(e => [e.id, e]));
    let est = '';
    for (const e of ESTUDOS) {
      const lente1 = pos(e, 1), lenteN = pos(e, e.sc);
      let corpo = '';
      if (e.sc > 1) corpo += `<line class="ca-fio${e.nos ? ' ca-fio-nos' : ''}" x1="${lente1[0]}" y1="${lente1[1]}" x2="${lenteN[0]}" y2="${lenteN[1]}"/>`;
      for (let k = 1; k <= e.sc; k++) {
        const [x, y] = pos(e, k);
        corpo += `<g class="ca-pt" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" data-cx="${x.toFixed(1)}" data-cy="${y.toFixed(1)}"><g class="ca-a">${lente(r, e.nos)}</g></g>`;
      }
      // label block
      const nome = nomeDe(e), numero = site.fmt(e.imgs);
      const un = e.sc > 1 && e.nos ? `${numero} ${t.img}, ${e.sc} ${t.n}` : `${numero} ${t.img}`;
      let rot = '';
      const txt = (x, y, anc, cls, conteudo, extra = '') => `<text class="ca-rot ${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}" ${extra}>${conteudo}</text>`;
      const numTxt = (x, y, anc, cls) => txt(x, y, anc, cls, un, `data-n="${e.imgs}" data-un="${e.nos && e.sc > 1 ? `, ${e.sc} ${t.n}` : ''}"`);
      if (largo) {
        const [px, py1] = lente1, [, pyN] = lenteN;
        const dx = r + 12;
        if (e.id === 'drd' || e.id === 'liu') {
          const dd = e.id === 'liu' ? r + 8 : dx;      // keeps the longest number (Spanish) clear of the two lenses to its left
          rot += txt(px - dd, py1 - 3, 'end', 'ca-nome', nome) + numTxt(px - dd, py1 + 17, 'end', 'ca-num');
        } else if (e.id === 'dah') {
          rot += `<line class="ca-lider" x1="${px - 3}" y1="${py1 + r + 3}" x2="${px - 12}" y2="${py1 + 32}"/>`;
          rot += txt(px - 14, py1 + 46, 'end', 'ca-nome', nome) + numTxt(px - 14, py1 + 66, 'end', 'ca-num');
        } else if (e.id === 'shu') {
          rot += `<line class="ca-lider" x1="${px + 3}" y1="${py1 + r + 3}" x2="${px + 12}" y2="${py1 + 32}"/>`;
          rot += txt(px + 14, py1 + 46, 'start', 'ca-nome', nome) + numTxt(px + 14, py1 + 66, 'start', 'ca-num');
        } else if (e.nos) {
          rot += txt(px + r + 18, pyN - 2, 'start', 'ca-nome ca-nome-nos', nome) + numTxt(px + r + 18, pyN + 20, 'start', 'ca-num ca-num-nos');
        } else {
          rot += txt(px + r + 14, pyN - 2, 'start', 'ca-nome', nome) + numTxt(px + r + 14, pyN + 18, 'start', 'ca-num');
        }
      } else {
        // rows of lenses: the label sits above the row, or below it for the two rows that would collide
        const [px, py] = lente1;
        const abaixo = e.id === 'dah' || e.id === 'drd';
        const x0 = px - r;
        const yn = abaixo ? py + r + 18 : py - r - 26;
        rot += txt(x0, yn, 'start', 'ca-nome' + (e.nos ? ' ca-nome-nos' : ''), nome) + numTxt(x0, yn + 18, 'start', 'ca-num' + (e.nos ? ' ca-num-nos' : ''));
      }
      est += `<g class="ca-est${e.nos ? ' ca-est-nos' : ''}" data-id="${e.id}">${corpo}${rot}</g>`;
    }
    s += est;

    // bracket "one scanner each" and the dimension line between Mills and this work
    if (largo) {
      const x0 = X(por.drd.imgs) - r - 2, x1 = X(por.liu.imgs) + r + 2, yb = Y1 - 19;
      s += `<g class="ca-cota ca-cota-um"><path class="ca-cota-l" d="M${x0} ${yb + 5}V${yb}H${x1}V${yb + 5}"/>` +
        `<text class="ca-cota-t" x="${(x0 + x1) / 2}" y="${yb - 5}" text-anchor="middle">${t.um}</text></g>`;
      const xa = X(por.mills.imgs), xb = X(por.nos.imgs), yc = 86;
      s += `<g class="ca-cota ca-cota-ord"><path class="ca-cota-l" d="M${xa} ${yc + 6}V${yc - 6}M${xa} ${yc}H${xb}M${xb} ${yc + 6}V${yc - 6}"/>` +
        `<text class="ca-cota-t" x="${(xa + xb) / 2}" y="${yc - 12}" text-anchor="middle">${t.ordens}</text></g>`;
    } else {
      const ya = Yimg(por.mills.imgs), yb = Yimg(por.nos.imgs), xc = X(6) + 38;
      s += `<g class="ca-cota ca-cota-ord"><path class="ca-cota-l" d="M${xc - 6} ${ya}H${xc + 6}M${xc} ${ya}V${yb}M${xc - 6} ${yb}H${xc + 6}"/>` +
        `<text class="ca-cota-t" x="${xc - 10}" y="${(ya + yb) / 2 - 14}" text-anchor="end">${t.ordens.split(' ').slice(0, 3).join(' ')}</text>` +
        `<text class="ca-cota-t" x="${xc - 10}" y="${(ya + yb) / 2 + 6}" text-anchor="end">${t.ordens.split(' ').slice(3).join(' ')}</text></g>`;
    }

    vista.classList.toggle('ca-preparando', !site.reduzido);   // hidden until the animation has set its first frame
    vista.innerHTML = `<svg class="ca-svg" viewBox="0 0 ${VW} ${VH}" width="${VW}" height="${VH}" aria-hidden="true" focusable="false" style="--f:${G.f}px">${s}</svg>`;

    // hit areas: real buttons over each study, so they take focus and show a tip
    let botoes = '';
    for (const e of ESTUDOS) {
      const [x0, y0] = pos(e, 1), [x1, y1] = pos(e, e.sc);
      const caixa = [Math.min(x0, x1) - 16, Math.min(y0, y1) - 16, Math.abs(x1 - x0) + 32, Math.abs(y1 - y0) + 32];
      const pc = (v, tot) => (100 * v / tot).toFixed(3) + '%';
      botoes += `<button type="button" class="ca-hit" data-id="${e.id}" style="left:${pc(caixa[0], VW)};top:${pc(caixa[1], VH)};width:${pc(caixa[2], VW)};height:${pc(caixa[3], VH)}" aria-label="${nomeDe(e)}: ${site.fmt(e.imgs)} ${t.img}, ${e.sc} ${e.sc === 1 ? t.um1 : t.n}"></button>`;
    }
    vista.insertAdjacentHTML('beforeend', `<div class="ca-hits">${botoes}</div><div class="ca-dica" role="tooltip" hidden></div>`);
    ligarDicas(G, pos);

    botaoReplay.textContent = t.replay;
    botaoReplay.insertAdjacentHTML('afterbegin', site.icone('rotate-ccw', 15));
    legenda.textContent = t.legenda;
    const lista = ESTUDOS.map(e => `${nomeDe(e)}: ${site.fmt(e.imgs)} ${t.img}, ${e.sc} ${e.sc === 1 ? t.um1 : t.n}.`).join(' ');
    sr.textContent = t.alt({ lista, nos: site.fmt(52895) });
  }

  function ligarDicas(G, pos) {
    const dica = vista.querySelector('.ca-dica');
    const t = T();
    const mostrar = (id, btn) => {
      const e = ESTUDOS.find(x => x.id === id);
      const itens = e.olhou.map(k => t[k]);
      const lista = itens.length > 1 ? `${itens.slice(0, -1).join(', ')} ${t.e} ${itens[itens.length - 1]}` : itens[0];
      dica.innerHTML = `<b>${nomeDe(e)}</b><span>${site.fmt(e.imgs)} ${t.img}, ${e.sc} ${e.sc === 1 ? t.um1 : t.n}</span>` +
        `<span class="ca-dica-o">${t.olhou} ${lista}.${e.compara ? ' ' + t.compara : ''}</span>`;
      dica.hidden = false;
      const [x0, y0] = pos(e, 1), [x1, y1] = pos(e, e.sc);
      const cx = (x0 + x1) / 2 / G.VW, cy = Math.min(y0, y1) / G.VH;
      dica.style.left = (100 * cx).toFixed(2) + '%';
      dica.style.top = (100 * cy).toFixed(2) + '%';
      dica.classList.toggle('ca-dica-esq', cx > 0.62);
      vista.querySelectorAll('.ca-est').forEach(g => g.classList.toggle('ca-foco', g.dataset.id === id));
      vista.classList.add('ca-com-foco');
    };
    const esconder = () => { dica.hidden = true; vista.classList.remove('ca-com-foco'); vista.querySelectorAll('.ca-foco').forEach(g => g.classList.remove('ca-foco')); };
    for (const b of vista.querySelectorAll('.ca-hit')) {
      b.addEventListener('mouseenter', () => mostrar(b.dataset.id, b));
      b.addEventListener('focus', () => mostrar(b.dataset.id, b));
      b.addEventListener('mouseleave', esconder);
      b.addEventListener('blur', esconder);
      b.addEventListener('click', () => (dica.hidden ? mostrar(b.dataset.id, b) : esconder()));
    }
  }

  function animar() {
    if (tl) { tl.kill(); tl = null; }
    if (!gsap || site.reduzido) { figura._tl = null; vista.classList.remove('ca-preparando'); return; }
    const q = (sel) => [...vista.querySelectorAll(sel)];
    const est = (id) => vista.querySelector(`.ca-est[data-id="${id}"]`);
    const linha = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const existe = (a) => a && (a.length === undefined || a.length > 0);
    // same calls as the timeline, but an empty target is skipped instead of warning
    const t = {
      from: (a, ...r) => existe(a) && linha.from(a, ...r),
      to: (a, ...r) => existe(a) && linha.to(a, ...r),
      fromTo: (a, ...r) => existe(a) && linha.fromTo(a, ...r),
      addLabel: (...r) => linha.addLabel(...r),
    };
    const largo = largoAtual;

    // draw an SVG line by growing its dash
    const tracar = (els, dur, pos) => {
      for (const el of els) {
        const len = el.getTotalLength ? el.getTotalLength() : 100;
        el.style.strokeDasharray = len; el.style.strokeDashoffset = len;
      }
      t.to(els, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut', stagger: 0.05 }, pos);
    };
    const contar = (el, pos, dur = 0.9) => {
      const alvo = parseInt(el.dataset.n, 10), un = ' ' + T().img + (el.dataset.un || '');
      const o = { v: 0 };
      t.to(o, { v: alvo, duration: dur, ease: 'power2.out', onUpdate() { el.textContent = site.fmt(Math.round(o.v)) + un; }, onComplete() { el.textContent = site.fmt(alvo) + un; } }, pos);
    };
    // lenses pop in from nothing: the circles grow from radius 0 about their own centre
    const surgir = (el, i, pos, passo, dur, ease) => {
      t.from([...el.querySelectorAll('.ca-l-c, .ca-l-i, .ca-l-o')], { attr: { r: 0 }, duration: dur, ease }, pos + i * passo);
      t.from(el, { opacity: 0, duration: dur * 0.5 }, pos + i * passo);
    };
    const cair = (id, pos) => {
      const e = est(id);
      const lentes = [...e.querySelectorAll('.ca-a')];
      t.fromTo(lentes, { y: largo ? -170 : 0, x: largo ? 0 : 120, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.09 }, pos);
      t.from(e.querySelectorAll('.ca-nome'), { opacity: 0, y: 6, duration: 0.5 }, pos + 0.45);
      t.from(e.querySelectorAll('.ca-lider'), { opacity: 0, duration: 0.4 }, pos + 0.45);
      const n = e.querySelector('.ca-num');
      t.from(n, { opacity: 0, duration: 0.4 }, pos + 0.45);
      contar(n, pos + 0.35);
    };

    // 1. the plate and its axes
    t.from(q('.ca-moldura'), { opacity: 0, duration: 0.7, stagger: 0.1 }, 0);
    tracar(q('.ca-eixo'), 0.8, 0.1);
    t.from(q('.ca-grade'), { opacity: 0, duration: 0.8 }, 0.4);
    t.from(q('.ca-marca, .ca-tick, .ca-tit'), { opacity: 0, duration: 0.6, stagger: 0.015 }, 0.5);
    // 2. the big studies, one lens each
    const grandes = ['shu', 'liu', 'dah', 'drd'];
    grandes.forEach((id, i) => cair(id, 1.1 + i * 0.28));
    if (q('.ca-cota-um').length) t.from(q('.ca-cota-um'), { opacity: 0, y: 8, duration: 0.6 }, 2.9);
    // 3. the two that compared scanners: columns grow
    t.addLabel('pequenos', 3.4);
    for (const [i, id] of ['kaur', 'mills'].entries()) {
      const e = est(id);
      const p = 3.4 + i * 0.9;
      tracar([e.querySelector('.ca-fio')], 0.1 * e.querySelectorAll('.ca-a').length + 0.3, p);
      e.querySelectorAll('.ca-a').forEach((el, i) => surgir(el, i, p, 0.1, 0.45, 'back.out(2.2)'));
      t.from(e.querySelectorAll('.ca-nome'), { opacity: 0, x: -8, duration: 0.5 }, p + 0.5);
      const n = e.querySelector('.ca-num');
      t.from(n, { opacity: 0, duration: 0.4 }, p + 0.5);
      contar(n, p + 0.45, 0.7);
    }
    // 4. nobody stood in the zone
    t.from(q('.ca-zona'), { opacity: 0, duration: 0.9 }, 5.4);
    t.from(q('.ca-vazio'), { opacity: 0, y: 8, duration: 0.7 }, 5.8);
    // 5. this work steps into it
    t.addLabel('nos', 7.0);
    const nos = est('nos');
    t.to(q('.ca-vazio'), { opacity: 0, duration: 0.5 }, 6.9);
    tracar([nos.querySelector('.ca-fio')], 0.9, 7.0);
    nos.querySelectorAll('.ca-a').forEach((el, i) => {
      surgir(el, i, 7.0, 0.11, 0.5, 'back.out(2.4)');
      const anel = el.querySelector('.ca-anel');
      t.from(anel, { attr: { r: parseFloat(anel.getAttribute('r')) * 2.2 }, opacity: 0, duration: 0.7 }, 7.05 + i * 0.11);
    });
    t.from(nos.querySelectorAll('.ca-nome'), { opacity: 0, x: -10, duration: 0.6 }, 7.7);
    const nn = nos.querySelector('.ca-num');
    t.from(nn, { opacity: 0, duration: 0.4 }, 7.8);
    contar(nn, 7.7, 1.2);
    t.to(q('.ca-zona'), { opacity: 0.55, duration: 0.8 }, 7.6);
    t.from(q('.ca-cota-ord'), { opacity: 0, duration: 0.7 }, 8.4);
    tl = linha;
    figura._tl = linha;
    vista.classList.remove('ca-preparando');
    if (comecou) linha.play(0);
  }

  const observador = new IntersectionObserver((es) => {
    for (const e of es) {
      visivel = e.isIntersecting;
      if (!tl) continue;
      if (visivel && !comecou) { comecou = true; tl.play(0); }
      else if (comecou && tl.progress() < 1) tl.paused(!visivel);
    }
  }, { threshold: 0.3 });

  const iniciarTudo = async () => {
    montar();
    try { gsap = await carregarGsap(); } catch (err) { console.warn('chapter antes: no animation', err); }
    animar();
    observador.observe(figura);
    if (site.reduzido) vista.classList.add('ca-estatico');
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
