// The engraved inheritance tree of the opening screen: a 3D tree drawn as a copper-plate engraving.
// alpine is the ancestor at the root, every branch is an image built on the one below it, the leaves are
// containers. A flaw in one reused layer (zlib) runs up in red ink to everything built on it.
// It is a schematic: the shape is generated, the numbers on the page come from the paper.
import * as THREE from '../vendor/three.module.min.js';

THREE.ColorManagement.enabled = false;   // the CSS colours go to the shaders exactly as written

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;

function aleatorio(semente) {            // mulberry32: same tree on every visit
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CRESCE = 4.6;      // growth speed, units per second
const TINTA = 6.2;       // red ink speed, units per second
const INICIO = 0.75;     // the trunk starts after the base stack has appeared
const BASE = { alpine: { y: 0.6, w: 3.9, h: 1.2, d: 2.0 }, camada: { h: 0.42, w: 3.6, d: 1.86 } };
const TOPO_BASE = BASE.alpine.h + 3 * BASE.camada.h;   // 2.46

function bezier(a, c, b, t) {
  const u = 1 - t;
  return new THREE.Vector3(
    u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    u * u * a.y + 2 * u * t * c.y + t * t * b.y,
    u * u * a.z + 2 * u * t * c.z + t * t * b.z);
}

function perpendicular(v) {
  const ref = Math.abs(v.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  return new THREE.Vector3().crossVectors(v, ref).normalize();
}

// Builds the tree as plain data: segments of branches, leaves (containers) and roots.
export function gerarArvore(semente = 20260802) {
  const R = aleatorio(semente);
  const segmentos = [], folhas = [], raizes = [];
  const MAX = 6;

  function galho(inicio, dir, comp, raio, prof, caminho, infectado) {
    const nSeg = prof === 0 ? 6 : prof < 3 ? 4 : prof < 5 ? 3 : 2;
    const lado = perpendicular(dir).applyAxisAngle(dir, R() * TAU);
    const curva = comp * (prof === 0 ? 0.07 : 0.16) * (0.4 + R());
    const fim = inicio.clone().addScaledVector(dir, comp);
    if (prof >= 3) fim.y -= comp * 0.06 * (prof - 2) * R();          // outer twigs droop a little
    const ctrl = inicio.clone().addScaledVector(dir, comp * 0.5).addScaledVector(lado, curva);
    const raioFim = raio * (prof === 0 ? 0.74 : 0.66);
    let ant = inicio.clone(), pAnt = caminho;
    for (let k = 1; k <= nSeg; k++) {
      const t = k / nSeg;
      const p = bezier(inicio, ctrl, fim, t);
      const len = p.distanceTo(ant);
      segmentos.push({
        p0: ant.clone(), p1: p.clone(), r0: lerp(raio, raioFim, (k - 1) / nSeg), r1: lerp(raio, raioFim, t),
        nasce: INICIO + pAnt / CRESCE, dura: len / CRESCE, len, prof,
        tinta: infectado ? 0.42 + pAnt / TINTA : -1, tintaDura: len / TINTA,
      });
      pAnt += len; ant = p;
    }
    const dirPonta = fim.clone().sub(bezier(inicio, ctrl, fim, 0.85)).normalize();

    if (prof >= MAX - 1) {                       // containers hang near the ends of the outer twigs
      const n = prof === MAX ? (R() < 0.5 ? 1 : 2) : (R() < 0.3 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const pos = fim.clone().add(new THREE.Vector3((R() - 0.5) * 0.7, (R() - 0.2) * 0.45, (R() - 0.5) * 0.45));
        folhas.push({
          pos, yaw: R() * TAU, inclina: (R() - 0.5) * 0.7, gira: (R() - 0.5) * 0.4, escala: 0.8 + R() * 0.45,
          nasce: INICIO + pAnt / CRESCE + 0.06 + R() * 0.4,
          tinta: infectado ? 0.42 + pAnt / TINTA + 0.05 + R() * 0.3 : -1,
        });
      }
    }
    if (prof >= MAX) return;

    let filhos, abertura;
    if (prof === 0) { filhos = 5; abertura = null; }
    else { filhos = prof < 3 ? 3 : (R() < 0.45 ? 3 : 2); abertura = prof < 3 ? 0.62 : 0.5; }

    for (let i = 0; i < filhos; i++) {
      let d;
      if (prof === 0) {
        // the five limbs fan out mostly sideways, like the crown of an old oak seen on a chart
        const az = [-0.22, 0.34, Math.PI - 0.3, Math.PI + 0.28, Math.PI / 2 + 0.2][i] + (R() - 0.5) * 0.2;
        const pol = [1.14, 1.0, 1.12, 1.02, 0.5][i] + (R() - 0.5) * 0.08;
        d = new THREE.Vector3(Math.sin(pol) * Math.cos(az), Math.cos(pol), Math.sin(pol) * Math.sin(az) * 0.55).normalize();
      } else {
        const eixo = perpendicular(dirPonta).applyAxisAngle(dirPonta, (i / filhos) * TAU + R() * 1.2);
        d = dirPonta.clone().applyAxisAngle(eixo, abertura * (0.55 + R() * 0.6));
        const fora = new THREE.Vector3(fim.x, 0, fim.z * 1.6);           // spread away from the trunk
        if (fora.lengthSq() > 1e-4) d.addScaledVector(fora.normalize(), 0.16);
        d.y += prof < 3 ? 0.07 : 0.0;
        d.z *= 0.78;
        d.normalize();
      }
      const comp2 = prof === 0 ? 3.3 + R() * 0.5 : comp * (0.74 + R() * 0.1);
      const raio2 = prof === 0 ? 0.3 + R() * 0.04 : raioFim * (0.8 + R() * 0.1);
      // which part of the family inherited the flaw: three of the five limbs, minus a few rebuilt twigs
      let inf = infectado;
      if (prof === 0) inf = i === 0 || i === 1 || i === 4;
      else if (infectado && prof >= 2) inf = R() > 0.07;
      galho(fim, d, comp2, raio2, prof + 1, pAnt, inf);
    }
  }

  galho(new THREE.Vector3(0, TOPO_BASE, 0), new THREE.Vector3(0.04, 1, 0.02).normalize(), 2.5, 0.56, 0, 0, true);

  for (let i = 0; i < 7; i++) {                 // roots spread on the ground around the base
    const az = (i / 7) * TAU + R() * 0.5;
    const ini = new THREE.Vector3(Math.cos(az) * 1.2, 0.08, Math.sin(az) * 0.6);
    const fim = new THREE.Vector3(Math.cos(az) * (2.6 + R() * 1.2), -0.02, Math.sin(az) * (1.4 + R() * 0.6));
    const ctrl = ini.clone().lerp(fim, 0.5); ctrl.y += 0.16;
    let ant = ini.clone();
    for (let k = 1; k <= 4; k++) {
      const p = bezier(ini, ctrl, fim, k / 4);
      raizes.push({ p0: ant.clone(), p1: p.clone(), r0: lerp(0.2, 0.02, (k - 1) / 4), r1: lerp(0.2, 0.02, k / 4),
        nasce: 0.15 + (k - 1) * 0.12 + R() * 0.1, dura: 0.14, len: p.distanceTo(ant), prof: 6, tinta: -1, tintaDura: 0 });
      ant = p;
    }
  }
  return { segmentos, folhas, raizes };
}

const LINHA_GLSL = `
float linha(float x, float w) {
  float d = abs(fract(x + 0.5) - 0.5);
  float aa = fwidth(x) * 0.85 + 1e-4;
  return 1.0 - smoothstep(w * 0.5 - aa, w * 0.5 + aa, d);
}`;

const VENTO_GLSL = `
vec3 vento(vec3 w, float clock, float forca) {
  float h = max(w.y - 1.5, 0.0);
  float s = forca * h * h * 0.0016;
  w.x += s * sin(clock * 0.8 + w.y * 0.45 + w.z * 0.3);
  w.z += s * 0.7 * sin(clock * 0.63 + w.x * 0.37);
  return w;
}`;

const GALHO_VERT = `
attribute float aR0; attribute float aR1; attribute float aNasce; attribute float aDura;
attribute float aTinta; attribute float aTintaDura; attribute float aLinhas; attribute float aLen;
uniform float uTempo; uniform float uRelogio; uniform float uVento; uniform vec2 uRes;
varying vec3 vN; varying vec3 vW; varying float vY; varying float vU;
varying float vTinta; varying float vTintaDura; varying float vPx; varying float vLinhas; varying float vLen;
${VENTO_GLSL}
void main() {
  float g = clamp((uTempo - aNasce) / max(aDura, 1e-4), 0.0, 1.0);
  float grosso = clamp((uTempo - aNasce) / max(aDura * 5.0, 1e-3), 0.0, 1.0);
  vec3 p = position;
  vY = p.y; vU = uv.x;
  float r = mix(aR0, aR1, p.y) * (0.5 + 0.5 * grosso);
  p.xz *= r;
  p.y *= g;
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
  w.xyz = vento(w.xyz, uRelogio, uVento);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vTinta = aTinta; vTintaDura = aTintaDura; vLinhas = aLinhas; vLen = aLen;
  vec4 clip = projectionMatrix * viewMatrix * w;
  vPx = r * uRes.y * 0.5 * projectionMatrix[1][1] / clip.w;
  gl_Position = g <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : clip;
}`;

const GALHO_FRAG = `
uniform vec3 uPapel; uniform vec3 uNanquim; uniform vec3 uVermelho; uniform vec3 uLuz; uniform float uTinta;
varying vec3 vN; varying vec3 vW; varying float vY; varying float vU;
varying float vTinta; varying float vTintaDura; varying float vPx; varying float vLinhas; varying float vLen;
${LINHA_GLSL}
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  float tom = clamp(0.5 + 0.58 * dot(N, normalize(uLuz)), 0.0, 1.0);
  float tinta = linha(vU * vLinhas, mix(0.07, 0.82, pow(1.0 - tom, 1.25)));
  if (tom < 0.4) tinta = max(tinta, linha(vY * vLen * 8.0, mix(0.0, 0.5, (0.4 - tom) / 0.4)));
  float borda = 1.0 - abs(dot(N, V));
  tinta = max(tinta, smoothstep(0.62, 0.88, borda));
  tinta = max(tinta, 1.0 - smoothstep(1.3, 2.8, vPx));
  float verm = vTinta >= 0.0 ? smoothstep(0.0, 0.16, uTinta - vTinta - vY * vTintaDura) : 0.0;
  vec3 cor = mix(uNanquim, uVermelho, verm);
  vec3 papel = mix(uPapel, mix(uPapel, uVermelho, 0.1), verm);
  gl_FragColor = vec4(mix(papel, cor, tinta), 1.0);
}`;

const CAIXA_VERT = `
attribute float aNasce; attribute float aTinta; attribute float aNervuras; attribute float aBrilho;
uniform float uTempo; uniform float uRelogio; uniform float uVento; uniform vec2 uRes;
varying vec3 vN; varying vec3 vW; varying vec2 vUv; varying vec3 vNl;
varying float vTinta; varying float vNervuras; varying float vPx; varying float vBrilho;
${VENTO_GLSL}
float saltar(float x) { float c1 = 1.70158; float c3 = c1 + 1.0; return 1.0 + c3 * pow(x - 1.0, 3.0) + c1 * pow(x - 1.0, 2.0); }
void main() {
  float g = clamp((uTempo - aNasce) / 0.38, 0.0, 1.0);
  float s = g <= 0.0 ? 0.0 : saltar(g);
  vec4 w = modelMatrix * instanceMatrix * vec4(position * s, 1.0);
  w.xyz = vento(w.xyz, uRelogio, uVento);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vNl = normal; vUv = uv;
  vTinta = aTinta; vNervuras = aNervuras; vBrilho = aBrilho;
  vec4 clip = projectionMatrix * viewMatrix * w;
  vPx = length(instanceMatrix[0].xyz) * uRes.y * 0.5 * projectionMatrix[1][1] / clip.w;
  gl_Position = g <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : clip;
}`;

const CAIXA_FRAG = `
uniform vec3 uPapel; uniform vec3 uNanquim; uniform vec3 uVermelho; uniform vec3 uLuz;
uniform float uTinta; uniform float uPR; uniform float uPulso;
varying vec3 vN; varying vec3 vW; varying vec2 vUv; varying vec3 vNl;
varying float vTinta; varying float vNervuras; varying float vPx; varying float vBrilho;
${LINHA_GLSL}
void main() {
  vec3 N = normalize(vN);
  float tom = clamp(0.5 + 0.58 * dot(N, normalize(uLuz)), 0.0, 1.0);
  vec2 aa = fwidth(vUv) + 1e-5;
  float ex = min(vUv.x, 1.0 - vUv.x) / aa.x;
  float ey = min(vUv.y, 1.0 - vUv.y) / aa.y;
  float tinta = 1.0 - smoothstep(0.7, 1.7, min(ex, ey));
  vec3 an = abs(vNl);
  if (vPx > 7.0) {
    if (an.z > 0.5) tinta = max(tinta, linha(vUv.x * vNervuras, 0.2));
    else if (an.x > 0.5) tinta = max(tinta, max(linha(vUv.x * 2.0, 0.06), linha(vUv.x * 6.0, 0.05) * 0.6));
    else tinta = max(tinta, linha(vUv.y * 3.0, 0.1) * 0.6);
  }
  vec2 fc = gl_FragCoord.xy / uPR;
  if (vPx > 7.0 && tom < 0.66) tinta = max(tinta, linha(dot(fc, vec2(0.7071, 0.7071)) / 3.0, mix(0.0, 0.62, (0.66 - tom) / 0.66)));
  if (vPx <= 7.0) tinta = max(tinta, (1.0 - tom) * 0.32);
  float verm = vTinta >= 0.0 ? smoothstep(0.0, 0.22, uTinta - vTinta) : 0.0;
  vec3 cor = mix(uNanquim, uVermelho, verm);
  vec3 papel = mix(uPapel, mix(uPapel, uVermelho, 0.16), verm);
  if (vBrilho > 0.5) papel = mix(uPapel, uVermelho, verm * (0.2 + 0.14 * uPulso));
  gl_FragColor = vec4(mix(papel, cor, tinta), 1.0);
}`;

const CHAO_VERT = `
varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

const CHAO_FRAG = `
uniform vec3 uNanquim; uniform float uPR; uniform float uChao;
varying vec3 vW;
${LINHA_GLSL}
void main() {
  float r = length(vW.xz * vec2(0.55, 1.4));
  float sombra = (1.0 - smoothstep(0.6, 2.2, r)) * uChao;
  vec2 fc = gl_FragCoord.xy / uPR;
  float a = linha(dot(fc, vec2(0.96, 0.28)) / 3.6, sombra * 0.42);
  if (a < 0.02) discard;
  gl_FragColor = vec4(uNanquim, a * 0.8);
}`;

export class Arvore {
  constructor(canvas, camada, opcoes = {}) {
    this.canvas = canvas;
    this.camada = camada;                       // HTML layer for labels, follows the 3D points
    this.reduzido = !!opcoes.reduzido;
    this.aoAlcancar = opcoes.aoAlcancar || (() => {});
    this.relogio0 = performance.now();
    this.inicio = performance.now();
    this.mouse = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
    this.giro = { arrastando: false, x0: 0, extra: 0, vel: 0 };
    this.visivel = true;
    this.alcancou = false;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;   // colours are written as given
    this.cena = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(18, 1, 0.1, 200);
    this.grupo = new THREE.Group();
    this.cena.add(this.grupo);

    const css = getComputedStyle(document.documentElement);
    const cor = (nome, padrao) => new THREE.Color((css.getPropertyValue(nome) || padrao).trim());
    this.uniforms = {
      uTempo: { value: 0 }, uTinta: { value: -10 }, uRelogio: { value: 0 }, uVento: { value: this.reduzido ? 0 : 1 },
      uRes: { value: new THREE.Vector2(1, 1) }, uPR: { value: 1 }, uPulso: { value: 0 }, uChao: { value: 0 },
      uPapel: { value: cor('--papel-3d', '#f4ecdc') }, uNanquim: { value: cor('--nanquim', '#2e2219') },
      uVermelho: { value: cor('--vermelho', '#a8262b') }, uLuz: { value: new THREE.Vector3(-0.55, 0.75, 0.65) },
    };

    this.dados = gerarArvore(opcoes.semente);
    this.montar();
    this.rotulos = opcoes.rotulos || [];
    this.redimensionar();
    this.ligarEventos();
    this.loop = this.loop.bind(this);
    if (this.reduzido) this.pularParaFim();
    requestAnimationFrame(this.loop);
  }

  montar() {
    const { segmentos, folhas, raizes } = this.dados;
    const cil = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true);
    cil.translate(0, 0.5, 0);
    const matGalho = new THREE.ShaderMaterial({ vertexShader: GALHO_VERT, fragmentShader: GALHO_FRAG, uniforms: this.uniforms, side: THREE.DoubleSide });

    const instGalhos = (lista) => {
      const geo = cil.clone();
      const n = lista.length;
      const malha = new THREE.InstancedMesh(geo, matGalho, n);
      const at = { aR0: [], aR1: [], aNasce: [], aDura: [], aTinta: [], aTintaDura: [], aLinhas: [], aLen: [] };
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), y = new THREE.Vector3(0, 1, 0);
      lista.forEach((s, i) => {
        const d = s.p1.clone().sub(s.p0);
        const len = Math.max(d.length(), 1e-4);
        q.setFromUnitVectors(y, d.divideScalar(len));
        m.compose(s.p0, q, new THREE.Vector3(1, len, 1));
        malha.setMatrixAt(i, m);
        at.aR0.push(s.r0); at.aR1.push(s.r1); at.aNasce.push(s.nasce); at.aDura.push(Math.max(s.dura, 0.02));
        at.aTinta.push(s.tinta); at.aTintaDura.push(s.tintaDura); at.aLen.push(len);
        at.aLinhas.push(Math.max(3, Math.round(s.r0 * 58)));
      });
      for (const [k, v] of Object.entries(at)) geo.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(v), 1));
      malha.frustumCulled = false;
      return malha;
    };
    this.grupo.add(instGalhos(segmentos));
    this.grupo.add(instGalhos(raizes));

    const matCaixa = new THREE.ShaderMaterial({ vertexShader: CAIXA_VERT, fragmentShader: CAIXA_FRAG, uniforms: this.uniforms });
    const caixa = new THREE.BoxGeometry(1, 1, 1);
    const instCaixas = (lista) => {
      const geo = caixa.clone();
      const malha = new THREE.InstancedMesh(geo, matCaixa, lista.length);
      const at = { aNasce: [], aTinta: [], aNervuras: [], aBrilho: [] };
      const m = new THREE.Matrix4();
      lista.forEach((c, i) => {
        m.compose(c.pos, new THREE.Quaternion().setFromEuler(new THREE.Euler(c.inclina || 0, c.yaw || 0, c.gira || 0, 'YXZ')), c.tam);
        malha.setMatrixAt(i, m);
        at.aNasce.push(c.nasce); at.aTinta.push(c.tinta); at.aNervuras.push(c.nervuras); at.aBrilho.push(c.brilho || 0);
      });
      for (const [k, v] of Object.entries(at)) geo.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(v), 1));
      malha.frustumCulled = false;
      return malha;
    };
    const conteineres = folhas.map(f => ({ ...f, tam: new THREE.Vector3(0.34, 0.14, 0.15).multiplyScalar(f.escala), nervuras: 9 }));
    this.grupo.add(instCaixas(conteineres));

    // the ancestor image: alpine and its layers, the zlib layer in red
    const A = BASE.alpine, C = BASE.camada;
    const pilha = [
      { pos: new THREE.Vector3(0, A.y, 0), tam: new THREE.Vector3(A.w, A.h, A.d), nasce: 0.0, tinta: -1, nervuras: 16 },
      { pos: new THREE.Vector3(0, A.h + C.h * 0.5, 0), tam: new THREE.Vector3(C.w, C.h, C.d), nasce: 0.16, tinta: -1, nervuras: 14 },
      { pos: new THREE.Vector3(0, A.h + C.h * 1.5, 0), tam: new THREE.Vector3(C.w, C.h, C.d), nasce: 0.3, tinta: 0.0, nervuras: 14, brilho: 1 },
      { pos: new THREE.Vector3(0, A.h + C.h * 2.5, 0), tam: new THREE.Vector3(C.w, C.h, C.d), nasce: 0.44, tinta: 0.2, nervuras: 14 },
    ];
    this.grupo.add(instCaixas(pilha));

    const chao = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.ShaderMaterial({
      vertexShader: CHAO_VERT, fragmentShader: CHAO_FRAG, uniforms: this.uniforms, transparent: true, depthWrite: false }));
    chao.rotation.x = -Math.PI / 2;
    chao.position.y = -0.005;
    this.grupo.add(chao);

    // timing of the whole sequence
    const fimCresce = Math.max(...segmentos.map(s => s.nasce + s.dura), ...folhas.map(f => f.nasce + 0.4));
    this.inicioTinta = fimCresce + 0.35;
    const verm = folhas.filter(f => f.tinta >= 0);
    this.fimTinta = Math.max(...verm.map(f => f.tinta)) + 0.3;
    this.fracaoVermelha = verm.length / folhas.length;

    // where the label for the red part of the family points: red containers on the upper right of the crown
    const nota = f => f.pos.x * 0.75 + f.pos.y * 0.45 + f.pos.z * 0.2;
    const altas = verm.slice().sort((a, b) => nota(b) - nota(a)).slice(0, Math.max(6, Math.round(verm.length * 0.06)));
    this.pontoVermelho = altas.reduce((s, f) => s.add(f.pos), new THREE.Vector3()).divideScalar(altas.length);

    // bounds, for framing
    const caixaLim = new THREE.Box3();
    for (const s of segmentos) { caixaLim.expandByPoint(s.p0); caixaLim.expandByPoint(s.p1); }
    for (const f of folhas) caixaLim.expandByPoint(f.pos);
    caixaLim.expandByPoint(new THREE.Vector3(0, -0.1, 0));
    this.limites = caixaLim;
  }

  ancoras() {
    const A = BASE.alpine, C = BASE.camada;
    return {
      alpine: new THREE.Vector3(-A.w / 2, A.y, A.d / 2),
      zlib: new THREE.Vector3(C.w / 2, A.h + C.h * 1.5, C.d / 2),
      familia: this.pontoVermelho,
    };
  }

  redimensionar() {
    const caixa = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(caixa.width)), h = Math.max(1, Math.round(caixa.height));
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.uniforms.uRes.value.set(w * pr, h * pr);
    this.uniforms.uPR.value = pr;
    this.camera.aspect = w / h;
    // frame the whole crown, whichever way the screen is shaped
    const L = this.limites;
    const baixo = L.min.y - 1.9, cima = L.max.y + 0.5;      // room for the base, its label, and air above the crown
    const alto = cima - baixo;
    const raioXZ = Math.max(Math.abs(L.min.x), Math.abs(L.max.x), Math.abs(L.min.z) * 1.4, Math.abs(L.max.z) * 1.4);
    const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const distAlto = (alto * 0.5) / t;
    const distLargo = (raioXZ * 1.1) / (t * this.camera.aspect);
    this.dist = Math.max(distAlto, distLargo) + raioXZ * 0.12;
    this.alvoY = baixo + alto * 0.5;
    this.camera.updateProjectionMatrix();
    this.w = w; this.h = h;
  }

  ligarEventos() {
    this.aoRedimensionar = () => this.redimensionar();
    window.addEventListener('resize', this.aoRedimensionar);
    this.aoMover = (e) => {
      const r = this.canvas.getBoundingClientRect();
      this.mouse.alvoX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      this.mouse.alvoY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (this.giro.arrastando) {
        const dx = e.clientX - this.giro.x0;
        this.giro.x0 = e.clientX;
        this.giro.vel = dx * 0.006;
        this.giro.extra += this.giro.vel;
      }
    };
    window.addEventListener('pointermove', this.aoMover, { passive: true });
    this.canvas.addEventListener('pointerdown', (e) => { this.giro.arrastando = true; this.giro.x0 = e.clientX; this.canvas.setPointerCapture(e.pointerId); });
    const soltar = () => { this.giro.arrastando = false; };
    this.canvas.addEventListener('pointerup', soltar);
    this.canvas.addEventListener('pointercancel', soltar);
    this.observador = new IntersectionObserver((es) => { this.visivel = es[0].isIntersecting; }, { threshold: 0 });
    this.observador.observe(this.canvas);
  }

  pularParaFim() {
    this.inicio = performance.now() - (this.fimTinta + this.inicioTinta + 1) * 1000;
  }

  replay() {
    this.inicio = performance.now();
    this.alcancou = false;
    this.camada.classList.remove('alcancou');
    this.aoAlcancar(false);
  }

  posicionarRotulos() {
    const anc = this.ancoras();
    const v = new THREE.Vector3();
    const tempo = this.uniforms.uTempo.value, tinta = this.uniforms.uTinta.value;
    for (const r of this.rotulos) {
      const p = anc[r.ancora];
      if (!p || !r.el) continue;
      v.copy(p).applyMatrix4(this.grupo.matrixWorld).project(this.camera);
      const x = (v.x * 0.5 + 0.5) * this.w, y = (-v.y * 0.5 + 0.5) * this.h;
      r.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      if (r.ancora === 'familia') {                // keep the ribbon inside the stage, the thread follows it
        const caixa = r.texto || (r.texto = r.el.querySelector('.faixa-texto'));
        const fio = r.fio || (r.fio = r.el.querySelector('.faixa-fio path'));
        const sobra = Math.min(0, this.w - Math.max(64, this.w * 0.05) - (x + 86 + caixa.offsetWidth));
        caixa.style.marginLeft = `${sobra.toFixed(0)}px`;
        const tx = 86 + sobra + Math.min(28, caixa.offsetWidth * 0.2), ty = 48;
        fio.setAttribute('d', `M0 0 C ${(tx * 0.25).toFixed(1)} ${(-ty * 0.6).toFixed(1)}, ${(tx * 0.6).toFixed(1)} ${(-ty * 0.95).toFixed(1)}, ${tx.toFixed(1)} ${-ty}`);
      }
      const pronto = r.quando === 'tinta' ? tinta > (r.atraso || 0) : tempo > (r.atraso || 0);
      r.el.classList.toggle('visivel', pronto);
    }
  }

  loop(agora) {
    requestAnimationFrame(this.loop);
    if (!this.visivel) return;
    const t = (agora - this.inicio) / 1000;
    const rel = (agora - this.relogio0) / 1000;
    const u = this.uniforms;
    u.uTempo.value = t;
    u.uTinta.value = t - this.inicioTinta;
    u.uRelogio.value = rel;
    u.uPulso.value = 0.5 + 0.5 * Math.sin(rel * 3.2);
    u.uChao.value = Math.min(1, t / 0.8);

    if (!this.alcancou && u.uTinta.value > this.fimTinta * 0.85) {
      this.alcancou = true;
      this.camada.classList.add('alcancou');
      this.aoAlcancar(true);
    }

    // gentle sway of the view, the visitor's pointer, and a drag to turn the tree
    this.mouse.x += (this.mouse.alvoX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.alvoY - this.mouse.y) * 0.05;
    if (!this.giro.arrastando) { this.giro.vel *= 0.94; this.giro.extra += this.giro.vel; }
    const balanco = this.reduzido ? 0 : 0.26 * Math.sin(rel * 0.11);
    this.grupo.rotation.y = balanco + this.mouse.x * (this.reduzido ? 0 : 0.22) + this.giro.extra;
    const elev = 0.1 + (this.reduzido ? 0 : this.mouse.y * 0.04);
    this.camera.position.set(0, this.alvoY + Math.sin(elev) * this.dist, Math.cos(elev) * this.dist);
    this.camera.lookAt(0, this.alvoY, 0);
    this.grupo.updateMatrixWorld();
    this.renderer.render(this.cena, this.camera);
    this.posicionarRotulos();
  }
}
