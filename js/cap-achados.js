// Chapter IV, "Near-universal": a census plate. One stippled dot for each of the 52,895 scanned repositories,
// laid out like the seeds of a sunflower inside an engraved seal. A radar arm sweeps round and inks in red
// every repository that carries the flaw. Four layers (any known vulnerability, critical, high, CIS Docker
// Benchmark) change what is inked. A loupe shows single repositories. Beside the plate: what the findings are
// made of (severity split, most failed Dockle checks) and how long the tail of findings per image is.
// Schematic: where a dot sits is drawn; every count comes from the paper (fatos.js, Table IV and VI).

const TAU = Math.PI * 2;
const HIGH_IMAGES = 50534;     // src: paper Table IV, images with at least one high-severity vulnerability (not in fatos.js yet)

function aleatorio(semente) {  // mulberry32: same plate on every visit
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

const D = {
  en: {
    camadas: ['carry at least one known package vulnerability', 'carry a critical vulnerability', 'carry a high-severity vulnerability', 'fail at least one CIS Docker Benchmark check'],
    imgs: 'images',
    inscTopo: (n) => `${n} repositories scanned`,
    inscBase: 'each dot is one repository',
    esquema: 'Schematic',
    nota: 'Positions are drawn, the counts are measured.',
    afetado: 'affected', limpo: 'clean',
    dica: 'Point at the plate to look closer.',
    sevTitulo: (n) => `${n} package-vulnerability findings, by severity`,
    sev: { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low', info: 'Info.', unrated: 'Unrated' },
    severos: (n) => `${n} million critical or high`,
    chkTitulo: 'Dockle checks most often failed, share of images',
    checks: ['Content trust off', 'No HEALTHCHECK', 'No dedicated user', 'setuid/setgid files', 'Credential in env/file', 'Empty user password', 'sudo present'],
    caudaTitulo: 'Merged findings in one image, on a log scale',
    cauda: { median: 'median', mean: 'mean', p99: '99th percentile', max: 'maximum' },
    legenda: 'Repositories with each flaw, what the findings are made of, and the checks most often failed (paper, Sections IV-A and IV-D, Tables IV and VI).',
    alt: (pct, txt) => `Plate of 52,895 dots, one for each scanned repository. Selected view, ${pct} ${txt}.`,
  },
  pt: {
    camadas: ['têm ao menos uma vulnerabilidade de pacote conhecida', 'têm uma vulnerabilidade crítica', 'têm uma vulnerabilidade de severidade alta', 'falham em ao menos uma verificação do CIS Docker Benchmark'],
    imgs: 'imagens',
    inscTopo: (n) => `${n} repositórios escaneados`,
    inscBase: 'cada ponto é um repositório',
    esquema: 'Esquema',
    nota: 'As posições são desenhadas, as contagens são medidas.',
    afetado: 'afetado', limpo: 'limpo',
    dica: 'Aponte para a placa para olhar de perto.',
    sevTitulo: (n) => `${n} achados de vulnerabilidade de pacote, por severidade`,
    sev: { critical: 'Crítica', high: 'Alta', medium: 'Média', low: 'Baixa', info: 'Info.', unrated: 'Sem nota' },
    severos: (n) => `${n} milhões críticos ou altos`,
    chkTitulo: 'Verificações do Dockle mais reprovadas, fatia das imagens',
    checks: ['Confiança de conteúdo desligada', 'Sem HEALTHCHECK', 'Sem usuário dedicado', 'Arquivos setuid/setgid', 'Credencial em variável ou arquivo', 'Senha de usuário vazia', 'sudo presente'],
    caudaTitulo: 'Achados somados em uma imagem, em escala logarítmica',
    cauda: { median: 'mediana', mean: 'média', p99: 'percentil 99', max: 'máximo' },
    legenda: 'Repositórios com cada falha, do que são feitos os achados e as verificações mais reprovadas (artigo, Seções IV-A e IV-D, Tabelas IV e VI).',
    alt: (pct, txt) => `Placa de 52.895 pontos, um para cada repositório escaneado. Visão escolhida, ${pct} ${txt}.`,
  },
  es: {
    camadas: ['tienen al menos una vulnerabilidad de paquete conocida', 'tienen una vulnerabilidad crítica', 'tienen una vulnerabilidad de severidad alta', 'fallan al menos un control del CIS Docker Benchmark'],
    imgs: 'imágenes',
    inscTopo: (n) => `${n} repositorios escaneados`,
    inscBase: 'cada punto es un repositorio',
    esquema: 'Esquema',
    nota: 'Las posiciones son dibujadas, los conteos son medidos.',
    afetado: 'afectado', limpo: 'limpio',
    dica: 'Apunte a la placa para mirar de cerca.',
    sevTitulo: (n) => `${n} hallazgos de vulnerabilidad de paquete, por severidad`,
    sev: { critical: 'Crítica', high: 'Alta', medium: 'Media', low: 'Baja', info: 'Info.', unrated: 'Sin nota' },
    severos: (n) => `${n} millones críticos o altos`,
    chkTitulo: 'Controles de Dockle más fallados, porcentaje de imágenes',
    checks: ['Confianza de contenido desactivada', 'Sin HEALTHCHECK', 'Sin usuario dedicado', 'Archivos setuid/setgid', 'Credencial en variable o archivo', 'Contraseña de usuario vacía', 'sudo presente'],
    caudaTitulo: 'Hallazgos sumados en una imagen, en escala logarítmica',
    cauda: { median: 'mediana', mean: 'media', p99: 'percentil 99', max: 'máximo' },
    legenda: 'Repositorios con cada falla, de qué están hechos los hallazgos y los controles más fallados (artículo, Secciones IV-A y IV-D, Tablas IV y VI).',
    alt: (pct, txt) => `Placa de 52.895 puntos, uno por cada repositorio escaneado. Vista elegida, ${pct} ${txt}.`,
  },
};

const FRACAO_DISCO = 0.41;     // disc radius as a fraction of the plate width (viewBox 1000, radius 410)
const ESCALA_LOG = [2.6, 5.35]; // log10 range of the findings ruler

// Nothing is built until the stylesheet is in: without it the engraved SVG would fall back to the browser's
// black default fill. The SVG also carries its own fill and stroke attributes, so even a failed load stays harmless.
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
  site.css('cap-achados');
  await folhaPronta('cap-achados');
  montar(figura, site);
}

function montar(figura, site) {
  const secao = figura.closest('section');
  if (secao) secao.classList.add('capitulo-largo');

  const F = site.fatos, P = F.prevalence;
  const N = F.scan.repos;
  const CAMADAS = [
    { pct: P.anyVulnPct, n: P.anyVulnImages },
    { pct: P.criticalPct, n: P.criticalImages },
    { pct: P.highPct, n: HIGH_IMAGES },
    { pct: P.misconfigPct, n: P.misconfigImages },
  ];
  const t = (k) => D[site.lingua][k];
  const f = site.fmt;

  // ---------- markup ----------
  const ticks = [];
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * TAU, r0 = 438, r1 = i % 10 === 0 ? 457 : i % 5 === 0 ? 450 : 445;
    ticks.push(`M${(500 + r0 * Math.sin(a)).toFixed(1)} ${(500 - r0 * Math.cos(a)).toFixed(1)}L${(500 + r1 * Math.sin(a)).toFixed(1)} ${(500 - r1 * Math.cos(a)).toFixed(1)}`);
  }
  const cunhas = Array.from({ length: 9 }, (_, k) => {
    const a = ((k + 1) * 4.5) * Math.PI / 180;
    return `<path d="M500 500 L500 90 A410 410 0 0 0 ${(500 - 410 * Math.sin(a)).toFixed(1)} ${(500 - 410 * Math.cos(a)).toFixed(1)} Z" fill="rgba(18,84,90,0.035)"/>`;
  }).join('');
  const sevOrdem = P.severity;
  let acc = 0;
  const segmentos = sevOrdem.map((s) => {
    const centro = acc + s.pct / 2; acc += s.pct;
    return `<button type="button" class="ach-seg" data-k="${s.k}" style="--w:${s.pct}%;--c:${centro}%" aria-label=""><i></i></button>`;
  }).join('');
  // labels under the band; the smallest slice (unrated) is labelled above the band, on the right
  const rotulosSev = (() => {
    let a2 = 0;
    return sevOrdem.map((s) => {
      const c = a2 + s.pct / 2; a2 += s.pct;
      return s.k === 'unrated' ? '' : `<span class="ach-rs" data-k="${s.k}" style="left:${c}%"><b data-n="n"></b><span data-r="r"></span></span>`;
    }).join('');
  })();
  const centroNaoClassificada = 100 - sevOrdem[sevOrdem.length - 1].pct / 2;
  const linhasChecks = F.misconfig.map((m, i) => `<li><span class="ach-cn"><span data-ck="${i}"></span> <code>${m.id}</code></span>
      <span class="ach-cb"><i style="--w:${m.pct}%"></i></span><span class="ach-cp">${f(m.pct, 1)}%</span></li>`).join('');
  const marcas = [];
  for (let e = 2; e <= 5; e++) for (let m = 1; m <= 9; m++) {
    const lg = Math.log10(m * Math.pow(10, e)), x = (lg - ESCALA_LOG[0]) / (ESCALA_LOG[1] - ESCALA_LOG[0]);
    if (x < 0 || x > 1) continue;
    marcas.push(`<i class="${m === 1 ? 'mj' : m === 5 ? 'md' : ''}" style="left:${(x * 100).toFixed(2)}%"></i>`);
  }
  const bandeiras = [['median', P.medianFindings, ''], ['mean', P.meanFindings, ''], ['p99', P.p99Findings, ''], ['max', P.maxFindings, ' ach-max']].map(([k, v, extra], i) => {
    const x = (Math.log10(v) - ESCALA_LOG[0]) / (ESCALA_LOG[1] - ESCALA_LOG[0]);
    return `<span class="ach-band${extra}" style="left:${(x * 100).toFixed(2)}%;--d:${(0.15 * i).toFixed(2)}s"><span class="ach-bt"><small data-cd="${k}"></small><b data-cv="${k}">${f(v)}</b></span><i></i></span>`;
  }).join('');
  const abas = CAMADAS.map((c, i) => `<button type="button" class="ach-aba" data-i="${i}" aria-pressed="${i === 0}">
      <span class="ach-pct"><b class="ach-num" data-ate="${c.pct}">0</b><i>%</i></span>
      <span class="ach-corpo"><span class="ach-rot" data-cl="${i}"></span>
        <span class="ach-trilho"><span class="ach-barra"><i style="--w:${c.pct}%"></i></span><small class="ach-qtd"></small></span></span>
    </button>`).join('');

  figura.innerHTML = `
  <div class="ach">
    <div class="ach-placa">
      <div class="ach-disco">
        <canvas class="ach-tela" role="img"></canvas>
        <svg class="ach-aro" viewBox="0 0 1000 1000" aria-hidden="true">
          <defs>
            <path id="ach-arco-topo" d="M 32 500 A 468 468 0 0 1 968 500"/>
            <path id="ach-arco-base" d="M 11 500 A 489 489 0 0 0 989 500"/>
          </defs>
          <circle class="ach-fio" cx="500" cy="500" r="424" fill="none" stroke="#12545a" stroke-width="2.4"/>
          <circle class="ach-fio ach-fio2" cx="500" cy="500" r="430" fill="none" stroke="rgba(18,84,90,0.34)" stroke-width="1"/>
          <path class="ach-marcas" d="${ticks.join('')}" fill="none" stroke="#3e6b6b" stroke-width="1.3"/>
          <text class="ach-inscricao" fill="#3e6b6b"><textPath href="#ach-arco-topo" startOffset="50%" text-anchor="middle" data-i="topo"></textPath></text>
          <text class="ach-inscricao ach-inscricao-base" fill="#3e6b6b"><textPath href="#ach-arco-base" startOffset="50%" text-anchor="middle" data-i="base"></textPath></text>
          <g class="ach-braco" opacity="0"><g class="ach-cunha">${cunhas}</g><line x1="500" y1="500" x2="500" y2="84" stroke="#f6f5ee" stroke-width="6"/><line x1="500" y1="500" x2="500" y2="84" stroke="#12545a" stroke-width="2"/><circle cx="500" cy="84" r="5" fill="#12545a"/></g>
        </svg>
        <div class="ach-lupa" aria-hidden="true">
          <canvas></canvas>
          <svg viewBox="0 0 200 200" width="200" height="200" overflow="visible">
            <circle class="lp-aro" cx="75" cy="75" r="75" fill="none" stroke="#12545a" stroke-width="3"/><circle class="lp-aro2" cx="75" cy="75" r="71" fill="none" stroke="rgba(18,84,90,0.34)"/>
            <path class="lp-cabo" d="M130 130 L182 182" fill="none" stroke="#12545a" stroke-width="11" stroke-linecap="round"/><path class="lp-cabo2" d="M130 130 L182 182" fill="none" stroke="#f6f5ee" stroke-width="6" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
      <p class="ach-nota"><span class="ach-selo" data-t="esquema"></span> <span data-t="nota"></span>
        <span class="ach-chaves"><i class="ach-chip ach-chip-v"></i><span data-t="afetado"></span><i class="ach-chip"></i><span data-t="limpo"></span></span>
        <span class="ach-dica" data-t="dica"></span></p>
    </div>
    <div class="ach-leitura">
      <div class="ach-abas" role="group">${abas}</div>
      <div class="ach-painel" data-sel="any">
        <div class="ach-sev">
          <p class="ach-titulo" data-sevt></p>
          <div class="ach-cima">
            <div class="ach-severos" style="--w:${(sevOrdem[0].pct + sevOrdem[1].pct).toFixed(1)}%"><span data-sv></span></div>
            <span class="ach-rs ach-rs-cima" data-k="unrated"><b data-n="n"></b> <span data-r="r"></span></span>
            <i class="ach-fio-cima" style="left:${centroNaoClassificada.toFixed(2)}%"></i>
          </div>
          <div class="ach-faixa">${segmentos}</div>
          <div class="ach-rotulos">${rotulosSev}</div>
        </div>
        <div class="ach-chk">
          <p class="ach-titulo" data-chkt></p>
          <ul>${linhasChecks}</ul>
        </div>
      </div>
      <div class="ach-cauda">
        <p class="ach-titulo" data-cat></p>
        <div class="ach-regua">${marcas.join('')}${bandeiras}</div>
      </div>
    </div>
  </div>
  <figcaption data-t="legenda"></figcaption>`;

  const $ = (s, r = figura) => r.querySelector(s);
  const $$ = (s, r = figura) => [...r.querySelectorAll(s)];
  const raiz = $('.ach'), disco = $('.ach-disco'), tela = $('.ach-tela'), ctx = tela.getContext('2d');
  const painel = $('.ach-painel'), braco = $('.ach-braco'), cunha = $('.ach-cunha');
  const lupa = $('.ach-lupa'), lupaCv = $('canvas', lupa), lctx = lupaCv.getContext('2d');

  // ---------- the dots ----------
  const ux = new Float32Array(N), uy = new Float32Array(N), fr = new Float32Array(N);
  const ouro = Math.PI * (3 - Math.sqrt(5));
  const tremor = aleatorio(52895), TR = 0.0016;     // a little jitter so the spiral lattice does not beat against the pixel grid
  for (let i = 0; i < N; i++) {
    const r = Math.sqrt((i + 0.5) / N), a = i * ouro;
    ux[i] = r * Math.cos(a) + (tremor() - 0.5) * 2 * TR; uy[i] = r * Math.sin(a) + (tremor() - 0.5) * 2 * TR;
    fr[i] = ((Math.atan2(uy[i], ux[i]) + Math.PI / 2 + TAU) % TAU) / TAU;   // 0 at twelve o'clock, clockwise
  }
  const R = aleatorio(20260802);
  function embaralhar() {
    const p = new Uint32Array(N); for (let i = 0; i < N; i++) p[i] = i;
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const x = p[i]; p[i] = p[j]; p[j] = x; }
    return p;
  }
  const rankVuln = new Uint32Array(N), rankCis = new Uint32Array(N);
  { const a = embaralhar(), b = embaralhar(); for (let k = 0; k < N; k++) { rankVuln[a[k]] = k; rankCis[b[k]] = k; } }
  // member[layer][i] = 1 when dot i carries the flaw. The three vulnerability layers are nested (critical and high imply any).
  const membro = CAMADAS.map((c, k) => { const m = new Uint8Array(N), rk = k === 3 ? rankCis : rankVuln; for (let i = 0; i < N; i++) m[i] = rk[i] < c.n ? 1 : 0; return m; });
  const TAMANHO_GRADE = 128, grade = new Array(TAMANHO_GRADE * TAMANHO_GRADE);
  for (let i = 0; i < grade.length; i++) grade[i] = [];
  for (let i = 0; i < N; i++) {
    const gx = Math.max(0, Math.min(TAMANHO_GRADE - 1, Math.floor((ux[i] + 1) / 2 * TAMANHO_GRADE))), gy = Math.max(0, Math.min(TAMANHO_GRADE - 1, Math.floor((uy[i] + 1) / 2 * TAMANHO_GRADE)));
    grade[gy * TAMANHO_GRADE + gx].push(i);
  }

  // ---------- canvas layers ----------
  let W = 0, H = 0, dpr = 1, cssW = 0, Rpx = 0, cx = 0, cy = 0, passo = 1;
  const base = document.createElement('canvas'), bctx = base.getContext('2d');
  let camadasCv = [null, null, null, null];

  // Each layer is painted pixel by pixel into an ImageData (a soft round dot per repository, ink strength in
  // three bands so the red has grain), so building one costs a few milliseconds whatever the renderer.
  let cobertura = null;
  function pintar(cv, sel, rgb, faixas, rr) {
    cv.width = W; cv.height = H;
    if (!cobertura || cobertura.length !== W * H) cobertura = new Float32Array(W * H); else cobertura.fill(0);
    const meio = rr + 0.75;
    for (let i = 0; i < N; i++) {
      if (sel && !sel[i]) continue;
      const a0 = faixas[i % faixas.length], x = cx + ux[i] * Rpx, y = cy + uy[i] * Rpx;
      const x0 = Math.max(0, Math.floor(x - meio)), x1 = Math.min(W - 1, Math.ceil(x + meio));
      const y0 = Math.max(0, Math.floor(y - meio)), y1 = Math.min(H - 1, Math.ceil(y + meio));
      for (let py = y0; py <= y1; py++) {
        const dy = py + 0.5 - y;
        for (let px = x0; px <= x1; px++) {
          const dx = px + 0.5 - x, cob = rr + 0.5 - Math.sqrt(dx * dx + dy * dy);
          if (cob <= 0) continue;
          const a = (cob >= 1 ? 1 : cob) * a0, k = py * W + px;
          cobertura[k] = 1 - (1 - cobertura[k]) * (1 - a);
        }
      }
    }
    const img = new ImageData(W, H), d = img.data;
    for (let k = 0, p = 0; k < cobertura.length; k++, p += 4) {
      const a = cobertura[k]; if (a <= 0) continue;
      d[p] = rgb[0]; d[p + 1] = rgb[1]; d[p + 2] = rgb[2]; d[p + 3] = Math.round(a * 255);
    }
    cv.getContext('2d').putImageData(img, 0, 0);
    return cv;
  }
  function construirBase() { pintar(base, null, [18, 84, 90], [0.5], passo * 0.3); }
  function camada(k) {
    if (camadasCv[k]) return camadasCv[k];
    camadasCv[k] = pintar(document.createElement('canvas'), membro[k], [176, 38, 43], [0.78, 0.9, 1], passo * 0.32);
    return camadasCv[k];
  }

  let atual = -1, trans = null, fimIntro = false, comecou = false;
  function cunhaPath(c, a, b) { c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, Rpx * 1.06, a, b); c.closePath(); }
  function compor() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(base, 0, 0);
    if (trans) {
      const a0 = -Math.PI / 2, a1 = a0 + trans.p * TAU;
      if (trans.de >= 0) { ctx.save(); cunhaPath(ctx, a1, a0 + TAU); ctx.clip(); ctx.drawImage(camada(trans.de), 0, 0); ctx.restore(); }
      ctx.save(); cunhaPath(ctx, a0, a1); ctx.clip(); ctx.drawImage(camada(trans.para), 0, 0); ctx.restore();
    } else if (atual >= 0) ctx.drawImage(camada(atual), 0, 0);
  }
  function ajustar() {
    cssW = disco.clientWidth; if (!cssW) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = H = Math.round(cssW * dpr);
    tela.width = W; tela.height = H;
    cx = cy = W / 2; Rpx = FRACAO_DISCO * W;
    passo = Rpx * Math.sqrt(Math.PI / N);
    camadasCv = [null, null, null, null];
    construirBase(); compor();
    lupaCv.width = lupaCv.height = Math.round(150 * dpr);
    lupaPos.x = Math.min(Math.max(lupaPos.x, 0), cssW); lupaPos.y = Math.min(Math.max(lupaPos.y, 0), cssW);
    desenharLupa();
  }

  // ---------- loupe ----------
  const LR = 75, MAG = 7;              // lens radius in css px, magnification
  const lupaPos = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
  let apontou = false;
  function afetado(i) {
    if (trans) {
      const a = trans.de >= 0 ? membro[trans.de][i] : 0, b = membro[trans.para][i];
      return fr[i] <= trans.p ? b : a;
    }
    return atual >= 0 ? membro[atual][i] : 0;
  }
  function desenharLupa() {
    if (!cssW) return;
    const s = dpr, c = lctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, lupaCv.width, lupaCv.height);
    c.save(); c.scale(s, s);
    c.beginPath(); c.arc(LR, LR, LR - 2, 0, TAU); c.clip();
    c.fillStyle = 'rgba(251,250,244,0.97)'; c.fillRect(0, 0, 2 * LR, 2 * LR);
    const Rc = FRACAO_DISCO * cssW, lx = lupaPos.x, ly = lupaPos.y;
    const px = (lx - cssW / 2) / Rc, py = (ly - cssW / 2) / Rc;      // loupe centre in unit-disc coordinates
    const raio = (LR / MAG) / Rc * 1.18;
    const g0 = Math.max(0, Math.floor((px - raio + 1) / 2 * TAMANHO_GRADE)), g1 = Math.min(TAMANHO_GRADE - 1, Math.floor((px + raio + 1) / 2 * TAMANHO_GRADE));
    const h0 = Math.max(0, Math.floor((py - raio + 1) / 2 * TAMANHO_GRADE)), h1 = Math.min(TAMANHO_GRADE - 1, Math.floor((py + raio + 1) / 2 * TAMANHO_GRADE));
    const pitch = Rc * Math.sqrt(Math.PI / N) * MAG;
    const gw = pitch * 0.82, gh = pitch * 0.52;
    for (let gy = h0; gy <= h1; gy++) for (let gx = g0; gx <= g1; gx++) {
      for (const i of grade[gy * TAMANHO_GRADE + gx]) {
        const x = LR + (ux[i] - px) * Rc * MAG, y = LR + (uy[i] - py) * Rc * MAG;
        if ((x - LR) * (x - LR) + (y - LR) * (y - LR) > (LR + gw) * (LR + gw)) continue;
        c.save(); c.translate(x, y); c.rotate(Math.atan2(uy[i], ux[i]) + Math.PI / 2);
        c.beginPath(); c.rect(-gw / 2, -gh / 2, gw, gh);
        if (afetado(i)) {
          c.fillStyle = '#b0262b'; c.fill();
          c.strokeStyle = 'rgba(246,245,238,0.55)'; c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(-gw * 0.17, -gh / 2); c.lineTo(-gw * 0.17, gh / 2); c.moveTo(gw * 0.17, -gh / 2); c.lineTo(gw * 0.17, gh / 2); c.stroke();
          c.strokeStyle = '#f6f5ee'; c.lineWidth = 1.1;
          c.beginPath(); c.moveTo(-gw * 0.05, -gh * 0.5); c.lineTo(gw * 0.07, -gh * 0.12); c.lineTo(-gw * 0.06, gh * 0.12); c.lineTo(gw * 0.05, gh * 0.5); c.stroke();
        } else {
          c.fillStyle = 'rgba(18,84,90,0.07)'; c.fill();
          c.strokeStyle = 'rgba(18,84,90,0.75)'; c.lineWidth = 0.9; c.stroke();
          c.strokeStyle = 'rgba(18,84,90,0.35)'; c.lineWidth = 0.7;
          c.beginPath(); c.moveTo(-gw * 0.17, -gh / 2); c.lineTo(-gw * 0.17, gh / 2); c.moveTo(gw * 0.17, -gh / 2); c.lineTo(gw * 0.17, gh / 2); c.stroke();
        }
        c.restore();
      }
    }
    c.restore();
    lupa.style.transform = `translate(${(lx - LR).toFixed(1)}px, ${(ly - LR).toFixed(1)}px)`;
  }
  function apontar(e) {
    const r = disco.getBoundingClientRect();
    lupaPos.alvoX = e.clientX - r.left; lupaPos.alvoY = e.clientY - r.top;
    apontou = true;
    if (site.reduzido) { lupaPos.x = lupaPos.alvoX; lupaPos.y = lupaPos.alvoY; desenharLupa(); }
    else { tarefas.add(tarefaLupa); acordar(); }
  }
  disco.addEventListener('pointermove', apontar);
  disco.addEventListener('pointerdown', apontar);

  // ---------- scheduler (stops when off screen) ----------
  let visivel = false, raf = 0, ultimo = 0;
  const tarefas = new Set();
  function quadro(agora) {
    raf = 0;
    const dt = Math.min(0.05, (agora - (ultimo || agora)) / 1000); ultimo = agora;
    for (const fn of [...tarefas]) if (fn(agora, dt) === false) tarefas.delete(fn);
    if (visivel && tarefas.size) raf = requestAnimationFrame(quadro);
    else ultimo = 0;
  }
  function acordar() { if (visivel && !raf) raf = requestAnimationFrame(quadro); }
  function animar(ms, cb, ease = suave) {
    return new Promise((ok) => {
      let t0 = 0;
      tarefas.add((agora) => {
        if (!t0) t0 = agora;
        const p = Math.min(1, (agora - t0) / ms);
        cb(ease(p), p);
        if (p >= 1) { ok(); return false; }
      });
      acordar();
    });
  }
  // the loupe: eases toward the pointer, or wanders by itself until the pointer first touches the plate
  function tarefaLupa(agora, dt) {
    if (!apontou) {
      const tt = agora / 1000, Rc = FRACAO_DISCO * cssW;
      lupaPos.alvoX = cssW / 2 + Math.cos(tt * 0.31 + 0.6) * Rc * 0.52;
      lupaPos.alvoY = cssW / 2 + Math.sin(tt * 0.43) * Rc * 0.5;
    }
    const k = 1 - Math.exp(-dt * (apontou ? 14 : 3));
    lupaPos.x += (lupaPos.alvoX - lupaPos.x) * k; lupaPos.y += (lupaPos.alvoY - lupaPos.y) * k;
    const parado = apontou && Math.abs(lupaPos.alvoX - lupaPos.x) < 0.25 && Math.abs(lupaPos.alvoY - lupaPos.y) < 0.25;
    if (parado) { lupaPos.x = lupaPos.alvoX; lupaPos.y = lupaPos.alvoY; }
    desenharLupa();
    return parado ? false : true;
  }

  // ---------- layers ----------
  function posicionarBraco(p) {
    braco.setAttribute('transform', `rotate(${(p * 360).toFixed(2)} 500 500)`);
  }
  async function irPara(k, instantaneo) {
    if (k === atual && !trans) return;
    const de = trans ? trans.para : atual;
    trans = null;
    if (!W) { atual = k; marcar(k); return; }
    marcar(k);
    if (instantaneo || site.reduzido) { atual = k; compor(); desenharLupa(); return; }
    const meu = (irPara.n = (irPara.n || 0) + 1);
    trans = { de, para: k, p: 0 };
    braco.classList.add('ativo');
    posicionarBraco(0);
    await animar(de < 0 ? 2800 : 1500, (e) => {
      if (irPara.n !== meu) return;
      trans.p = e; compor(); posicionarBraco(e);
    }, de < 0 ? (p) => p : suave);
    if (irPara.n !== meu) return;
    atual = k; trans = null; braco.classList.remove('ativo'); compor(); desenharLupa();
  }
  function marcar(k) {
    $$('.ach-aba').forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    painel.dataset.sel = ['any', 'critical', 'high', 'cis'][k];
    tela.setAttribute('aria-label', t('alt')(`${f(CAMADAS[k].pct, 1)}%`, t('camadas')[k]));
  }

  // ---------- text, re-rendered on language change ----------
  function textos() {
    $$('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    $('[data-i="topo"]').textContent = t('inscTopo')(f(N)).toUpperCase();
    $('[data-i="base"]').textContent = t('inscBase').toUpperCase();
    $$('[data-cl]').forEach((el) => { el.textContent = t('camadas')[+el.dataset.cl]; });
    $$('.ach-aba').forEach((b, i) => {
      $('.ach-qtd', b).textContent = `${f(CAMADAS[i].n)} ${t('imgs')}`;
      const num = $('.ach-num', b); if (num.dataset.vivo !== '1') num.textContent = f(comecou ? CAMADAS[i].pct : 0, 1);
    });
    $('[data-sevt]').textContent = t('sevTitulo')(f(F.scan.pkgFindings));
    $('[data-sv]').textContent = t('severos')(f(P.severeM, 1));
    $$('.ach-seg').forEach((s, i) => { const v = sevOrdem[i]; s.setAttribute('aria-label', `${t('sev')[v.k]}, ${f(v.n)}, ${f(v.pct, 1)}%`); s.title = `${f(v.n)}`; });
    $$('.ach-rs').forEach((el) => { const v = sevOrdem.find((s) => s.k === el.dataset.k); $('[data-n]', el).textContent = `${f(v.pct, 1)}%`; $('[data-r]', el).textContent = t('sev')[v.k]; });
    $('[data-chkt]').textContent = t('chkTitulo');
    $$('[data-ck]').forEach((el) => { el.textContent = t('checks')[+el.dataset.ck]; });
    $('[data-cat]').textContent = t('caudaTitulo');
    $$('[data-cd]').forEach((el) => { el.textContent = t('cauda')[el.dataset.cd]; });
    $$('[data-cv]').forEach((el) => { el.textContent = f(P[{ median: 'medianFindings', mean: 'meanFindings', p99: 'p99Findings', max: 'maxFindings' }[el.dataset.cv]]); });
    $$('.ach-cp').forEach((el, i) => { el.textContent = `${f(F.misconfig[i].pct, 1)}%`; });
    if (atual >= 0 || trans) marcar(trans ? trans.para : atual); else marcar(0);
  }
  site.aoTrocarLingua(() => textos());
  textos();

  // counters on the four layer tabs
  function contar(el, alvo, ms, atraso) {
    el.dataset.vivo = '1'; el.textContent = f(0, 1);
    return new Promise((ok) => {
      setTimeout(() => animar(ms, (e) => { el.textContent = f(alvo * e, 1); }, sai).then(() => { el.dataset.vivo = '0'; el.textContent = f(alvo, 1); ok(); }), atraso);
    });
  }

  // ---------- layer buttons ----------
  let parou = false;
  $$('.ach-aba').forEach((b) => b.addEventListener('click', () => { parou = true; irPara(+b.dataset.i); }));

  // ---------- entering the view ----------
  async function entrar() {
    comecou = true;
    raiz.classList.add('anima');
    if (site.reduzido) {
      $$('.ach-num').forEach((n, i) => { n.textContent = f(CAMADAS[i].pct, 1); });
      atual = 0; compor(); marcar(0); fimIntro = true; lupaPos.x = cssW * 0.62; lupaPos.y = cssW * 0.4; desenharLupa(); return;
    }
    $$('.ach-num').forEach((n, i) => contar(n, CAMADAS[i].pct, 1800, 200 + i * 220));
    await new Promise((r) => setTimeout(r, 350));
    if (!parou) await irPara(0);
    [1, 2, 3].forEach((k, j) => setTimeout(() => { if (W) camada(k); }, 400 + j * 300));   // build the other layers while nothing moves
    fimIntro = true; tarefas.add(tarefaLupa); acordar();
    // one pass through the other layers, then back to the first, unless the reader takes over
    for (const k of [1, 2, 3, 0]) {
      await new Promise((r) => setTimeout(r, 4200));
      if (parou || !visivel) return;
      await irPara(k);
    }
  }

  const ro = new ResizeObserver(() => ajustar());
  ro.observe(disco);
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      visivel = e.isIntersecting;
      if (visivel) { if (!comecou && e.intersectionRatio >= 0.2) entrar(); acordar(); }
      else if (raf) { cancelAnimationFrame(raf); raf = 0; ultimo = 0; }
    }
  }, { threshold: [0, 0.2, 0.4] });
  io.observe(figura);
  lupaPos.x = lupaPos.alvoX = 0; lupaPos.y = lupaPos.alvoY = 0;
  requestAnimationFrame(() => { ajustar(); lupaPos.x = lupaPos.alvoX = cssW * 0.5; lupaPos.y = lupaPos.alvoY = cssW * 0.5; raiz.classList.add('pronto'); });
}
