// Chapter VII, "Where a flaw does the most damage."
// An ink drop. A small red disc is the images that carry the flaw directly. Droplets run along the layer graph
// and a stain spreads over the page: the distinct images built on them. Disc and stain share one scale, so the
// area is the number of images. Below, a tangle of lines shows what a rank correlation near zero looks like.
// Numbers come from Tables VII and VIII and Sec. IV-F of the paper. The tangle is a schematic.

const TXT = {
  en: {
    alt: 'An ink drop. On the left, a small red disc for the 23,013 images that carry CVE-2026-27171, in zlib, directly. On the right, a stain about 49 times larger in area for the 1,129,391 distinct images built on them. That CVE sits in 44.9% of the scanned images, which carry 47.3% of all exposure. Below, pull count and vulnerability count are uncorrelated, with Spearman rho from minus 0.04 to minus 0.01.',
    stage: 'How far one flaw spreads',
    direct: 'images carry it directly',
    down: 'distinct images built on them',
    link: 'through the layer graph',
    factor: 'downstream for every image that carries it',
    areaNote: 'The area of the disc and of the stain is the number of images.',
    listHead: 'Five flaws that spread this far',
    listHint: 'Choose one to see its reach.',
    sharesHead: '{cve}, {pkg}, in the corpus',
    shImg: 'of the scanned images carry it',
    shExp: 'of all exposure sits in those images',
    shNote: 'Exposure is an image\u2019s own pulls plus the pulls of every image built on it.',
    popHead: 'Popular is not better maintained',
    ax1: 'most pulled', ax2: 'least pulled', ax3: 'fewest vulnerabilities', ax4: 'most vulnerabilities',
    tangleNote: 'Each line joins one image\u2019s pull rank to its vulnerability rank.',
    schem: 'Schematic',
    schemNote: 'Forty lines show what a correlation near zero looks like.',
    rhoHead: 'Spearman <span class="alc-rho-s">\u03c1</span>',
    r1: 'pull count against vulnerabilities',
    r2: 'exposure against vulnerabilities',
    r3: 'exposure against critical vulnerabilities',
    e1: 'more pulls, fewer vulnerabilities', e0: 'no relation', e2: 'more pulls, more vulnerabilities',
    dec1: 'median vulnerabilities in the highest-exposure decile',
    dec2: 'critical prevalence, which stays near this across the higher-exposure deciles',
    replay: 'Spread it again',
    fonte: 'Paper, Sections IV-F and IV-G.',
  },
  pt: {
    alt: 'Uma gota de tinta. À esquerda, um disco vermelho pequeno para as 23.013 imagens que carregam a CVE-2026-27171, no zlib, diretamente. À direita, uma mancha com área cerca de 49 vezes maior para as 1.129.391 imagens distintas construídas sobre elas. Essa CVE está em 44,9% das imagens escaneadas, que somam 47,3% de toda a exposição. Abaixo, o número de pulls e o de vulnerabilidades não têm correlação, com ρ de Spearman de menos 0,04 a menos 0,01.',
    stage: 'Até onde uma falha se espalha',
    direct: 'imagens a carregam diretamente',
    down: 'imagens distintas construídas sobre elas',
    link: 'pelo grafo de camadas',
    factor: 'descendentes para cada imagem que a carrega',
    areaNote: 'A área do disco e a da mancha é o número de imagens.',
    listHead: 'Cinco falhas que chegam tão longe',
    listHint: 'Escolha uma para ver o alcance dela.',
    sharesHead: '{cve}, {pkg}, no corpus',
    shImg: 'das imagens escaneadas a carregam',
    shExp: 'de toda a exposição está nessas imagens',
    shNote: 'Exposição é o número de pulls da própria imagem mais o de cada imagem construída sobre ela.',
    popHead: 'Popular não quer dizer mais bem cuidada',
    ax1: 'mais baixada', ax2: 'menos baixada', ax3: 'menos vulnerabilidades', ax4: 'mais vulnerabilidades',
    tangleNote: 'Cada linha liga a posição de uma imagem em pulls à posição dela em vulnerabilidades.',
    schem: 'Esquema',
    schemNote: 'Quarenta linhas mostram como é uma correlação perto de zero.',
    rhoHead: '<span class="alc-rho-s">\u03c1</span> de Spearman',
    r1: 'pulls contra vulnerabilidades',
    r2: 'exposição contra vulnerabilidades',
    r3: 'exposição contra vulnerabilidades críticas',
    e1: 'mais pulls, menos vulnerabilidades', e0: 'sem relação', e2: 'mais pulls, mais vulnerabilidades',
    dec1: 'vulnerabilidades na mediana do decil de maior exposição',
    dec2: 'de prevalência de vulnerabilidades críticas, que fica perto disso nos decis de maior exposição',
    replay: 'Espalhar de novo',
    fonte: 'Artigo, Seções IV-F e IV-G.',
  },
  es: {
    alt: 'Una gota de tinta. A la izquierda, un disco rojo pequeño para las 23.013 imágenes que tienen la CVE-2026-27171, en zlib, directamente. A la derecha, una mancha con un área unas 49 veces mayor para las 1.129.391 imágenes distintas construidas sobre ellas. Esa CVE está en el 44,9% de las imágenes escaneadas, que suman el 47,3% de toda la exposición. Abajo, la cantidad de pulls y la de vulnerabilidades no se correlacionan, con ρ de Spearman de menos 0,04 a menos 0,01.',
    stage: 'Hasta dónde se extiende una falla',
    direct: 'imágenes la tienen directamente',
    down: 'imágenes distintas construidas sobre ellas',
    link: 'por el grafo de capas',
    factor: 'descendientes por cada imagen que la tiene',
    areaNote: 'El área del disco y la de la mancha es la cantidad de imágenes.',
    listHead: 'Cinco fallas que llegan así de lejos',
    listHint: 'Elegí una para ver su alcance.',
    sharesHead: '{cve}, {pkg}, en el corpus',
    shImg: 'de las imágenes escaneadas la tienen',
    shExp: 'de toda la exposición está en esas imágenes',
    shNote: 'Exposición es la cantidad de pulls de la propia imagen más la de cada imagen construida sobre ella.',
    popHead: 'Popular no quiere decir mejor mantenida',
    ax1: 'más descargada', ax2: 'menos descargada', ax3: 'menos vulnerabilidades', ax4: 'más vulnerabilidades',
    tangleNote: 'Cada línea une la posición de una imagen en pulls con su posición en vulnerabilidades.',
    schem: 'Esquema',
    schemNote: 'Cuarenta líneas muestran cómo se ve una correlación cercana a cero.',
    rhoHead: '<span class="alc-rho-s">\u03c1</span> de Spearman',
    r1: 'pulls contra vulnerabilidades',
    r2: 'exposición contra vulnerabilidades',
    r3: 'exposición contra vulnerabilidades críticas',
    e1: 'más pulls, menos vulnerabilidades', e0: 'sin relación', e2: 'más pulls, más vulnerabilidades',
    dec1: 'vulnerabilidades en la mediana del decil de mayor exposición',
    dec2: 'de prevalencia de vulnerabilidades críticas, que queda cerca de eso en los deciles de mayor exposición',
    replay: 'Extender otra vez',
    fonte: 'Artículo, Secciones IV-F y IV-G.',
  },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sai = (t) => 1 - Math.pow(1 - t, 3);
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const MENOS = '\u2212';

function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MAIOR = 1144010;                                  // the largest downstream count in Table VIII
const RAIOS_TEMPO = { gota: 0.15, mancha: 1.3, fimMancha: 3.3, total: 6.0 };

// a permutation of 40 ranks whose Spearman correlation sits at about -0.01, like the paper's
function permutacao() {
  const n = 40, R = sorteio(20260802);
  for (let tent = 0; tent < 20000; tent++) {
    const p = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    let s = 0;
    for (let i = 0; i < n; i++) { const a = n - i, b = p[i] + 1; s += (a - b) * (a - b); }
    const rho = 1 - 6 * s / (n * (n * n - 1));
    if (Math.abs(rho + 0.01) < 0.003) return p;
  }
  return Array.from({ length: n }, (_, i) => i);
}

export function iniciar(figura, site) {
  site.css('cap-alcance');
  const secao = figura.closest('.capitulo');
  if (secao) secao.classList.add('capitulo-largo');

  const F = site.fatos;
  const prop = F.reach.propagationTable;               // [cve, pkg, direct, downstream, factor]
  let sel = prop.findIndex(r => r[0] === F.reach.topCve);

  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    sepia: estilo.getPropertyValue('--sepia').trim() || '#3e6b6b',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    papel: estilo.getPropertyValue('--papel').trim() || '#f6f5ee',
  };

  figura.innerHTML = `
  <div class="alc">
    <button type="button" class="alc-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    <div class="alc-linha1">
      <div class="alc-esq">
        <p class="alc-tit"><span data-k="stage"></span></p>
        <div class="alc-palco">
          <canvas class="alc-tela" aria-hidden="true"></canvas>
          <div class="alc-r alc-r-dir"><b data-c="dir">0</b><span data-k="direct"></span></div>
          <div class="alc-r alc-r-elo"><span data-k="link"></span></div>
          <div class="alc-r alc-r-fator"><b class="alc-x"></b><span data-k="factor"></span></div>
          <div class="alc-r alc-r-baixo"><b data-c="down">0</b><span data-k="down"></span></div>
        </div>
        <p class="alc-nota" data-k="areaNote"></p>
      </div>
      <div class="alc-dir">
        <div class="alc-bloco alc-lista">
          <h4 data-k="listHead"></h4>
          <ol>${prop.map((r, i) => `<li><button type="button" class="alc-lin" data-i="${i}" aria-pressed="false">
            <span class="alc-id">${r[0]}</span><span class="alc-pk">${r[1]}</span>
            <span class="alc-bar" aria-hidden="true"><i style="--w:${(r[4] / 50 * 100).toFixed(1)}%"></i></span>
            <span class="alc-f"></span></button></li>`).join('')}</ol>
          <p class="alc-dica" data-k="listHint"></p>
        </div>
        <div class="alc-bloco alc-parte">
          <h4 data-k="sharesHead"></h4>
          <div class="alc-sh"><div class="alc-sh-l"><b data-v="topImagePct"></b><span data-k="shImg"></span></div><div class="alc-trilho" aria-hidden="true"><i class="a" style="--w:${F.reach.topImagePct}%"></i></div></div>
          <div class="alc-sh"><div class="alc-sh-l"><b data-v="topExposurePct"></b><span data-k="shExp"></span></div><div class="alc-trilho" aria-hidden="true"><i class="b" style="--w:${F.reach.topExposurePct}%"></i></div></div>
          <p class="alc-nota" data-k="shNote"></p>
        </div>
      </div>
    </div>
    <div class="alc-linha2">
      <div class="alc-nos">
        <h4 data-k="popHead"></h4>
        <div class="alc-emaranhado">
          <canvas class="alc-tela2" aria-hidden="true"></canvas>
          <span class="alc-ax alc-ax1" data-k="ax1"></span><span class="alc-ax alc-ax2" data-k="ax2"></span>
          <span class="alc-ax alc-ax3" data-k="ax3"></span><span class="alc-ax alc-ax4" data-k="ax4"></span>
        </div>
        <p class="alc-nota"><span class="alc-selo" data-k="schem"></span> <span data-k="schemNote"></span> <span data-k="tangleNote"></span></p>
      </div>
      <div class="alc-rho">
        <h4 data-k="rhoHead"></h4>
        <div class="alc-regua" aria-hidden="true">
          <div class="alc-eixo"></div>
          <i class="alc-tq" style="left:0%"></i><i class="alc-tq alc-tq0" style="left:50%"></i><i class="alc-tq" style="left:100%"></i>
          <span class="alc-tl" style="left:0%" data-v="m1"></span><span class="alc-tl" style="left:50%">0</span><span class="alc-tl" style="left:100%" data-v="p1"></span>
          <span class="alc-te alc-te-a" style="left:0%" data-k="e1"></span><span class="alc-te alc-te-b" style="left:50%" data-k="e0"></span><span class="alc-te alc-te-c" style="left:100%" data-k="e2"></span>
          ${[F.reach.rhoPull, F.reach.rhoExposure, F.reach.rhoCritical].map((v, i) => `<div class="alc-ag alc-ag${i + 1}" style="left:${((v + 1) / 2 * 100).toFixed(2)}%"><span><b data-v="rho${i}"></b> <span data-k="r${i + 1}"></span></span></div>`).join('')}
        </div>
        <div class="alc-dec">
          <p><b data-v="dec369"></b><span data-k="dec1"></span></p>
          <p><b data-v="dec93"></b><span data-k="dec2"></span></p>
        </div>
      </div>
    </div>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.alc');
  const palco = figura.querySelector('.alc-palco');
  const tela = figura.querySelector('.alc-tela'), ctx = tela.getContext('2d');
  const tela2 = figura.querySelector('.alc-tela2'), ctx2 = tela2.getContext('2d');
  const emaranhado = figura.querySelector('.alc-emaranhado');
  const linhas = [...figura.querySelectorAll('.alc-lin')];
  const cDir = figura.querySelector('[data-c="dir"]'), cBaixo = figura.querySelector('[data-c="down"]');
  const rDir = figura.querySelector('.alc-r-dir'), rBaixo = figura.querySelector('.alc-r-baixo');
  const rFator = figura.querySelector('.alc-r-fator'), rElo = figura.querySelector('.alc-r-elo');
  const xFator = figura.querySelector('.alc-x');

  let lingua = site.lingua;

  // ---------- text ----------
  const num2 = (v) => (v < 0 ? MENOS : '') + site.fmt(Math.abs(v), 2);
  function rotular() {
    const t = TXT[lingua], f = site.fmt;
    const v = { cve: F.reach.topCve, pkg: F.reach.topPkg };
    for (const el of figura.querySelectorAll('[data-k]')) {
      el.innerHTML = (t[el.dataset.k] || '').replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    }
    const set = (k, s) => { figura.querySelector(`[data-v="${k}"]`).textContent = s; };
    set('topImagePct', f(F.reach.topImagePct, 1) + '%');
    set('topExposurePct', f(F.reach.topExposurePct, 1) + '%');
    set('m1', MENOS + '1'); set('p1', '+1');
    set('rho0', num2(F.reach.rhoPull)); set('rho1', num2(F.reach.rhoExposure)); set('rho2', num2(F.reach.rhoCritical));
    set('dec369', f(F.reach.topDecileMedian));
    set('dec93', f(93) + '%');
    linhas.forEach((b, i) => {
      b.querySelector('.alc-f').textContent = '\u00d7' + f(prop[i][4], 1);
      b.setAttribute('aria-label', `${prop[i][0]}, ${prop[i][1]}, \u00d7${f(prop[i][4], 1)}`);
    });
    figura.setAttribute('aria-label', t.alt);
    figura.setAttribute('role', 'group');
    figura.querySelector('.alc-replay').setAttribute('aria-label', t.replay);
    figura.querySelectorAll('.alc-lin').forEach(b => b.removeAttribute('title'));
    xFator.textContent = '\u00d7' + f(prop[sel][4], 1);
    textoDoPalco();
  }
  // the stage title carries the chosen flaw
  function textoDoPalco() {
    const tit = figura.querySelector('.alc-tit');
    tit.innerHTML = `<span>${TXT[lingua].stage}</span> <b class="alc-cve">${prop[sel][0]}</b> <i>${prop[sel][1]}</i>`;
  }

  // ---------- stage geometry ----------
  let W = 0, H = 0, dpr = 1, Rmax = 0, cxS = 0, cyS = 0, cxD = 0, cyD = 0;
  const fase = [0.7, 2.1, 4.0, 5.3, 1.9];
  function medir() {
    const r = palco.getBoundingClientRect();
    if (r.width < 60) return;
    W = Math.round(r.width); H = Math.round(r.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    Rmax = Math.min(H * 0.45, W * 0.33);
    cxS = W - Rmax * 1.16; cyS = H * 0.5;
    cxD = Math.max(Rmax * 0.2, W * 0.075); cyD = cyS;
    // labels follow the geometry
    rDir.style.left = '0px'; rDir.style.top = (cyD + Rmax * 0.2 + 22) + 'px';
    rBaixo.style.left = cxS + 'px'; rBaixo.style.top = cyS + 'px';
    rFator.style.left = ((cxD + cxS - Rmax) / 2 + 14) + 'px'; rFator.style.top = (cyS - H * 0.29) + 'px';
    rElo.style.left = ((cxD + cxS - Rmax) / 2 + 14) + 'px'; rElo.style.top = (cyS - H * 0.115) + 'px';
    desenhar();
  }

  // ---------- state that tweens when a flaw is chosen ----------
  const est = { dir: 0, baixo: 0, rd: 0, rs: 0, fator: 0 };
  const alvo = () => ({ dir: prop[sel][2], baixo: prop[sel][3], fator: prop[sel][4] });
  let tween = null;          // { t0, dur, from, to }
  let T = 0, Tsel = 0;
  let aberto = false;

  function valores() {
    // intro (T from 0) combined with the choice tween
    const a = alvo();
    const g1 = sai(clamp((T - 0.2) / 0.7));
    const g2 = sai(clamp((T - RAIOS_TEMPO.mancha) / (RAIOS_TEMPO.fimMancha - RAIOS_TEMPO.mancha)));
    let d = a.dir, b = a.baixo, fac = a.fator;
    if (tween) {
      const p = suave(clamp((T - tween.t0) / tween.dur));
      d = tween.from.dir + (a.dir - tween.from.dir) * p;
      b = tween.from.baixo + (a.baixo - tween.from.baixo) * p;
      fac = tween.from.fator + (a.fator - tween.from.fator) * p;
      if (p >= 1) tween = null;
    }
    return { dir: d, baixo: b, fator: fac, g1, g2 };
  }

  // ---------- the stain ----------
  function contorno(cx, cy, R, escala, folga, tt) {
    const pts = [], n = 120;
    for (let k = 0; k < n; k++) {
      const th = (k / n) * Math.PI * 2;
      const e = 1 + 0.045 * Math.sin(3 * th + fase[0]) + 0.03 * Math.sin(5 * th + fase[1]) + 0.017 * Math.sin(9 * th + fase[2]) + 0.009 * Math.sin(17 * th + fase[3])
        + folga * 0.05 * Math.sin(7 * th + 7 * tt + fase[4]) + folga * 0.04 * Math.sin(12 * th - 9 * tt);
      pts.push([cx + Math.cos(th) * R * escala * e, cy + Math.sin(th) * R * escala * e]);
    }
    return pts;
  }
  function trilha(pts) { ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }

  function curva(u, p0, p1, p2) {
    const w = 1 - u;
    return [w * w * p0[0] + 2 * w * u * p1[0] + u * u * p2[0], w * w * p0[1] + 2 * w * u * p1[1] + u * u * p2[1]];
  }

  function desenhar() {
    if (!W) return;
    const v = valores();
    const escalaR = Rmax / Math.sqrt(MAIOR);
    const rS = Math.sqrt(v.baixo) * escalaR * v.g2;
    const rD = Math.sqrt(v.dir) * escalaR * v.g1 * 1.0;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rFull = Math.sqrt(v.baixo) * escalaR;
    const p0 = [cxD + Math.sqrt(v.dir) * escalaR + 9, cyD];
    const p2 = [cxS - rFull - 8, cyS - rFull * 0.02];
    const p1 = [(p0[0] + p2[0]) / 2, cyS - H * 0.31];

    // the link along the layer graph: a dotted engraved line with an arrowhead
    const linkA = sai(clamp((T - 0.6) / 0.7));
    if (linkA > 0) {
      ctx.save();
      ctx.strokeStyle = COR.sepia; ctx.lineWidth = 1.1; ctx.setLineDash([1.5, 4.5]); ctx.lineCap = 'round';
      ctx.globalAlpha = 0.85 * linkA;
      ctx.beginPath();
      const passos = 48, ate = Math.floor(passos * linkA);
      for (let k = 0; k <= ate; k++) { const [x, y] = curva(k / passos, p0, p1, p2); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
      if (linkA >= 1) {
        ctx.setLineDash([]); ctx.lineWidth = 1.3;
        const [ax, ay] = curva(0.97, p0, p1, p2), [bx, by] = p2;
        const ang = Math.atan2(by - ay, bx - ax);
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 9 * Math.cos(ang - 0.4), by - 9 * Math.sin(ang - 0.4));
        ctx.moveTo(bx, by); ctx.lineTo(bx - 9 * Math.cos(ang + 0.4), by - 9 * Math.sin(ang + 0.4)); ctx.stroke();
      }
      ctx.restore();
    }

    // the stain
    if (rS > 0.5) {
      const folga = (1 - v.g2) * (v.g2 > 0 ? 1 : 0);
      const pts = contorno(cxS, cyS, rS, 1, folga, T);
      ctx.save();
      trilha(pts);
      ctx.fillStyle = 'rgba(176, 38, 43, 0.075)'; ctx.fill();
      ctx.clip();
      // hatching
      const sp = Math.max(3.4, Rmax / 52);
      ctx.strokeStyle = COR.vermelho; ctx.globalAlpha = 0.55; ctx.lineWidth = 0.9;
      ctx.beginPath();
      const x0 = cxS - rS * 1.2, y0 = cyS - rS * 1.2, L = rS * 2.4;
      for (let o = 0; o < L * 2; o += sp) { ctx.moveTo(x0 + o, y0); ctx.lineTo(x0 + o - L, y0 + L); }
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
      // ripples and the edge
      ctx.save();
      ctx.strokeStyle = COR.vermelho;
      for (const [esc, al, lw] of [[0.9, 0.5, 0.8], [0.72, 0.32, 0.8], [0.5, 0.26, 0.8]]) {
        ctx.globalAlpha = al * clamp(v.g2 * 2); ctx.lineWidth = lw;
        trilha(contorno(cxS, cyS, rS, esc, folga * 0.6, T + esc)); ctx.stroke();
      }
      ctx.globalAlpha = 1; ctx.lineWidth = 1.7;
      trilha(pts); ctx.stroke();
      ctx.restore();
    }

    // droplets running along the link
    if (!site.reduzido) {
      const lancamento = tween ? tween.t0 : 0.8;
      for (let i = 0; i < 14; i++) {
        const ts = lancamento + 0.15 + i * 0.07, u = (T - ts) / 0.8;
        if (u <= 0 || u >= 1) continue;
        const [x, y] = curva(sai(u), p0, p1, p2);
        ctx.fillStyle = COR.vermelho; ctx.globalAlpha = 0.9 * Math.sin(Math.PI * u) + 0.1;
        ctx.beginPath(); ctx.arc(x, y, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // the small disc: the images that carry the flaw directly
    if (rD > 0.3) {
      ctx.save();
      ctx.fillStyle = COR.vermelho;
      ctx.beginPath(); ctx.arc(cxD, cyD, rD, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = COR.vermelho; ctx.lineWidth = 1; ctx.globalAlpha = 0.6;
      ctx.beginPath(); ctx.arc(cxD, cyD, rD + 4.5, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.3;
      ctx.beginPath(); ctx.arc(cxD, cyD, rD + 8, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // the numbers
    cDir.textContent = site.fmt(T < 1.0 ? Math.round(v.dir * sai(clamp((T - 0.2) / 0.8))) : Math.round(v.dir));
    cBaixo.textContent = site.fmt(Math.round(v.baixo * (T < RAIOS_TEMPO.fimMancha ? v.g2 : 1)));
    xFator.textContent = '\u00d7' + site.fmt(v.fator, 1);
    const mostraFator = T >= RAIOS_TEMPO.fimMancha - 0.35;
    raiz.classList.toggle('alc-on-dir', T >= 0.45);
    raiz.classList.toggle('alc-on-elo', T >= 1.0);
    raiz.classList.toggle('alc-on-baixo', v.g2 >= 0.5);       // only once the stain is wide enough to hold the label
    raiz.classList.toggle('alc-on-fator', mostraFator);
    raiz.classList.toggle('alc-on-lado', T >= RAIOS_TEMPO.fimMancha);
  }

  // ---------- the tangle of ranks ----------
  const perm = permutacao();
  const N2 = perm.length;
  let T2 = 0, W2 = 0, H2 = 0;
  function medir2() {
    const r = emaranhado.getBoundingClientRect();
    if (r.width < 60) return;
    W2 = Math.round(r.width); H2 = Math.round(r.height);
    tela2.width = Math.round(W2 * dpr); tela2.height = Math.round(H2 * dpr);
    desenhar2();
  }
  function desenhar2() {
    if (!W2) return;
    ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx2.clearRect(0, 0, W2, H2);
    const m = 4, xa = W2 * 0.27, xb = W2 * 0.73, y0 = 14, y1 = H2 - 14;
    const yy = (k) => y0 + (k / (N2 - 1)) * (y1 - y0);
    // axes
    ctx2.strokeStyle = COR.tinta; ctx2.lineWidth = 1; ctx2.globalAlpha = 0.9;
    ctx2.beginPath(); ctx2.moveTo(xa, y0 - 8); ctx2.lineTo(xa, y1 + 8); ctx2.moveTo(xb, y0 - 8); ctx2.lineTo(xb, y1 + 8); ctx2.stroke();
    // lines
    for (let i = 0; i < N2; i++) {
      const p = clamp((T2 - 0.25 - i * 0.045) / 0.55);
      if (p <= 0) continue;
      const ya = yy(i), yb = yy(perm[i]);
      ctx2.globalAlpha = 0.62; ctx2.strokeStyle = COR.tinta; ctx2.lineWidth = 1;
      ctx2.beginPath(); ctx2.moveTo(xa, ya); ctx2.lineTo(xa + (xb - xa) * sai(p), ya + (yb - ya) * sai(p)); ctx2.stroke();
    }
    // dots
    ctx2.globalAlpha = 1; ctx2.fillStyle = COR.tinta;
    for (let i = 0; i < N2; i++) {
      const a = clamp((T2 - i * 0.012) / 0.3);
      if (a <= 0) continue;
      ctx2.globalAlpha = a;
      ctx2.beginPath(); ctx2.arc(xa, yy(i), 2.3 * m / 4, 0, Math.PI * 2); ctx2.fill();
      const q = clamp((T2 - 0.5 - i * 0.045) / 0.4);
      ctx2.globalAlpha = q;
      ctx2.beginPath(); ctx2.arc(xb, yy(perm[i]), 2.3 * m / 4, 0, Math.PI * 2); ctx2.fill();
    }
    ctx2.globalAlpha = 1;
    raiz.classList.toggle('alc-on-rho', T2 >= 1.2);
  }

  // ---------- clocks ----------
  let visivel = false, raf = 0, ultimo = 0, ate = 0;
  let vis2 = false, raf2 = 0, ultimo2 = 0;
  const FIM1 = RAIOS_TEMPO.total, FIM2 = 3.4;
  function quadro(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    T += Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    desenhar();
    if (T < Math.max(FIM1, ate)) raf = requestAnimationFrame(quadro);
  }
  function acordar(ateT) {
    if (ateT) ate = Math.max(ate, ateT);
    if (raf || !visivel || document.hidden || site.reduzido) return;
    if (T >= Math.max(FIM1, ate)) return;
    ultimo = performance.now(); raf = requestAnimationFrame(quadro);
  }
  function quadro2(agora) {
    raf2 = 0;
    if (!vis2 || document.hidden) return;
    T2 += Math.min(0.05, (agora - ultimo2) / 1000); ultimo2 = agora;
    desenhar2();
    if (T2 < FIM2) raf2 = requestAnimationFrame(quadro2);
  }
  function acordar2() {
    if (raf2 || !vis2 || document.hidden || site.reduzido || T2 >= FIM2) return;
    ultimo2 = performance.now(); raf2 = requestAnimationFrame(quadro2);
  }
  document.addEventListener('visibilitychange', () => { acordar(); acordar2(); });
  new IntersectionObserver((es) => { visivel = es[0].isIntersecting; if (visivel && !aberto) { aberto = true; T = 0; } acordar(); }, { threshold: 0.3 }).observe(palco);
  new IntersectionObserver((es) => { vis2 = es[0].isIntersecting; acordar2(); }, { threshold: 0.45 }).observe(emaranhado);

  function recomecar() {
    if (site.reduzido) return;
    T = 0; tween = null; T2 = 0;
    raiz.classList.add('alc-reinicia');                       // no fade-out of the old state, the page starts clean
    requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.remove('alc-reinicia')));
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (raf2) { cancelAnimationFrame(raf2); raf2 = 0; }
    desenhar(); desenhar2(); acordar(); acordar2();
  }
  figura.querySelector('.alc-replay').addEventListener('click', recomecar);

  // ---------- choosing a flaw ----------
  function escolher(i) {
    if (i === sel && T >= RAIOS_TEMPO.fimMancha) return;
    const de = { dir: prop[sel][2], baixo: prop[sel][3], fator: prop[sel][4] };
    if (tween) { const v = valores(); de.dir = v.dir; de.baixo = v.baixo; de.fator = v.fator; }
    sel = i;
    linhas.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    textoDoPalco();
    if (T < RAIOS_TEMPO.fimMancha || site.reduzido) { desenhar(); return; }
    tween = { t0: T, dur: 1.0, from: de };
    acordar(T + 1.6);
  }
  linhas.forEach((b, i) => b.addEventListener('click', () => escolher(i)));
  linhas[sel].classList.add('on'); linhas[sel].setAttribute('aria-pressed', 'true');

  new ResizeObserver(() => { medir(); }).observe(palco);
  new ResizeObserver(() => { medir2(); }).observe(emaranhado);
  site.aoTrocarLingua((l) => { lingua = l; rotular(); desenhar(); });

  rotular();
  medir(); medir2();
  if (site.reduzido) { T = 99; T2 = 99; desenhar(); desenhar2(); }
}
