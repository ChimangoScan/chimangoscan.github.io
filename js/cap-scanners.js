// Chapter V, "Three scanners, three different answers": three engraved lenses over the same pile of findings.
// Each scanner has its own hatch angle, and every dot is one (vulnerability, package) group placed in the part
// of the diagram where it belongs, so the overlaps are crossed hatching and the middle is almost bare.
// The lenses start apart, each holding its own list, and slide together: the findings that two scanners both
// reported land on the same dot and merge. Then three views (only one scanner, all three, the best single
// scanner) light the dots. Beside it: how many findings each scanner reported, and how many of its runs finished.
// Schematic: where a dot sits is drawn and the circles are not to scale; every number comes from the paper
// (fatos.js, Figure 4(a) region labels, Table V, Section IV-B and IV-C).

const TAU = Math.PI * 2;

function aleatorio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sai = (t) => 1 - Math.pow(1 - t, 3);

const NOMES = ['Trivy', 'Grype', 'OSV-Scanner'];
const D = {
  en: {
    titulo: (n) => `<b>${n} million</b> distinct (vulnerability, package) groups`,
    esquema: 'Schematic',
    nota: 'Dots stand for equal numbers of groups. The circles are not to scale. Numbers are millions of groups.',
    modos: ['reported by only one scanner', 'reported by all three', 'recovered by the best single scanner'],
    legendas: ['The same images, three scanners, three lists.', 'Only one scanner reported these. The other two did not.', 'All three scanners reported these.', 'In red, what the best single scanner leaves out, about one vulnerability in three.'],
    regiao: (nome, n) => `${nome}, ${n} million groups`,
    soUm: (nome) => `${nome} only`, todos: 'All three scanners', e: ' and ',
    volTitulo: 'Findings reported on the same images', dispersao: 'spread',
    runsTitulo: 'Runs that finished without error', falta: 'about one image in five',
    erros: (n) => `${n} errors, four in five a timeout on Trivy's own cache lock.`,
    legenda: 'What each scanner and each overlap found, how much each scanner reported, and how many of its runs finished (paper, Sections IV-B and IV-C, Figure 4 and Table V).',
    alt: (g) => `Three overlapping circles, one for each vulnerability scanner, over ${g} million distinct groups. Most groups sit in only one circle and very few in all three.`,
  },
  pt: {
    titulo: (n) => `<b>${n} milhões</b> de grupos distintos (vulnerabilidade, pacote)`,
    esquema: 'Esquema',
    nota: 'Cada ponto vale o mesmo número de grupos. Os círculos não estão em escala. Os números são milhões de grupos.',
    modos: ['apontados por apenas um scanner', 'apontados pelos três', 'recuperados pelo melhor scanner sozinho'],
    legendas: ['As mesmas imagens, três scanners, três listas.', 'Só um scanner apontou estes. Os outros dois não.', 'Os três scanners apontaram estes.', 'Em vermelho, o que o melhor scanner sozinho deixa de fora, cerca de uma vulnerabilidade em cada três.'],
    regiao: (nome, n) => `${nome}, ${n} milhões de grupos`,
    soUm: (nome) => `Só ${nome}`, todos: 'Os três scanners', e: ' e ',
    volTitulo: 'Achados relatados sobre as mesmas imagens', dispersao: 'diferença',
    runsTitulo: 'Execuções que terminaram sem erro', falta: 'cerca de uma imagem em cada cinco',
    erros: (n) => `${n} erros, quatro em cada cinco por tempo esgotado no próprio bloqueio de cache do Trivy.`,
    legenda: 'O que cada scanner e cada sobreposição achou, quanto cada scanner relatou e quantas das suas execuções terminaram (artigo, Seções IV-B e IV-C, Figura 4 e Tabela V).',
    alt: (g) => `Três círculos sobrepostos, um para cada scanner de vulnerabilidade, sobre ${g} milhões de grupos distintos. A maioria dos grupos está em um só círculo e pouquíssimos nos três.`,
  },
  es: {
    titulo: (n) => `<b>${n} millones</b> de grupos distintos (vulnerabilidad, paquete)`,
    esquema: 'Esquema',
    nota: 'Cada punto vale el mismo número de grupos. Los círculos no están a escala. Los números son millones de grupos.',
    modos: ['señalados por un solo escáner', 'señalados por los tres', 'recuperados por el mejor escáner por sí solo'],
    legendas: ['Las mismas imágenes, tres escáneres, tres listas.', 'Solo un escáner señaló estos. Los otros dos no.', 'Los tres escáneres señalaron estos.', 'En rojo, lo que deja fuera el mejor escáner por sí solo, cerca de una vulnerabilidad de cada tres.'],
    regiao: (nome, n) => `${nome}, ${n} millones de grupos`,
    soUm: (nome) => `Solo ${nome}`, todos: 'Los tres escáneres', e: ' y ',
    volTitulo: 'Hallazgos informados sobre las mismas imágenes', dispersao: 'diferencia',
    runsTitulo: 'Ejecuciones que terminaron sin error', falta: 'cerca de una imagen de cada cinco',
    erros: (n) => `${n} errores, cuatro de cada cinco por tiempo agotado en el propio bloqueo de caché de Trivy.`,
    legenda: 'Lo que halló cada escáner y cada superposición, cuánto informó cada escáner y cuántas de sus ejecuciones terminaron (artículo, Secciones IV-B y IV-C, Figura 4 y Tabla V).',
    alt: (g) => `Tres círculos superpuestos, uno por cada escáner de vulnerabilidades, sobre ${g} millones de grupos distintos. La mayoría de los grupos está en un solo círculo y muy pocos en los tres.`,
  },
};

// geometry of the diagram, in viewBox units (760 x 620)
const VB_W = 760, VB_H = 620, RAIO = 190, DIST = 172, CX = 380, Y0 = 205;
const ALTURA = DIST * Math.sqrt(3) / 2;
const CENTROS = [{ x: CX - DIST / 2, y: Y0 }, { x: CX + DIST / 2, y: Y0 }, { x: CX, y: Y0 + ALTURA }];   // Trivy, Grype, OSV-Scanner
const CENTROIDE = { x: CX, y: Y0 + ALTURA / 3 };
const ESCALA_INICIAL = 0.62, AFASTA = 1.3;       // apart state: smaller lenses, pushed away from the centroid
const BITS = [1, 2, 4];
const PONTOS_POR_MILHAO = 36;
const BEST = 1;                                    // Grype: its regions are the largest, see the report

function mascara(x, y) {
  let m = 0;
  for (let c = 0; c < 3; c++) { const dx = x - CENTROS[c].x, dy = y - CENTROS[c].y; if (dx * dx + dy * dy < RAIO * RAIO) m |= BITS[c]; }
  return m;
}
function folga(x, y) {
  let f = 1e9;
  for (let c = 0; c < 3; c++) f = Math.min(f, Math.abs(Math.hypot(x - CENTROS[c].x, y - CENTROS[c].y) - RAIO));
  return f;
}
const bits = (m) => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);

function folhaPronta(nome) {
  return new Promise((ok) => {
    const l = document.querySelector(`link[data-cap-css="${nome}"]`);
    if (!l || l.sheet) { ok(); return; }
    const fim = () => ok();
    l.addEventListener('load', fim, { once: true });
    l.addEventListener('error', fim, { once: true });
    setTimeout(fim, 4000);
  });
}

export async function iniciar(figura, site) {
  if (figura.dataset.pronto) return;
  figura.dataset.pronto = '1';
  site.css('cap-scanners');
  await folhaPronta('cap-scanners');
  montar(figura, site);
}

function montar(figura, site) {
  const secao = figura.closest('section');
  if (secao) secao.classList.add('capitulo-largo');
  const F = site.fatos, V = F.divergence.venn;
  const t = (k) => D[site.lingua][k];
  const f = site.fmt;
  const valor = { 1: V.trivy, 2: V.grype, 4: V.osv, 3: V.trivyGrype, 5: V.trivyOsv, 6: V.grypeOsv, 7: V.all };
  const porNome = { Trivy: F.perScanner[1], Grype: F.perScanner[2], 'OSV-Scanner': F.perScanner[3] };

  // ---------- labels at the middle of each region, then the dots around them ----------
  const regioes = {};
  for (const m of [1, 2, 3, 4, 5, 6, 7]) regioes[m] = { m, area: 0, melhor: -1, lx: 0, ly: 0, cand: [] };
  for (let y = 4; y < VB_H; y += 2) for (let x = 4; x < VB_W; x += 2) {
    const m = mascara(x, y); if (!m) continue;
    const g = regioes[m], fo = folga(x, y);
    g.area += 4;
    if (fo > g.melhor) { g.melhor = fo; g.lx = x; g.ly = y; }
    if (fo >= 7) g.cand.push(x, y);
  }
  const tamanhoRotulo = (m) => (m === 5 || m === 6 ? 16 : m === 7 ? 22 : bits(m) === 2 ? 22 : 27);
  const R = aleatorio(20260802);
  const dots = [];                                  // { x, y, m }
  for (const m of [7, 6, 5, 3, 4, 2, 1]) {
    const g = regioes[m], n = Math.round(valor[m] * PONTOS_POR_MILHAO);
    const excl = tamanhoRotulo(m) * (m === 5 || m === 6 ? 1.15 : 1.45);
    const cand = [];
    for (let k = 0; k < g.cand.length; k += 2) if (Math.hypot(g.cand[k] - g.lx, g.cand[k + 1] - g.ly) > excl) cand.push(g.cand[k], g.cand[k + 1]);
    const ordem = Array.from({ length: cand.length / 2 }, (_, i) => i);
    for (let i = ordem.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const a = ordem[i]; ordem[i] = ordem[j]; ordem[j] = a; }
    let minD = 0.95 * Math.sqrt(Math.max(1, (cand.length / 2) * 4) / n), escolhidos = [];
    for (let tent = 0; tent < 40; tent++) {
      escolhidos = [];
      for (const o of ordem) {
        const x = cand[o * 2], y = cand[o * 2 + 1];
        let ok = true;
        for (const p of escolhidos) { const dx = p[0] - x, dy = p[1] - y; if (dx * dx + dy * dy < minD * minD) { ok = false; break; } }
        if (ok) { escolhidos.push([x + (R() - 0.5), y + (R() - 0.5)]); if (escolhidos.length >= n) break; }
      }
      if (escolhidos.length >= n) break;
      minD *= 0.93;
    }
    for (const p of escolhidos) dots.push({ x: p[0], y: p[1], m });
  }
  const N = dots.length;

  // ---------- markup ----------
  const padrao = (id, ang) => `<pattern id="esc-h${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><line x1="0" y1="0" x2="0" y2="6" stroke="#12545a" stroke-width="1.15" stroke-opacity="0.26"/></pattern>`;
  const ANGULOS = [45, -45, 90];                     // Trivy "/", Grype "\", OSV-Scanner horizontal
  const circuloFundo = (c) => `<g class="esc-fund" data-c="${c}"><circle cx="${CENTROS[c].x}" cy="${CENTROS[c].y}" r="${RAIO}" fill="url(#esc-h${c})"/></g>`;
  const etiquetas = [
    { dx: -150, dy: -176, anc: 'middle' }, { dx: 150, dy: -176, anc: 'middle' }, { dx: 0, dy: RAIO + 28, anc: 'middle' },
  ];
  const circuloFrente = (c) => `<g class="esc-frente-c" data-c="${c}">
      <circle class="esc-aro" cx="${CENTROS[c].x}" cy="${CENTROS[c].y}" r="${RAIO}" fill="none" stroke="#12545a" stroke-width="2.2"/>
      <circle class="esc-aro2" cx="${CENTROS[c].x}" cy="${CENTROS[c].y}" r="${RAIO - 5}" fill="none" stroke="rgba(18,84,90,0.34)" stroke-width="0.9"/>
      <text class="esc-nome-c" x="${CENTROS[c].x + etiquetas[c].dx}" y="${CENTROS[c].y + etiquetas[c].dy}" text-anchor="${etiquetas[c].anc}" fill="#12545a">${NOMES[c]}</text></g>`;
  const numeros = [1, 2, 3, 4, 5, 6, 7].map((m) => {
    const g = regioes[m];
    return `<text class="esc-n${bits(m) === 2 && (m === 5 || m === 6) ? ' esc-n-p' : ''}" data-m="${m}" x="${g.lx.toFixed(1)}" y="${(g.ly + tamanhoRotulo(m) * 0.35).toFixed(1)}" text-anchor="middle" font-size="${tamanhoRotulo(m)}" fill="#12545a">0</text>`;
  }).join('');
  const lista = { 1: 'Trivy', 2: 'Grype', 4: 'OSV-Scanner', 3: 'Trivy+Grype', 5: 'Trivy+OSV-Scanner', 6: 'Grype+OSV-Scanner', 7: 'all' };
  const icone = (modo) => {
    const r = 13, cs = [[19, 17], [37, 17], [28, 32.6]];
    const circ = (i, extra = '') => `<circle cx="${cs[i][0]}" cy="${cs[i][1]}" r="${r}" ${extra}/>`;
    const clips = cs.map((c, i) => `<clipPath id="esc-i${modo}${i}">${circ(i)}</clipPath>`).join('');
    const rim = cs.map((c, i) => circ(i, 'fill="none" stroke="#12545a" stroke-width="1"')).join('');
    let cor;
    if (modo === 'one') cor = cs.map((c, i) => circ(i, 'fill="#b0262b"')).join('') +
      [[0, 1], [0, 2], [1, 2]].map(([a, b]) => `<g clip-path="url(#esc-i${modo}${b})">${circ(a, 'fill="#f6f5ee"')}</g>`).join('');
    else if (modo === 'all') cor = `<g clip-path="url(#esc-i${modo}1)"><g clip-path="url(#esc-i${modo}2)">${circ(0, 'fill="#12545a"')}</g></g>`;
    else cor = circ(0, 'fill="#b0262b"') + circ(2, 'fill="#b0262b"') + circ(1, 'fill="#12545a"');
    return `<svg viewBox="0 0 56 50" width="56" height="50" aria-hidden="true"><defs>${clips}</defs>${cor}${rim}</svg>`;
  };
  const MODOS = ['one', 'all', 'best'];
  const pctModos = [F.divergence.onlyOnePct, F.divergence.allThreePct, F.divergence.bestSinglePct];
  const plaques = MODOS.map((m, i) => `<button type="button" class="esc-modo" data-m="${m}" aria-pressed="false">${icone(m)}
      <span class="esc-mt"><b data-pm="${i}"></b><span data-mt="${i}"></span></span></button>`).join('');
  const maxVol = Math.max(...F.perScanner.slice(1, 4).map((s) => s.findings));
  const ordemVol = [2, 1, 3];                         // Grype, Trivy, OSV-Scanner (indices in perScanner), largest first
  const idxEscaner = { 1: 0, 2: 1, 3: 2 };            // perScanner index -> circle index
  const linhasVol = ordemVol.map((ps) => { const s = F.perScanner[ps], c = idxEscaner[ps]; return `<button type="button" class="esc-linha" data-s="${c}" aria-pressed="false">
      <span class="esc-nome"><i class="esc-am" data-s="${c}"></i><b>${NOMES[c]}</b></span>
      <span class="esc-pista"><span class="esc-fita" data-s="${c}" style="--w:${(s.findings / maxVol * 100).toFixed(2)}%"></span>${ps === 3 ? `<span class="esc-ext" style="--l:${(s.findings / maxVol * 100).toFixed(2)}%"><b></b> <small data-t="dispersao"></small></span>` : ''}</span>
      <span class="esc-val" data-vv="${ps}"></span></button>`; }).join('');
  const linhasRun = [1, 2, 3].map((ps) => { const s = F.perScanner[ps], c = idxEscaner[ps]; return `<button type="button" class="esc-linha${ps === 1 ? ' esc-linha-trivy' : ''}" data-s="${c}" aria-pressed="false">
      <span class="esc-nome"><i class="esc-am" data-s="${c}"></i><b>${NOMES[c]}</b></span>
      <span class="esc-pista esc-pista-run"><span class="esc-fita" data-s="${c}" style="--w:${s.ok}%"></span>${ps === 1 ? `<span class="esc-falta" style="--l:${s.ok}%"></span><span class="esc-falta-t" style="--l:${s.ok}%" data-t="falta"></span>` : ''}</span>
      <span class="esc-val" data-rv="${ps}"></span></button>`; }).join('');

  figura.innerHTML = `
  <div class="esc">
    <div class="esc-placa">
      <p class="esc-titulo" data-titulo></p>
      <div class="esc-venn">
        <svg class="esc-camada esc-svg-fundo" viewBox="0 0 ${VB_W} ${VB_H}" aria-hidden="true"><defs>${ANGULOS.map((a, i) => padrao(i, a)).join('')}</defs>${[0, 1, 2].map(circuloFundo).join('')}</svg>
        <canvas class="esc-camada esc-tela" aria-hidden="true"></canvas>
        <svg class="esc-camada esc-svg-frente" viewBox="0 0 ${VB_W} ${VB_H}" aria-hidden="true">${[0, 1, 2].map(circuloFrente).join('')}<g class="esc-numeros">${numeros}</g></svg>
        <div class="esc-dica" role="status" aria-live="off"></div>
      </div>
      <div class="esc-modos" role="group">${plaques}</div>
      <p class="esc-legenda" aria-live="polite"></p>
      <p class="esc-nota"><span class="esc-selo" data-t="esquema"></span> <span data-t="nota"></span></p>
      <ul class="esc-vh" data-vh></ul>
    </div>
    <div class="esc-lado">
      <div class="esc-painel esc-vol">
        <p class="esc-ptitulo" data-t="volTitulo"></p>
        <div class="esc-linhas">${linhasVol}</div>
      </div>
      <div class="esc-painel esc-run">
        <p class="esc-ptitulo" data-t="runsTitulo"></p>
        <div class="esc-linhas">${linhasRun}</div>
        <p class="esc-erros" data-erros></p>
      </div>
    </div>
  </div>
  <figcaption data-t="legenda"></figcaption>`;

  const $ = (s, r = figura) => r.querySelector(s);
  const $$ = (s, r = figura) => [...r.querySelectorAll(s)];
  const raiz = $('.esc'), venn = $('.esc-venn'), tela = $('.esc-tela'), ctx = tela.getContext('2d');
  const fundos = $$('.esc-fund'), frentes = $$('.esc-frente-c'), dica = $('.esc-dica'), legenda = $('.esc-legenda');
  const numerosEl = $$('.esc-n');

  // ---------- state ----------
  let modo = null, foco = null, focoFixo = null, regiaoHover = null;
  let e = 0, intro = false, finalizou = false, comecou = false;
  const fade = [0, 0, 0];
  const INK = [18, 84, 90], RED = [176, 38, 43];
  const ESTADOS = {
    neutro: [...INK, 0.8, 2.3], foco: [...INK, 0.95, 2.7], apagado: [...INK, 0.13, 1.9],
    vermelho: [...RED, 1, 3.1], forte: [...INK, 1, 3.4],
  };
  const cur = new Float32Array(N * 5), tgt = new Float32Array(N * 5);
  for (let i = 0; i < N; i++) cur.set(ESTADOS.neutro, i * 5);
  function escolher(i) {
    const m = dots[i].m;
    if (regiaoHover != null) return m === regiaoHover ? ESTADOS.forte : ESTADOS.apagado;
    if (foco != null) return (m & BITS[foco]) ? ESTADOS.foco : ESTADOS.apagado;
    if (modo === 'one') return bits(m) === 1 ? ESTADOS.vermelho : ESTADOS.apagado;
    if (modo === 'all') return m === 7 ? ESTADOS.forte : ESTADOS.apagado;
    if (modo === 'best') return (m & BITS[BEST]) ? ESTADOS.neutro : ESTADOS.vermelho;
    return ESTADOS.neutro;
  }
  function alvos() { for (let i = 0; i < N; i++) tgt.set(escolher(i), i * 5); acordar(); }

  // ---------- canvas ----------
  let W = 0, H = 0, dpr = 1, K = 1, cssW = 0;
  function ajustar() {
    cssW = venn.clientWidth; if (!cssW) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.round(cssW * dpr); H = Math.round(cssW * VB_H / VB_W * dpr);
    tela.width = W; tela.height = H; K = W / VB_W;
    desenhar();
  }
  function posicao(c, ex, qx, qy) {
    const s = ESCALA_INICIAL + (1 - ESCALA_INICIAL) * ex, afasta = AFASTA * (1 - ex);
    const ccx = CENTROS[c].x + (CENTROS[c].x - CENTROIDE.x) * afasta, ccy = CENTROS[c].y + (CENTROS[c].y - CENTROIDE.y) * afasta;
    return [ccx + s * (qx - CENTROS[c].x), ccy + s * (qy - CENTROS[c].y)];
  }
  function transformar(ex) {
    const s = ESCALA_INICIAL + (1 - ESCALA_INICIAL) * ex, afasta = AFASTA * (1 - ex);
    for (let c = 0; c < 3; c++) {
      const ccx = CENTROS[c].x + (CENTROS[c].x - CENTROIDE.x) * afasta, ccy = CENTROS[c].y + (CENTROS[c].y - CENTROIDE.y) * afasta;
      const tr = `translate(${ccx.toFixed(2)} ${ccy.toFixed(2)}) scale(${s.toFixed(4)}) translate(${-CENTROS[c].x} ${-CENTROS[c].y})`;
      fundos[c].setAttribute('transform', tr); frentes[c].setAttribute('transform', tr);
      fundos[c].style.opacity = frentes[c].style.opacity = fade[c].toFixed(3);
    }
  }
  // dots are two small pre-drawn sprites (ink and red) blitted at the right size; a dot half way between the
  // two colours is drawn with both sprites at complementary strength
  const sprite = (cor) => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = cor; g.beginPath(); g.arc(16, 16, 15, 0, TAU); g.fill(); return c; };
  const sprTinta = sprite('rgb(18,84,90)'), sprVerm = sprite('rgb(176,38,43)');
  function desenhar() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const par = [0, 1, 2].map((c) => {
      const s = ESCALA_INICIAL + (1 - ESCALA_INICIAL) * e, afasta = AFASTA * (1 - e);
      return { s, ox: CENTROS[c].x + (CENTROS[c].x - CENTROIDE.x) * afasta, oy: CENTROS[c].y + (CENTROS[c].y - CENTROIDE.y) * afasta };
    });
    for (let passo = 0; passo < 2; passo++) {
      for (let i = 0; i < N; i++) {
        const o = i * 5, a = cur[o + 3];
        if ((a < 0.5) !== (passo === 0)) continue;
        const d = dots[i], vm = Math.max(0, Math.min(1, (cur[o] - INK[0]) / (RED[0] - INK[0]))), raio = cur[o + 4] * K, lado = raio * 2;
        for (let c = 0; c < 3; c++) {
          if (!(d.m & BITS[c]) || fade[c] <= 0.003) continue;
          const px = (par[c].ox + par[c].s * (d.x - CENTROS[c].x)) * K - raio, py = (par[c].oy + par[c].s * (d.y - CENTROS[c].y)) * K - raio;
          if (vm < 0.99) { ctx.globalAlpha = a * fade[c] * (1 - vm); ctx.drawImage(sprTinta, px, py, lado, lado); }
          if (vm > 0.01) { ctx.globalAlpha = a * fade[c] * vm; ctx.drawImage(sprVerm, px, py, lado, lado); }
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  // ---------- scheduler ----------
  let visivel = false, raf = 0, ultimo = 0;
  const tarefas = new Set();
  function quadro(agora) {
    raf = 0;
    const dt = Math.min(0.05, (agora - (ultimo || agora)) / 1000); ultimo = agora;
    for (const fn of [...tarefas]) if (fn(agora, dt) === false) tarefas.delete(fn);
    if (visivel && tarefas.size) raf = requestAnimationFrame(quadro); else ultimo = 0;
  }
  function acordar() { tarefas.add(tarefaCores); if (visivel && !raf) raf = requestAnimationFrame(quadro); }
  function animar(ms, cb, ease = suave, atraso = 0) {
    return new Promise((ok) => {
      let t0 = 0;
      tarefas.add((agora) => {
        if (!t0) t0 = agora + atraso;
        const p = Math.max(0, Math.min(1, (agora - t0) / ms));
        cb(ease(p), p);
        if (p >= 1) { ok(); return false; }
      });
      if (visivel && !raf) raf = requestAnimationFrame(quadro);
    });
  }
  function tarefaCores(agora, dt) {
    const k = site.reduzido ? 1 : 1 - Math.exp(-dt * 11);
    let mexeu = false;
    for (let i = 0; i < N * 5; i++) { const d = tgt[i] - cur[i]; if (Math.abs(d) > 0.004) { cur[i] += d * k; mexeu = true; } else cur[i] = tgt[i]; }
    desenhar();
    return mexeu || (intro && !finalizou);
  }

  // ---------- views ----------
  function atualizarUI() {
    $$('.esc-modo').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === modo)));
    const ef = foco != null ? foco : focoFixo;
    $$('.esc-linha').forEach((b) => b.setAttribute('aria-pressed', String(focoFixo != null && +b.dataset.s === focoFixo)));
    $$('.esc-linha').forEach((b) => b.classList.toggle('esc-em-foco', ef != null && +b.dataset.s === ef));
    frentes.forEach((g, c) => g.classList.toggle('esc-em-foco', ef != null && c === ef));
    venn.dataset.modo = modo || '';
    const idx = modo === 'one' ? 1 : modo === 'all' ? 2 : modo === 'best' ? 3 : 0;
    legenda.textContent = t('legendas')[idx];
    numerosEl.forEach((n) => n.classList.toggle('esc-n-vermelho', (modo === 'one' && bits(+n.dataset.m) === 1) || (modo === 'best' && !(+n.dataset.m & BITS[BEST]))));
    numerosEl.forEach((n) => n.classList.toggle('esc-n-apagado', (modo === 'one' && bits(+n.dataset.m) !== 1) || (modo === 'all' && +n.dataset.m !== 7)));
  }
  function ir(novo) {
    modo = novo; foco = null; regiaoHover = null; atualizarUI(); alvos();
  }
  $$('.esc-modo').forEach((b) => b.addEventListener('click', () => { parou = true; ir(modo === b.dataset.m ? null : b.dataset.m); }));
  $$('.esc-linha').forEach((b) => {
    const c = +b.dataset.s;
    b.addEventListener('pointerenter', () => { if (!finalizou) return; foco = c; atualizarUI(); alvos(); });
    b.addEventListener('pointerleave', () => { foco = null; atualizarUI(); alvos(); });
    b.addEventListener('focus', () => { if (!finalizou) return; foco = c; atualizarUI(); alvos(); });
    b.addEventListener('blur', () => { foco = null; atualizarUI(); alvos(); });
    b.addEventListener('click', () => { parou = true; focoFixo = focoFixo === c ? null : c; foco = null; atualizarUI(); alvos(); });
  });
  // pointing at a region reads it
  function regiaoEm(ev) {
    const r = venn.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width * VB_W, y = (ev.clientY - r.top) / r.height * VB_H;
    return { m: mascara(x, y), x: ev.clientX - r.left, y: ev.clientY - r.top, w: r.width };
  }
  function nomeRegiao(m) {
    if (m === 7) return t('todos');
    const ns = NOMES.filter((_, c) => m & BITS[c]);
    return t('soUm')(ns.join(t('e')));
  }
  function apontar(ev) {
    if (!finalizou) return;
    const r = regiaoEm(ev);
    if (!r.m) { sairDaRegiao(); return; }
    if (regiaoHover !== r.m) { regiaoHover = r.m; alvos(); }
    dica.textContent = t('regiao')(nomeRegiao(r.m), f(valor[r.m], 1));
    dica.classList.add('ver');
    const w = dica.offsetWidth;
    dica.style.transform = `translate(${Math.max(4, Math.min(r.w - w - 4, r.x - w / 2)).toFixed(0)}px, ${(r.y - 44).toFixed(0)}px)`;
  }
  function sairDaRegiao() { if (regiaoHover != null) { regiaoHover = null; alvos(); } dica.classList.remove('ver'); }
  venn.addEventListener('pointermove', apontar);
  venn.addEventListener('pointerdown', apontar);
  venn.addEventListener('pointerleave', sairDaRegiao);

  // ---------- text ----------
  function textos() {
    $$('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    $('[data-titulo]').innerHTML = t('titulo')(f(F.divergence.groupsM, 1));
    $$('[data-mt]').forEach((el) => { el.textContent = t('modos')[+el.dataset.mt]; });
    $$('[data-vv]').forEach((el) => { el.textContent = `${f(F.perScanner[+el.dataset.vv].findings / 1e6, 1)} M`; });
    $$('[data-pm]').forEach((el) => { el.textContent = `${f(pctModos[+el.dataset.pm], 1)}%`; });
    $$('[data-rv]').forEach((el) => { el.textContent = `${f(F.perScanner[+el.dataset.rv].ok, 1)}%`; });
    $('.esc-ext b').textContent = `${f(F.divergence.spread, 2)}×`;
    $('[data-erros]').textContent = t('erros')(f(F.trivyErrors));
    numerosEl.forEach((n) => { if (n.dataset.vivo !== '1') n.textContent = f(comecou ? valor[+n.dataset.m] : 0, 1); });
    $('[data-vh]').innerHTML = [1, 2, 4, 3, 5, 6, 7].map((m) => `<li>${t('regiao')(nomeRegiao(m), f(valor[m], 1))}</li>`).join('');
    venn.setAttribute('role', 'img'); venn.setAttribute('aria-label', t('alt')(f(F.divergence.groupsM, 1)));
    atualizarUI();
  }
  site.aoTrocarLingua(() => textos());

  // ---------- intro ----------
  let parou = false;
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  async function entrar() {
    comecou = true;
    if (site.reduzido) {
      fade.fill(1); e = 1; intro = true; finalizou = true; transformar(1); textos(); raiz.classList.add('anima', 'lado-anima');
      numerosEl.forEach((n) => n.classList.add('ver'));
      for (let i = 0; i < N; i++) cur.set(escolher(i), i * 5);
      alvos(); desenhar(); return;
    }
    intro = true;
    raiz.classList.add('anima');
    await Promise.all([0, 1, 2].map((c) => animar(700, (p) => { fade[c] = p; transformar(e); desenhar(); }, sai, c * 140)));
    await espera(150);
    await animar(2000, (p) => { e = p; transformar(e); }, suave);
    finalizou = true; raiz.classList.add('lado-anima');
    numerosEl.forEach((n) => { n.dataset.vivo = '1'; n.classList.add('ver'); });
    await animar(1100, (p) => { numerosEl.forEach((n) => { n.textContent = f(valor[+n.dataset.m] * p, 1); }); }, sai);
    numerosEl.forEach((n) => { n.dataset.vivo = '0'; });
    textos();
    alvos();
    const passos = ['one', 'all', 'best', null];
    await espera(1800);
    for (const m of passos) {
      if (parou || !visivel) return;
      ir(m);
      await espera(m === null ? 1 : 3400);
    }
  }

  const ro = new ResizeObserver(() => ajustar());
  ro.observe(venn);
  const io = new IntersectionObserver((es) => {
    for (const en of es) {
      visivel = en.isIntersecting;
      if (visivel) { if (!comecou && en.intersectionRatio >= 0.25) entrar(); acordar(); }
      else if (raf) { cancelAnimationFrame(raf); raf = 0; ultimo = 0; }
    }
  }, { threshold: [0, 0.25, 0.5] });
  io.observe(figura);
  textos();
  transformar(0);
  for (let i = 0; i < N; i++) tgt.set(ESTADOS.neutro, i * 5);
  requestAnimationFrame(() => { ajustar(); raiz.classList.add('pronto'); });
}
