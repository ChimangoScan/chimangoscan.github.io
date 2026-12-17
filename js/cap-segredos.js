// Chapter VI, "An alarm is not a secret."
// 1,100 key marks, one for each detection we labeled by hand. They all start dark, as alarms. A reading
// loupe goes through them in order and each one goes quiet, because it is not a credential. Three stay red.
// The positions are a schematic. The counts, the shares and the three kinds come from the paper (Sec. IV-D).

const TXT = {
  en: {
    alt: 'A field of 1,100 key marks, one for each detection we labeled by hand. All start dark, as alarms. As each one is read it goes quiet, because it is not a credential. Three stay red, the plausible live credentials. 99.7% were not credentials. Beside the field, what the others were and how many detections one image can carry.',
    head: 'of images carry a TruffleHog alarm',
    headSub: '{n40667} images, {m49} million findings',
    sample: 'We drew 1,100 detections at random and read every one by hand.',
    lgAlarm: 'alarm, not yet read',
    lgQuiet: 'not a credential',
    lgReal: 'plausible live credential',
    schem: 'Schematic',
    schemNote: 'Each mark is one detection. Where it sits is arbitrary.',
    nNot: 'were not credentials',
    nLive: 'plausible live credentials',
    pctN: '{p997}',
    pctT: 'of the 1,100 detections',
    ci: 'Wilson 95% confidence interval, {ci}',
    to: 'to',
    kindsHead: 'The three that could be live',
    k1: 'an application service-account key',
    k2: 'an SSH host key',
    k3: 'an access token captured in an application log',
    restHead: 'What the other {n1097} were',
    ckPct: 'About {p60}',
    ck: 'were package checksums and OS metadata',
    rest: 'The rest were test fixtures, dependency caches, documentation examples, placeholders, and binary or locale artifacts.',
    tailHead: 'Detections in one image',
    med: 'median',
    p99: '99th percentile',
    max: 'maximum',
    tailNote: 'The area of each square is the number of detections.',
    replay: 'Read them again',
    fonte: 'Paper, Section IV-D.',
  },
  pt: {
    alt: 'Um campo de 1.100 marcas de chave, uma para cada detecção que rotulamos à mão. Todas começam escuras, como alarmes. Ao ser lida, cada uma se aquieta, porque não é uma credencial. Três ficam vermelhas, as credenciais prováveis. 99,7% não eram credenciais. Ao lado do campo, o que eram as outras e quantas detecções uma só imagem pode ter.',
    head: 'das imagens têm um alarme do TruffleHog',
    headSub: '{n40667} imagens, {m49} milhões de achados',
    sample: 'Sorteamos 1.100 detecções e lemos cada uma à mão.',
    lgAlarm: 'alarme, ainda não lido',
    lgQuiet: 'não é credencial',
    lgReal: 'credencial que pode estar ativa',
    schem: 'Esquema',
    schemNote: 'Cada marca é uma detecção. A posição dela é arbitrária.',
    nNot: 'não eram credenciais',
    nLive: 'podem ser credenciais ativas',
    pctN: '{p997}',
    pctT: 'das 1.100 detecções',
    ci: 'intervalo de confiança de Wilson a 95%, {ci}',
    to: 'a',
    kindsHead: 'As três que podem estar ativas',
    k1: 'uma chave de conta de serviço de uma aplicação',
    k2: 'uma chave de host SSH',
    k3: 'um token de acesso capturado no log de uma aplicação',
    restHead: 'O que eram as outras {n1097}',
    ckPct: 'Cerca de {p60}',
    ck: 'eram checksums de pacotes e metadados do sistema',
    rest: 'O resto eram arquivos de teste, caches de dependências, exemplos de documentação, placeholders e artefatos binários ou de locale.',
    tailHead: 'Detecções em uma só imagem',
    med: 'mediana',
    p99: 'percentil 99',
    max: 'máximo',
    tailNote: 'A área de cada quadrado é o número de detecções.',
    replay: 'Ler de novo',
    fonte: 'Artigo, Seção IV-D.',
  },
  es: {
    alt: 'Un campo de 1.100 marcas de llave, una por cada detección que etiquetamos a mano. Todas empiezan oscuras, como alarmas. Al leerse, cada una se aquieta, porque no es una credencial. Tres quedan en rojo, las credenciales plausibles. El 99,7% no eran credenciales. Al lado del campo, qué eran las otras y cuántas detecciones puede tener una sola imagen.',
    head: 'de las imágenes tienen una alarma de TruffleHog',
    headSub: '{n40667} imágenes, {m49} millones de hallazgos',
    sample: 'Elegimos 1.100 detecciones al azar y leímos cada una a mano.',
    lgAlarm: 'alarma, todavía sin leer',
    lgQuiet: 'no es una credencial',
    lgReal: 'credencial que puede estar vigente',
    schem: 'Esquema',
    schemNote: 'Cada marca es una detección. Su lugar es arbitrario.',
    nNot: 'no eran credenciales',
    nLive: 'pueden ser credenciales vigentes',
    pctN: '{p997}',
    pctT: 'de las 1.100 detecciones',
    ci: 'intervalo de confianza de Wilson al 95%, {ci}',
    to: 'a',
    kindsHead: 'Las tres que pueden estar vigentes',
    k1: 'una clave de cuenta de servicio de una aplicación',
    k2: 'una clave de host SSH',
    k3: 'un token de acceso capturado en el log de una aplicación',
    restHead: 'Qué eran las otras {n1097}',
    ckPct: 'Cerca del {p60}',
    ck: 'eran checksums de paquetes y metadatos del sistema',
    rest: 'El resto eran archivos de prueba, cachés de dependencias, ejemplos de documentación, placeholders y artefactos binarios o de locale.',
    tailHead: 'Detecciones en una sola imagen',
    med: 'mediana',
    p99: 'percentil 99',
    max: 'máximo',
    tailNote: 'El área de cada cuadrado es la cantidad de detecciones.',
    replay: 'Leer otra vez',
    fonte: 'Artículo, Sección IV-D.',
  },
};

const COLS = 44, ROWS = 25, N = COLS * ROWS;            // exactly 1,100 detections
const VIVAS = [207, 537, 872];                           // the three plausible credentials (arbitrary places)
const T_LEITURA = 1.2, DT_CELULA = 0.0024, PAUSA = 0.42; // when the loupe starts, seconds per cell, stop at a red key

const leitura = new Float32Array(N);                     // moment each detection is read
{
  let t = T_LEITURA;
  for (let i = 0; i < N; i++) {
    if (VIVAS.includes(i)) t += PAUSA;
    leitura[i] = t;
    t += DT_CELULA;
  }
  leitura.fim = t;
}
const T_FIM = leitura.fim;
const ehViva = new Uint8Array(N);
for (const i of VIVAS) ehViva[i] = 1;
const T_TOTAL = T_FIM + 2.4;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sai = (t) => 1 - Math.pow(1 - t, 3);
const volta = (t) => { const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };

function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// when each mark appears: a wave from the top left corner
const aparece = new Float32Array(N);
{
  const R = sorteio(1100);
  for (let i = 0; i < N; i++) {
    const c = i % COLS, r = Math.floor(i / COLS);
    aparece[i] = 0.05 + (c / COLS) * 0.5 + (r / ROWS) * 0.3 + R() * 0.14;
  }
}

export function iniciar(figura, site) {
  site.css('cap-segredos');
  const secao = figura.closest('.capitulo');
  if (secao) secao.classList.add('capitulo-largo');

  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    papel: estilo.getPropertyValue('--papel').trim() || '#f6f5ee',
  };

  figura.innerHTML = `
  <div class="sgr">
    <button type="button" class="sgr-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    <div class="sgr-cols">
      <div class="sgr-esq">
        <div class="sgr-cab">
          <p class="sgr-76"><b class="sgr-76n" data-v="p769"></b><span data-k="head"></span></p>
          <div class="sgr-barra" aria-hidden="true"><i></i></div>
          <p class="sgr-76s" data-k="headSub"></p>
        </div>
        <p class="sgr-amostra" data-k="sample"></p>
        <div class="sgr-campo">
          <canvas class="sgr-tela" aria-hidden="true"></canvas>
          ${VIVAS.map((_, i) => `<span class="sgr-num" data-i="${i}" aria-hidden="true">${i + 1}</span>`).join('')}
        </div>
        <ul class="sgr-leg">
          <li><i class="sgr-ch sgr-ch-a">${site.icone('key-round', 17)}</i><span data-k="lgAlarm"></span></li>
          <li><i class="sgr-ch sgr-ch-q">${site.icone('key-round', 17)}</i><span data-k="lgQuiet"></span></li>
          <li><i class="sgr-ch sgr-ch-v">${site.icone('key-round', 17)}</i><span data-k="lgReal"></span></li>
          <li class="sgr-nota"><span class="sgr-selo" data-k="schem"></span><span data-k="schemNote"></span></li>
        </ul>
      </div>
      <div class="sgr-dir">
        <div class="sgr-cont">
          <p class="sgr-c1"><b data-c="nao">0</b><span data-k="nNot"></span></p>
          <p class="sgr-c2"><b data-c="viva">0</b><span data-k="nLive"></span></p>
          <p class="sgr-pct"><b data-k="pctN"></b><span class="sgr-pct-t"><span data-k="pctT"></span><small data-k="ci"></small></span></p>
        </div>
        <div class="sgr-bloco sgr-tres">
          <h4 data-k="kindsHead"></h4>
          <ol>${VIVAS.map((_, i) => `<li data-i="${i}"><button type="button" class="sgr-k" data-i="${i}"><span class="sgr-bola">${i + 1}</span><span data-k="k${i + 1}"></span></button></li>`).join('')}</ol>
        </div>
        <div class="sgr-bloco sgr-resto">
          <h4 data-k="restHead"></h4>
          <div class="sgr-div" aria-hidden="true"><i class="a"></i><i class="b"></i></div>
          <p class="sgr-ck"><b data-k="ckPct"></b> <span data-k="ck"></span></p>
          <p class="sgr-rs" data-k="rest"></p>
        </div>
        <div class="sgr-bloco sgr-cauda">
          <h4 data-k="tailHead"></h4>
          <div class="sgr-quad" aria-hidden="true">
            <div class="sgr-q" data-n="13"><i></i><b data-v="med13"></b><span data-k="med"></span></div>
            <div class="sgr-q" data-n="1230"><i></i><b data-v="p99n"></b><span data-k="p99"></span></div>
            <div class="sgr-q" data-n="19856"><i></i><b data-v="maxn"></b><span data-k="max"></span></div>
          </div>
          <p class="sgr-qn" data-k="tailNote"></p>
        </div>
      </div>
    </div>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.sgr');
  const campo = figura.querySelector('.sgr-campo');
  const tela = figura.querySelector('.sgr-tela');
  const ctx = tela.getContext('2d');
  const nums = [...figura.querySelectorAll('.sgr-num')];
  const cNao = figura.querySelector('[data-c="nao"]');
  const cViva = figura.querySelector('[data-c="viva"]');
  const botoes = [...figura.querySelectorAll('.sgr-k')];
  const quads = [...figura.querySelectorAll('.sgr-q')];

  let lingua = site.lingua;
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false;
  let hot = -1;
  let W = 0, H = 0, dpr = 1, cel = 0, celV = 0;           // cell width and the vertical pitch (rows sit a little further apart)
  let sprites = null;
  const marcos = {};

  // ---------- text ----------
  function vars() {
    const f = site.fmt;
    return {
      p769: f(76.9, 1) + '%', n40667: f(40667), m49: f(4.9, 1), p997: f(99.7, 1) + '%',
      ci: `${f(99.2, 1)}\u00a0${TXT[lingua].to}\u00a0${f(99.9, 1)}%`, n1097: f(1097), p60: f(60) + '%',
    };
  }
  function rotular() {
    const t = TXT[lingua], v = vars();
    for (const el of figura.querySelectorAll('[data-k]')) {
      el.innerHTML = (t[el.dataset.k] || '').replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    }
    figura.querySelector('[data-v="p769"]').textContent = v.p769;
    figura.querySelector('[data-v="med13"]').textContent = site.fmt(13);
    figura.querySelector('[data-v="p99n"]').textContent = site.fmt(1230);
    figura.querySelector('[data-v="maxn"]').textContent = site.fmt(19856);
    figura.setAttribute('aria-label', t.alt);
    figura.setAttribute('role', 'group');
    figura.querySelector('.sgr-replay').setAttribute('aria-label', t.replay);
    contadores();
  }

  // ---------- the key marks ----------
  function fazerSprites() {
    const u = cel * dpr;
    const caixa = Math.ceil(u * 2.6);
    const fazer = (cor, larg, alfa, mult = 1) => {        // mult makes the bitmap larger, for marks that are drawn bigger
      const c = document.createElement('canvas');
      const lado = Math.ceil(caixa * mult);
      c.width = c.height = lado;
      const g = c.getContext('2d');
      g.translate(lado / 2, lado / 2);
      g.rotate(-Math.PI / 4);
      g.globalAlpha = alfa;
      g.strokeStyle = cor; g.lineCap = 'round'; g.lineJoin = 'round';
      g.lineWidth = Math.max(0.8, u * mult * larg);
      const k = u * mult * 0.96;
      g.beginPath(); g.arc(-0.31 * k, 0, 0.17 * k, 0, Math.PI * 2); g.stroke();       // bow
      g.beginPath(); g.moveTo(-0.14 * k, 0); g.lineTo(0.42 * k, 0); g.stroke();        // shaft
      g.beginPath(); g.moveTo(0.2 * k, 0); g.lineTo(0.2 * k, 0.19 * k);                // teeth
      g.moveTo(0.33 * k, 0); g.lineTo(0.33 * k, 0.14 * k); g.stroke();
      return c;
    };
    sprites = {
      caixa,
      alarme: fazer(COR.tinta, 0.115, 1),
      quieta: fazer(COR.clara, 0.058, 0.72),
      viva: fazer(COR.vermelho, 0.115, 1, 2.2),
    };
  }

  function desenhar() {
    if (!sprites) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { caixa } = sprites;
    const lado = caixa / dpr;
    let lidas = 0;
    // reads so far (the array is sorted by reading time)
    if (T >= T_LEITURA) { let a = 0, b = N; while (a < b) { const m = (a + b) >> 1; if (leitura[m] <= T) a = m + 1; else b = m; } lidas = a; }

    // the row the loupe is on
    if (T >= T_LEITURA - 0.1 && T < T_FIM + 0.35) {
      const cur = Math.min(N - 1, lidas);
      const r = Math.floor(cur / COLS);
      const fade = T < T_FIM ? 1 : 1 - clamp((T - T_FIM) / 0.35);
      ctx.globalAlpha = 0.07 * fade;
      ctx.fillStyle = COR.tinta;
      ctx.fillRect(0, r * celV, W, celV);
      ctx.globalAlpha = 1;
    }

    const desenharMarca = (i) => {
      const e = ehViva[i] === 1;
      const a = sai(clamp((T - aparece[i]) / 0.32));
      if (a <= 0) return;
      const c = i % COLS, r = (i / COLS) | 0;
      const cx = (c + 0.5) * cel, cy = (r + 0.5) * celV;
      const q = clamp((T - leitura[i]) / (e ? 0.5 : 0.2));
      let escala = 0.55 + 0.45 * a;
      if (e) {
        escala *= 1 + 1.05 * volta(q);
        const lado2 = lado * escala;
        ctx.globalAlpha = a * (1 - sai(q));
        ctx.drawImage(sprites.alarme, cx - lado2 / 2, cy - lado2 / 2, lado2, lado2);
        ctx.globalAlpha = a * sai(q);
        ctx.drawImage(sprites.viva, cx - lado2 / 2, cy - lado2 / 2, lado2, lado2);
      } else {
        const lado2 = lado * escala;
        if (q < 1) { ctx.globalAlpha = a * (1 - sai(q)); ctx.drawImage(sprites.alarme, cx - lado2 / 2, cy - lado2 / 2, lado2, lado2); }
        if (q > 0) { ctx.globalAlpha = a * sai(q); ctx.drawImage(sprites.quieta, cx - lado2 / 2, cy - lado2 / 2, lado2, lado2); }
      }
    };
    for (let i = 0; i < N; i++) if (!ehViva[i]) desenharMarca(i);
    for (const i of VIVAS) desenharMarca(i);
    ctx.globalAlpha = 1;

    // halo for the key the reader points at
    if (hot >= 0 && T >= leitura[VIVAS[hot]] + 0.4) {
      const i = VIVAS[hot], cx = ((i % COLS) + 0.5) * cel, cy = (((i / COLS) | 0) + 0.5) * celV;
      ctx.save();
      ctx.strokeStyle = COR.vermelho; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, cel * 1.55, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.arc(cx, cy, cel * 1.95, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // the loupe
    if (T >= T_LEITURA - 0.1 && T < T_FIM + 0.35) {
      const cur = Math.min(N - 1, lidas);
      const cx = ((cur % COLS) + 0.5) * cel, cy = (((cur / COLS) | 0) + 0.5) * celV;
      const fade = T < T_FIM ? clamp((T - (T_LEITURA - 0.1)) / 0.15) : 1 - clamp((T - T_FIM) / 0.35);
      const rr = cel * 0.95;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.lineCap = 'round';
      ctx.fillStyle = 'rgba(246, 245, 238, 0.35)';
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = COR.tinta; ctx.lineWidth = Math.max(1.3, cel * 0.085);
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = Math.max(2, cel * 0.16);
      ctx.beginPath(); ctx.moveTo(cx + rr * 0.72, cy + rr * 0.72); ctx.lineTo(cx + rr * 1.65, cy + rr * 1.65); ctx.stroke();
      ctx.restore();
    }
    marcosDoRelogio();
    contadores(lidas);
  }

  // ---------- counters and staged reveals ----------
  function contadores(lidasIn) {
    let lidas = lidasIn;
    if (lidas === undefined) {
      lidas = 0;
      if (T >= T_LEITURA) { let a = 0, b = N; while (a < b) { const m = (a + b) >> 1; if (leitura[m] <= T) a = m + 1; else b = m; } lidas = a; }
    }
    const vivas = VIVAS.filter(i => leitura[i] <= T).length;
    cNao.textContent = site.fmt(lidas - vivas);
    cViva.textContent = site.fmt(vivas);
  }

  const marcosLista = [
    [0.1, 'sgr-on-cab'],
    [leitura[VIVAS[0]] + 0.35, 'sgr-k1'], [leitura[VIVAS[1]] + 0.35, 'sgr-k2'], [leitura[VIVAS[2]] + 0.35, 'sgr-k3'],
    [T_FIM + 0.05, 'sgr-on-pct'], [T_FIM + 0.45, 'sgr-on-resto'], [T_FIM + 0.95, 'sgr-on-cauda'],
  ];
  function marcosDoRelogio() {
    for (const [quando, cls] of marcosLista) {
      const ligado = T >= quando;
      if (marcos[cls] !== ligado) { marcos[cls] = ligado; raiz.classList.toggle(cls, ligado); }
    }
    nums.forEach((n, i) => n.classList.toggle('on', T >= leitura[VIVAS[i]] + 0.45));
  }

  // ---------- layout ----------
  function medir() {
    const largura = Math.round(campo.getBoundingClientRect().width);
    if (largura < 40) return;
    W = largura;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cel = W / COLS; celV = cel * 1.28; H = Math.round(celV * ROWS);
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    tela.style.height = H + 'px';
    fazerSprites();
    nums.forEach((n, i) => {
      const c = VIVAS[i] % COLS, r = (VIVAS[i] / COLS) | 0;
      n.style.left = ((c + 0.5) / COLS * 100) + '%';
      n.style.top = ((r + 0.5) / ROWS * 100) + '%';
    });
    // squares for the detections in one image, area proportional to the count
    const larguraDir = figura.querySelector('.sgr-quad').getBoundingClientRect().width || 300;
    const maximo = Math.min(132, Math.max(56, larguraDir * 0.4));
    const k = maximo / Math.sqrt(19856);
    for (const q of quads) q.querySelector('i').style.setProperty('--lado', Math.max(3, Math.sqrt(+q.dataset.n) * k).toFixed(1) + 'px');
    desenhar();
  }
  new ResizeObserver(medir).observe(campo);

  // ---------- pointer and keyboard ----------
  function apontar(i) {
    if (hot === i) return;
    hot = i;
    botoes.forEach((b, k) => b.classList.toggle('quente', k === i));
    nums.forEach((n, k) => n.classList.toggle('quente', k === i));
    if (!raf) desenhar();
  }
  tela.addEventListener('pointermove', (e) => {
    if (T < T_FIM) return;
    const r = tela.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    let achou = -1;
    VIVAS.forEach((i, k) => {
      const cx = ((i % COLS) + 0.5) * cel, cy = (((i / COLS) | 0) + 0.5) * celV;
      if (Math.hypot(x - cx, y - cy) < cel * 1.6) achou = k;
    });
    tela.style.cursor = achou >= 0 ? 'pointer' : '';
    apontar(achou);
  });
  tela.addEventListener('pointerleave', () => apontar(-1));
  botoes.forEach((b, k) => {
    b.addEventListener('pointerenter', () => apontar(k));
    b.addEventListener('pointerleave', () => apontar(-1));
    b.addEventListener('focus', () => apontar(k));
    b.addEventListener('blur', () => apontar(-1));
    b.addEventListener('click', () => apontar(hot === k ? -1 : k));
  });

  // ---------- clock ----------
  function quadro(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    T += dt;
    desenhar();
    if (T < T_TOTAL) raf = requestAnimationFrame(quadro);
  }
  function acordar() {
    if (raf || !visivel || document.hidden || T >= T_TOTAL || site.reduzido) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(quadro);
  }
  function recomecar() {
    if (site.reduzido) { T = T_TOTAL; desenhar(); return; }
    T = 0;
    for (const k of Object.keys(marcos)) delete marcos[k];
    raiz.classList.add('sgr-reinicia');                       // no fade-out of the old state, the page starts clean
    requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.remove('sgr-reinicia')));
    raiz.classList.remove('sgr-on-cab', 'sgr-k1', 'sgr-k2', 'sgr-k3', 'sgr-on-pct', 'sgr-on-resto', 'sgr-on-cauda');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    desenhar();
    acordar();
  }
  figura.querySelector('.sgr-replay').addEventListener('click', recomecar);
  document.addEventListener('visibilitychange', acordar);
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    // with reduced motion there is no clock to run, so the first view jumps to the final state
    if (visivel && !comecou) { comecou = true; T = site.reduzido ? T_TOTAL : 0; if (site.reduzido) desenhar(); }
    acordar();
  }, { threshold: 0.3 }).observe(figura);

  site.aoTrocarLingua((l) => { lingua = l; rotular(); medir(); });

  rotular();
  medir();
  if (site.reduzido) { T = T_TOTAL; desenhar(); }
}
