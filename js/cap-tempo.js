// Chapter VIII, "Nine years later, still near-universal."
// A line of glass tubes along a time axis from 2017 to 2026, one for each study, each filled with red ink to the
// share of images with a known vulnerability. A date line sweeps across and every tube fills as it passes.
// Below, two jars of dots (the median image updated within a year and an older one, one dot per vulnerability)
// and a bar for the age of the CVEs. Numbers come from Fig. 7 and Sec. IV-H and IV-I of the paper.

const TXT = {
  en: {
    alt: 'Six glass tubes stand along a time line from 2017 to 2026, one for each study, each filled with red liquid to the share of images with a known vulnerability. Shu et al. 2017, above 80%. Zerouali et al. 2019, essentially every Debian-based container. Liu et al. 2020, above 64% of community images. Mills et al. 2023, 98.4%. Dr. Docker 2025, 93.7%. This work 2026, 96.3%. Below, images updated within a year carry a median of 414 vulnerabilities against 1,085 for older ones, and 68.4% of the 52,624 distinct CVEs are from 2020 or later.',
    head: 'Share of images with a known vulnerability',
    nine: 'Nine years',
    nearAll: 'nearly all',
    n_shu: 'Shu et al.', n_zer: 'Zerouali et al.', n_liu: 'Liu et al.', n_mil: 'Mills et al.', n_doc: 'Dr. Docker', n_nos: 'This work',
    s_shu: 'of images', s_zer: 'Debian-based containers', s_liu: 'of community images', s_mil: '374 of 380 images', s_doc: 'of images', s_nos: '52,895 images, six scanners',
    d_shu: 'above {p} of images', d_zer: 'essentially every Debian-based container', d_liu: 'above {p} of community images',
    d_mil: '{p} of images, 374 of 380', d_doc: '{p} of images', d_nos: '{p} of images, 52,895 images scanned with six scanners',
    caveat: 'Each study used its own metric and scanner. The tubes show continuity, not a precise trend.',
    lower: 'A dotted line means the paper gives a lower bound.',
    jarsHead: 'Vulnerabilities in the median image',
    jarNote: 'One dot is one vulnerability.',
    jar1: 'updated within a year', jar2: 'older',
    cveHead: 'How old the flaws are',
    cveBig: '{p}',
    cveT: 'of the {n} distinct CVEs are from 2020 or later',
    cveA: 'back to 1999', cveB: '2020 or later',
    replay: 'Fill them again',
    fonte: 'Paper, Sections IV-H and IV-I.',
  },
  pt: {
    alt: 'Seis tubos de vidro enfileirados numa linha do tempo de 2017 a 2026, um para cada estudo, cada um cheio de líquido vermelho até a fatia de imagens com vulnerabilidade conhecida. Shu et al. 2017, acima de 80%. Zerouali et al. 2019, quase todos os contêineres baseados em Debian. Liu et al. 2020, acima de 64% das imagens da comunidade. Mills et al. 2023, 98,4%. Dr. Docker 2025, 93,7%. Este trabalho 2026, 96,3%. Abaixo, as imagens atualizadas no último ano têm mediana de 414 vulnerabilidades, contra 1.085 nas mais antigas, e 68,4% das 52.624 CVEs distintas são de 2020 ou mais recentes.',
    head: 'Fatia de imagens com vulnerabilidade conhecida',
    nine: 'Nove anos',
    nearAll: 'quase todos',
    n_shu: 'Shu et al.', n_zer: 'Zerouali et al.', n_liu: 'Liu et al.', n_mil: 'Mills et al.', n_doc: 'Dr. Docker', n_nos: 'Este trabalho',
    s_shu: 'das imagens', s_zer: 'contêineres baseados em Debian', s_liu: 'das imagens da comunidade', s_mil: '374 de 380 imagens', s_doc: 'das imagens', s_nos: '52.895 imagens, seis scanners',
    d_shu: 'acima de {p} das imagens', d_zer: 'quase todos os contêineres baseados em Debian', d_liu: 'acima de {p} das imagens da comunidade',
    d_mil: '{p} das imagens, 374 de 380', d_doc: '{p} das imagens', d_nos: '{p} das imagens, 52.895 imagens escaneadas com seis scanners',
    caveat: 'Cada estudo usou a própria métrica e o próprio scanner. Os tubos mostram continuidade, não uma tendência exata.',
    lower: 'Linha pontilhada quer dizer que o artigo dá um limite inferior.',
    jarsHead: 'Vulnerabilidades na imagem mediana',
    jarNote: 'Cada ponto é uma vulnerabilidade.',
    jar1: 'atualizadas no último ano', jar2: 'mais antigas',
    cveHead: 'Qual a idade das falhas',
    cveBig: '{p}',
    cveT: 'das {n} CVEs distintas são de 2020 ou mais recentes',
    cveA: 'desde 1999', cveB: '2020 em diante',
    replay: 'Encher de novo',
    fonte: 'Artigo, Seções IV-H e IV-I.',
  },
  es: {
    alt: 'Seis tubos de vidrio alineados en una línea de tiempo de 2017 a 2026, uno por cada estudio, cada uno lleno de líquido rojo hasta el porcentaje de imágenes con una vulnerabilidad conocida. Shu et al. 2017, más del 80%. Zerouali et al. 2019, casi todos los contenedores basados en Debian. Liu et al. 2020, más del 64% de las imágenes de la comunidad. Mills et al. 2023, 98,4%. Dr. Docker 2025, 93,7%. Este trabajo 2026, 96,3%. Abajo, las imágenes actualizadas en el último año tienen una mediana de 414 vulnerabilidades, contra 1.085 en las más antiguas, y el 68,4% de las 52.624 CVEs distintas son de 2020 o posteriores.',
    head: 'Porcentaje de imágenes con una vulnerabilidad conocida',
    nine: 'Nueve años',
    nearAll: 'casi todos',
    n_shu: 'Shu et al.', n_zer: 'Zerouali et al.', n_liu: 'Liu et al.', n_mil: 'Mills et al.', n_doc: 'Dr. Docker', n_nos: 'Este trabajo',
    s_shu: 'de las imágenes', s_zer: 'contenedores basados en Debian', s_liu: 'de las imágenes de la comunidad', s_mil: '374 de 380 imágenes', s_doc: 'de las imágenes', s_nos: '52.895 imágenes, seis scanners',
    d_shu: 'más del {p} de las imágenes', d_zer: 'casi todos los contenedores basados en Debian', d_liu: 'más del {p} de las imágenes de la comunidad',
    d_mil: '{p} de las imágenes, 374 de 380', d_doc: '{p} de las imágenes', d_nos: '{p} de las imágenes, 52.895 imágenes escaneadas con seis scanners',
    caveat: 'Cada estudio usó su propia métrica y su propio scanner. Los tubos muestran continuidad, no una tendencia exacta.',
    lower: 'Una línea punteada quiere decir que el artículo da un límite inferior.',
    jarsHead: 'Vulnerabilidades en la imagen mediana',
    jarNote: 'Cada punto es una vulnerabilidad.',
    jar1: 'actualizadas en el último año', jar2: 'más antiguas',
    cveHead: 'Qué edad tienen las fallas',
    cveBig: '{p}',
    cveT: 'de las {n} CVEs distintas son de 2020 o posteriores',
    cveA: 'desde 1999', cveB: '2020 en adelante',
    replay: 'Llenar otra vez',
    fonte: 'Artículo, Secciones IV-H y IV-I.',
  },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sai = (t) => 1 - Math.pow(1 - t, 3);
const MENOS = '\u2212';

// the six studies, in time order. Values and years come from fatos.js (the paper's Fig. 7). Wist is left out.
const CHAVES = { 'Shu et al.': 'shu', 'Zerouali et al.': 'zer', 'Liu et al.': 'liu', 'Mills et al.': 'mil', 'Dr. Docker': 'doc', 'This work': 'nos' };
const LIMITE_INFERIOR = new Set(['shu', 'liu']);       // the paper says "above"

// geometry of the rack, in the units of its SVG
const VB_W = 1000, VB_H = 490;
const X = (ano) => 100 + (ano - 2017) * 92;
const Y_TOPO = 54, Y_BASE = 335, Y_PRATELEIRA = 350;
const Y = (p) => Y_BASE - (Y_BASE - Y_TOPO) * p / 100;
const T_FIO0 = 0.35, T_FIO1 = 3.75, T_ENCHE = 1.15, T_RACK = 5.6;
const COLUNAS = 30, PONTOS = [414, 1085], T_JARRAS = 3.4;

export function iniciar(figura, site) {
  site.css('cap-tempo');
  const secao = figura.closest('.capitulo');
  if (secao) secao.classList.add('capitulo-largo');

  const F = site.fatos;
  const estudos = F.timeline.filter(s => CHAVES[s.study]).map(s => ({ k: CHAVES[s.study], ano: s.year, pct: s.pct, nos: s.study === 'This work' }));
  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    sepia: estilo.getPropertyValue('--sepia').trim() || '#3e6b6b',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
  };

  // ---------- markup ----------
  const tubos = estudos.map((e, i) => {
    const cx = X(e.ano), L = cx - 26, R = cx + 26, l = cx - 21, r = cx + 21;
    const dentro = `M${l} 42 V314 A21 21 0 0 0 ${r} 314 V42 Z`;
    return `<g class="tmp-t${e.nos ? ' tmp-nos' : ''}" data-i="${i}">
      <clipPath id="tmp-c${i}"><path d="${dentro}"/></clipPath>
      <path class="tmp-tinta" clip-path="url(#tmp-c${i})" d=""/>
      <path class="tmp-hach" clip-path="url(#tmp-c${i})" fill="url(#tmp-hat)" d=""/>
      <path class="tmp-sup" clip-path="url(#tmp-c${i})" d=""/>
      <path class="tmp-vidro" d="M${L} 38 V314 A26 26 0 0 0 ${R} 314 V38"/>
      <path class="tmp-vidro2" d="M${l} 42 V314 A21 21 0 0 0 ${r} 314 V42"/>
      <path class="tmp-aro" d="M${L - 6} 38 H${R + 6}"/>
      <path class="tmp-brilho" d="M${l + 6} 78 V280"/>
      <g class="tmp-mais"><path class="tmp-pont" d="M${cx} ${Y(e.pct) - 4} V${Y_TOPO + 12}"/><path class="tmp-seta" d="M${cx - 6} ${Y_TOPO + 20} L${cx} ${Y_TOPO + 8} L${cx + 6} ${Y_TOPO + 20}"/></g>
    </g>`;
  }).join('');
  const anos = [];
  for (let a = 2017; a <= 2026; a++) anos.push(a);
  const marcas = anos.map(a => `<path class="tmp-tq${estudos.some(e => e.ano === a) ? ' tmp-tq-e' : ''}" d="M${X(a)} ${Y_PRATELEIRA} V${Y_PRATELEIRA + 8}"/>`).join('');

  figura.innerHTML = `
  <div class="tmp">
    <button type="button" class="tmp-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    <p class="tmp-tit" data-k="head"></p>
    <div class="tmp-moldura">
      <div class="tmp-rack">
        <svg class="tmp-svg" viewBox="0 0 ${VB_W} ${VB_H}" aria-hidden="true" focusable="false">
          <defs><pattern id="tmp-hat" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="4.4" stroke="${COR.vermelho}" stroke-width="1.35"/></pattern>
          <pattern id="tmp-chao" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${COR.tinta}" stroke-width="0.9"/></pattern></defs>
          <path class="tmp-grade" d="M70 ${Y(100)} H985"/><path class="tmp-grade" d="M70 ${Y(50)} H985"/>
          <rect class="tmp-chao" x="64" y="${Y_PRATELEIRA + 1}" width="926" height="6" fill="url(#tmp-chao)"/>
          <path class="tmp-prat" d="M64 ${Y_PRATELEIRA} H990"/>
          ${marcas}
          ${tubos}
          <path class="tmp-fio" d="M0 36 V${Y_PRATELEIRA}"/><path class="tmp-nib" d="M-7 ${Y_PRATELEIRA + 12} L0 ${Y_PRATELEIRA + 1} L7 ${Y_PRATELEIRA + 12} Z"/>
          <path class="tmp-ponte" d="M${X(2017)} 468 V477 H${X(2026)} V468"/>
        </svg>
        <span class="tmp-pc" style="top:${(Y(100) / VB_H * 100).toFixed(2)}%">100%</span><span class="tmp-pc" style="top:${(Y(50) / VB_H * 100).toFixed(2)}%">50%</span><span class="tmp-pc" style="top:${(Y(0) / VB_H * 100).toFixed(2)}%">0</span>
        <span class="tmp-nove" style="left:${((X(2017) + X(2026)) / 2 / VB_W * 100).toFixed(2)}%" data-k="nine"></span>
        ${anos.map(a => `<span class="tmp-ano${estudos.some(e => e.ano === a) ? ' tmp-ano-e' : ''}" style="left:${(X(a) / VB_W * 100).toFixed(2)}%">${a}</span>`).join('')}
        ${estudos.map((e, i) => `<button type="button" class="tmp-col tmp-col-${e.k}${e.nos ? ' tmp-col-nos' : ''}" data-i="${i}" style="left:${((X(e.ano) - 46) / VB_W * 100).toFixed(2)}%">
          <b class="tmp-val"></b><span class="tmp-nome" data-k="n_${e.k}"></span><small class="tmp-sub" data-k="s_${e.k}"></small></button>`).join('')}
      </div>
    </div>
    <p class="tmp-leitura" aria-live="polite"></p>
    <p class="tmp-legenda"><i class="tmp-leg-pont" aria-hidden="true"></i><span data-k="lower"></span></p>

    <div class="tmp-linha2">
      <div class="tmp-jarros">
        <h4 data-k="jarsHead"></h4>
        <div class="tmp-palco"><canvas class="tmp-tela" aria-hidden="true"></canvas>
          <div class="tmp-jl tmp-jl1"><b data-n="0"></b><span data-k="jar1"></span></div>
          <div class="tmp-jl tmp-jl2"><b data-n="1"></b><span data-k="jar2"></span></div>
        </div>
        <p class="tmp-nota" data-k="jarNote"></p>
      </div>
      <div class="tmp-cve">
        <h4 data-k="cveHead"></h4>
        <p class="tmp-cve-n"><b class="tmp-pct"></b><span data-k="cveT"></span></p>
        <div class="tmp-barra" aria-hidden="true"><i class="a"></i><i class="b"></i></div>
        <div class="tmp-regua" aria-hidden="true"><span class="tmp-r0">1999</span><span class="tmp-r1" style="left:${(100 - F.cvesSince2020Pct).toFixed(1)}%">2020</span></div>
        <div class="tmp-leg2" aria-hidden="true"><span class="tmp-la" style="width:${(100 - F.cvesSince2020Pct).toFixed(1)}%"></span><span class="tmp-lb" data-k="cveB"></span></div>
      </div>
    </div>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.tmp');
  const rack = figura.querySelector('.tmp-rack');
  const grupos = [...figura.querySelectorAll('.tmp-t')];
  const cols = [...figura.querySelectorAll('.tmp-col')];
  const vals = cols.map(c => c.querySelector('.tmp-val'));
  const fio = figura.querySelector('.tmp-fio'), nib = figura.querySelector('.tmp-nib');
  const leitura = figura.querySelector('.tmp-leitura');
  const tela = figura.querySelector('.tmp-tela'), ctx = tela.getContext('2d');
  const palco = figura.querySelector('.tmp-palco');
  const numJ = [...figura.querySelectorAll('[data-n]')];
  const pctCve = figura.querySelector('.tmp-pct');
  const refs = grupos.map(g => ({
    tinta: g.querySelector('.tmp-tinta'), hach: g.querySelector('.tmp-hach'), sup: g.querySelector('.tmp-sup'), mais: g.querySelector('.tmp-mais'),
  }));

  let lingua = site.lingua, hot = -1;
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false;
  let T2 = 0, raf2 = 0, ultimo2 = 0, vis2 = false, comecou2 = false;

  // ---------- text ----------
  const pctTxt = (p, casas = 1) => site.fmt(p, casas) + '%';
  const rotuloValor = (e) => (e.k === 'zer' ? TXT[lingua].nearAll : (LIMITE_INFERIOR.has(e.k) ? '>' : '') + pctTxt(e.pct, e.pct % 1 ? 1 : 0));
  function frase(i) {
    const e = estudos[i], t = TXT[lingua];
    const corpo = t['d_' + e.k].replace('{p}', pctTxt(e.pct, e.pct % 1 ? 1 : 0));
    return `${t['n_' + e.k]}, ${e.ano}. ${corpo.charAt(0).toUpperCase() + corpo.slice(1)}.`;
  }
  function rotular() {
    const t = TXT[lingua];
    const v = { n: site.fmt(F.scan.distinctCves), p: pctTxt(F.cvesSince2020Pct, 1) };
    for (const el of figura.querySelectorAll('[data-k]')) {
      el.innerHTML = (t[el.dataset.k] || '').replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    }
    pctCve.textContent = v.p;
    numJ.forEach((b, i) => { b.textContent = site.fmt(PONTOS[i]); });
    cols.forEach((c, i) => c.setAttribute('aria-label', frase(i)));
    figura.setAttribute('aria-label', t.alt);
    figura.setAttribute('role', 'group');
    figura.querySelector('.tmp-replay').setAttribute('aria-label', t.replay);
    mostrarLeitura();
    atualizarValores();
  }
  function mostrarLeitura() {
    leitura.textContent = hot >= 0 ? frase(hot) + ' ' + TXT[lingua].caveat : TXT[lingua].caveat;
    leitura.classList.toggle('tmp-viva', hot >= 0);
  }

  // ---------- the tubes ----------
  function nivelDoTubo(i, T) {
    const e = estudos[i];
    const inicio = T_FIO0 + (e.ano - 2017) / 9 * (T_FIO1 - T_FIO0);
    const u = clamp((T - inicio) / T_ENCHE);
    return { p: e.pct * sai(u), u, dt: T - inicio };
  }
  function atualizarTubos() {
    estudos.forEach((e, i) => {
      const { p, u, dt } = site.reduzido ? { p: e.pct, u: 1, dt: 99 } : nivelDoTubo(i, T);
      const r = refs[i], cx = X(e.ano);
      if (p < 0.4) { r.tinta.setAttribute('d', ''); r.hach.setAttribute('d', ''); r.sup.setAttribute('d', ''); r.mais.style.opacity = 0; return; }
      const y = Y(p);
      const amp = dt > 0.15 ? 2.8 * Math.exp(-(dt - 0.15) * 1.7) : 1.4;
      let topo = '';
      for (let x = cx - 24; x <= cx + 24.01; x += 3) topo += ` L${x} ${(y + amp * Math.sin((x - cx) * 0.27 + dt * 8)).toFixed(2)}`;
      const caixa = `M${cx - 24} 350${topo} L${cx + 24} 350 Z`;
      r.tinta.setAttribute('d', caixa); r.hach.setAttribute('d', caixa);
      r.sup.setAttribute('d', 'M' + topo.slice(2));
      r.mais.style.opacity = estudos[i].k === 'zer' ? 0 : (LIMITE_INFERIOR.has(e.k) ? clamp((u - 0.85) / 0.15) : 0);
    });
    // the date line
    const f = site.reduzido ? 1 : clamp((T - T_FIO0) / (T_FIO1 - T_FIO0));
    const x = X(2017 + 9 * f);
    fio.setAttribute('transform', `translate(${x} 0)`); nib.setAttribute('transform', `translate(${x} 0)`);
    const aparece = site.reduzido ? 0 : clamp(T / 0.25) * (1 - clamp((T - T_FIO1 - 0.2) / 0.5));
    fio.style.opacity = 0.55 * aparece; nib.style.opacity = aparece;
    raiz.classList.toggle('tmp-on-rack', site.reduzido || T >= T_FIO1 + 0.3);
    atualizarValores();
  }
  function atualizarValores() {
    estudos.forEach((e, i) => {
      const n = site.reduzido ? { u: 1 } : nivelDoTubo(i, T);
      const mostra = n.u > 0.02;
      vals[i].style.opacity = mostra ? 1 : 0;
      if (e.k === 'zer') { vals[i].textContent = n.u >= 0.9 ? TXT[lingua].nearAll : ''; return; }
      const casas = e.pct % 1 ? 1 : 0;
      vals[i].textContent = (LIMITE_INFERIOR.has(e.k) ? '>' : '') + pctTxt(e.pct * sai(n.u), n.u >= 1 ? casas : (casas ? 1 : 0));
    });
  }

  // ---------- the jars ----------
  let W = 0, H = 0, dpr = 1, s = 6, geo = null;
  function medir() {
    const r = palco.getBoundingClientRect();
    if (r.width < 80) return;
    W = Math.round(r.width); dpr = Math.min(2, window.devicePixelRatio || 1);
    s = Math.min(6.2, W * 0.36 / COLUNAS);
    const linhas = PONTOS.map(n => Math.ceil(n / COLUNAS));
    H = Math.round(linhas[1] * s + 46);
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr); tela.style.height = H + 'px';
    palco.style.height = (H + 64) + 'px';
    const larg = COLUNAS * s + 18;
    geo = PONTOS.map((n, j) => {
      const cx = W * (j ? 0.74 : 0.27);
      return { n, cx, x0: cx - COLUNAS * s / 2, base: H - 8, topo: H - 8 - linhas[j] * s - 18, larg, linhas: linhas[j] };
    });
    numJ.forEach((b, j) => { b.parentElement.style.left = (geo[j].cx) + 'px'; b.parentElement.style.top = (H + 2) + 'px'; });
    desenharJarros();
  }
  // where dot i lands in jar j, and when it starts to fall
  function ponto(j, i) {
    const g = geo[j], c = i % COLUNAS, r = Math.floor(i / COLUNAS);
    const jx = (((i * 2654435761) >>> 0) % 100) / 100 - 0.5, jy = (((i * 40503 + 7) >>> 0) % 100) / 100 - 0.5;
    return { x: g.x0 + (c + 0.5 + (r % 2 ? 0.5 : 0) - 0.25) * s + jx * 0.7, y: g.base - (r + 0.5) * s + jy * 0.6 };
  }
  function desenharJarros() {
    if (!geo) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const taxa = 460;                                             // dots per second, the same for both jars
    const t = site.reduzido ? 99 : T2;
    geo.forEach((g, j) => {
      // jar walls
      const xl = g.x0 - 9, xr = g.x0 + COLUNAS * s + 9, ya = g.topo, yb = g.base + 6;
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const jarro = (dx, cor, lw, al) => {
        ctx.strokeStyle = cor; ctx.lineWidth = lw; ctx.globalAlpha = al;
        ctx.beginPath(); ctx.moveTo(xl - dx - 5, ya - dx); ctx.lineTo(xl - dx, ya - dx); ctx.lineTo(xl - dx, yb + dx - 9);
        ctx.quadraticCurveTo(xl - dx, yb + dx, xl - dx + 9, yb + dx); ctx.lineTo(xr + dx - 9, yb + dx);
        ctx.quadraticCurveTo(xr + dx, yb + dx, xr + dx, yb + dx - 9); ctx.lineTo(xr + dx, ya - dx); ctx.lineTo(xr + dx + 5, ya - dx); ctx.stroke();
      };
      jarro(0, COR.tinta, 1.5, 1);
      jarro(3, COR.clara, 1, 0.6);
      ctx.restore();
      // dots
      ctx.fillStyle = COR.vermelho;
      for (let i = 0; i < g.n; i++) {
        const p = ponto(j, i);
        const ts = 0.15 + (Math.floor(i / COLUNAS) * COLUNAS + ((((i % COLUNAS) * 2654435761 + Math.floor(i / COLUNAS) * 40503) >>> 0) % COLUNAS)) / taxa;
        const u = (t - ts) / 0.5;
        if (u <= 0) continue;
        let y = p.y, a = 1;
        if (u < 1) { const alto = Math.max(34, g.linhas * s * 0.45 + 30); y = p.y - alto * (1 - u * u); a = Math.min(1, u * 3); }
        ctx.globalAlpha = a * 0.92;
        ctx.beginPath(); ctx.arc(p.x, y, s * 0.31, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
    const fim = 0.15 + PONTOS[1] / taxa + 0.5;
    raiz.classList.toggle('tmp-on-j', t >= 0.3);
    raiz.classList.toggle('tmp-on-cve', t >= 0.5);
    raiz.classList.toggle('tmp-on-jn', t >= fim - 0.2);
    // numbers on the jars count with the dots
    numJ.forEach((b, j) => {
      const feito = clamp((t - 0.15) * taxa, 0, PONTOS[j]);
      b.textContent = site.fmt(Math.floor(feito));
    });
    pctCve.textContent = site.fmt(F.cvesSince2020Pct * sai(clamp((t - 0.55) / 1.4)), 1) + '%';
  }

  // ---------- pointer and keyboard ----------
  function apontar(i) {
    if (hot === i) return;
    hot = i;
    cols.forEach((c, k) => c.classList.toggle('tmp-quente', k === i));
    rack.classList.toggle('tmp-foco', i >= 0);
    grupos.forEach((g, k) => g.classList.toggle('tmp-g-quente', k === i));
    mostrarLeitura();
  }
  cols.forEach((c, i) => {
    c.addEventListener('pointerenter', () => apontar(i));
    c.addEventListener('pointerleave', () => apontar(-1));
    c.addEventListener('focus', () => apontar(i));
    c.addEventListener('blur', () => apontar(-1));
  });

  // ---------- clocks ----------
  function quadro(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    T += Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    atualizarTubos();
    if (T < T_RACK) raf = requestAnimationFrame(quadro);
  }
  function acordar() {
    if (raf || !visivel || document.hidden || T >= T_RACK || site.reduzido) return;
    ultimo = performance.now(); raf = requestAnimationFrame(quadro);
  }
  function quadro2(agora) {
    raf2 = 0;
    if (!vis2 || document.hidden) return;
    T2 += Math.min(0.05, (agora - ultimo2) / 1000); ultimo2 = agora;
    desenharJarros();
    if (T2 < T_JARRAS) raf2 = requestAnimationFrame(quadro2);
  }
  function acordar2() {
    if (raf2 || !vis2 || document.hidden || T2 >= T_JARRAS || site.reduzido) return;
    ultimo2 = performance.now(); raf2 = requestAnimationFrame(quadro2);
  }
  document.addEventListener('visibilitychange', () => { acordar(); acordar2(); });
  new IntersectionObserver((es) => { visivel = es[0].isIntersecting; if (visivel && !comecou) { comecou = true; T = 0; } acordar(); }, { threshold: 0.35 }).observe(rack);
  new IntersectionObserver((es) => { vis2 = es[0].isIntersecting; if (vis2 && !comecou2) { comecou2 = true; T2 = 0; } acordar2(); }, { threshold: 0.4 }).observe(palco);

  function recomecar() {
    if (site.reduzido) return;
    T = 0; T2 = 0;
    raiz.classList.add('tmp-reinicia');
    requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.remove('tmp-reinicia')));
    raiz.classList.remove('tmp-on-rack', 'tmp-on-j', 'tmp-on-cve', 'tmp-on-jn');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (raf2) { cancelAnimationFrame(raf2); raf2 = 0; }
    atualizarTubos(); desenharJarros(); acordar(); acordar2();
  }
  figura.querySelector('.tmp-replay').addEventListener('click', recomecar);

  new ResizeObserver(medir).observe(palco);
  site.aoTrocarLingua((l) => { lingua = l; rotular(); medir(); });

  rotular();
  medir();
  atualizarTubos();
  if (site.reduzido) { T = T_RACK; T2 = T_JARRAS; atualizarTubos(); desenharJarros(); }
}
