/* =====================================================================
   CONFIG — edita aquí tus datos. Todo lo demás se genera solo.
   ===================================================================== */
const CONFIG = {
  name:   'LEONEL',
  script: 'automatizo y protejo',
  photo:  'img/foto-cut.png',                 // tu foto SIN fondo (PNG transparente)
  card: { name: 'Richard Leonel<br>Condori Calapuja', role: 'CIBERSEGURIDAD // AUTOMATIZACIÓN',
    rows: [['Enfoque', 'Seguridad · Datos · IA'],
           ['Código', 'Python · Bash · SQL'], ['Sistemas', 'Linux · Windows']] },
  about: {
    title: 'Automatizo tareas y protejo sistemas.',
    text:  'Soy Leonel, estudiante de tecnología. Trabajo con ciberseguridad, automatización, bases de datos e inteligencia artificial.',
    rows: [['Código', 'Python, Bash, PowerShell, SQL'], ['Bases de datos', 'SQL Server, MongoDB'],
           ['Automatización', 'n8n, Python'], ['Sistemas', 'Kali Linux, Windows']],
  },
  // Una entrada por pantalla de la laptop, en el mismo orden que los .scene del HTML
  cases: [
    { title:'Ciberseguridad', tools:'Kali Linux, Nmap, Bash', shows:'Un ataque y su bloqueo',
      text:'Reviso equipos en entornos autorizados, encuentro lo que está expuesto y propongo cómo cerrarlo.' },
    { title:'Automatización', tools:'Python, PowerShell, n8n', shows:'Flujo contra correos falsos',
      text:'Conecto herramientas para que las tareas repetitivas se hagan solas, de principio a fin.' },
    { title:'Bases de datos', tools:'SQL Server, MongoDB', shows:'Alertas por equipo',
      text:'Ordeno la información y la consulto para responder preguntas concretas.' },
    { title:'Inteligencia artificial', tools:'Claude, agentes, Python', shows:'Alerta de inundaciones',
      text:'Dirijo agentes de IA para levantar proyectos grandes: ellos investigan, programan y prueban; yo defino el rumbo y apruebo.' },
  ],
};

/* ---------- assets ---------- */

/* ---------- helpers ---------- */
document.documentElement.classList.add('js');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const T = ms => RM ? 0 : ms;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, T(ms)));
const OUT = 'cubic-bezier(.16,1,.3,1)', IN = 'cubic-bezier(.6,0,.9,.4)', IO = 'cubic-bezier(.7,0,.2,1)';
/* every element owns ONE scripted animation: starting a new one replaces the old */
const live = new WeakMap();
function play(el, kf, duration, delay = 0, easing = OUT) {
  const a = el.animate(kf, { duration: T(duration), delay: T(delay), easing, fill: 'both' });
  live.get(el)?.cancel(); live.set(el, a);
  return a.finished.catch(() => {});
}
const isMob = () => innerWidth <= 820;
const body = document.body, frame = $('#frame'), lap = $('#lap'), lapBody = $('#lapBody'), person = $('#person'),
      screenEl = $('#screen'), panel = $('#panel'), panelWrap = $('#panelWrap'), about = $('#about');
let mode = 'hero', busy = false, cur = 0;

/* ---------- content ---------- */
const fill = (k, v) => $$(`[data-k="${k}"]`).forEach(e => e.textContent = v);
const rowsHTML = r => r.map(([l, v]) => `<div class="row"><span>${l}</span><b>${v}</b></div>`).join('');
fill('name', CONFIG.name); fill('script', CONFIG.script); fill('role', CONFIG.card.role);
$('#cardName').innerHTML = CONFIG.card.name;
$('#cardRows').innerHTML = rowsHTML(CONFIG.card.rows);
$('#abTitle').textContent = CONFIG.about.title; $('#abText').textContent = CONFIG.about.text; $('#abRows').innerHTML = rowsHTML(CONFIG.about.rows);
$$('.hook').forEach(e => e.src = 'img/gancho.webp');
$('#caseplate').src = 'img/laptop.webp';
$('.card .ph').style.backgroundImage = `url("${CONFIG.photo}"), linear-gradient(#8a8a93, #d8d8de)`;
/* tejido de fibra de carbono (sarga 2×2): cada hilo lleva su propio brillo */
{
  const c = document.createElement('canvas'), k = 16, g = c.getContext('2d'); c.width = c.height = k * 4;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const up = (x + y) % 4 < 2, X = x * k, Y = y * k, l = up ? g.createLinearGradient(X, 0, X + k, 0) : g.createLinearGradient(0, Y, 0, Y + k);
    [[0, 8], [.45, up ? 66 : 48], [1, 10]].forEach(([o, v]) => l.addColorStop(o, `rgb(${v},${v},${v + 3})`));
    g.fillStyle = l; g.fillRect(X, Y, k, k);
    g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 2; i < k; i += 4) up ? g.fillRect(X + i, Y, 1, k) : g.fillRect(X, Y + i, k, 1);
  }
  $('.card').style.background = `linear-gradient(180deg, rgba(8,8,10,.1), rgba(8,8,10,.5)), url(${c.toDataURL()}) 0 0/32px 32px`;
}
person.src = CONFIG.photo;
const mClone = $('#badge').cloneNode(true); mClone.removeAttribute('id'); mClone.setAttribute('aria-hidden', 'true');
$('#mBadge').append(mClone);

/* wordmark: one <text> per letter so each can rise on its own, stretched to full width */
function buildWordmarks() {
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '900 278px "Figtree"';
  const track = -6; let x = 0;
  const L = [...CONFIG.name].map(c => { const o = { c, x }; x += ctx.measureText(c).width + track; return o; });
  const first = ctx.measureText(CONFIG.name[0]).actualBoundingBoxLeft, k = 1424 / (x - track - 24);
  $$('.wm').forEach((svg, i) => {
    svg.setAttribute('viewBox', '0 14 1440 206'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `<defs><linearGradient id="wg${i}" gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="0" y2="216">
      <stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#f4f4f6"/><stop offset="1" stop-color="#e2e2e8" stop-opacity=".85"/></linearGradient></defs>
      <g transform="translate(${8 + (first - 0) * k} 0) scale(${k} 1)">` +
      L.map(l => `<text x="${l.x}" y="214" fill="url(#wg${i})">${l.c}</text>`).join('') + '</g>';
  });
}

/* ---------- pantallas animadas ---------- */
const scenes = $$('.scene');
const FX = {
  in:   [[{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0px)' }], 320],
  pop:  [[{ opacity: 0, transform: 'scale(1.2)' }, { opacity: 1, transform: 'scale(1)' }], 420],
  grow: [[{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 800],
  load: [[{ transform: 'scaleX(0)' }, { transform: 'scaleX(.55)', offset: .45 }, { transform: 'scaleX(.7)', offset: .7 }, { transform: 'scaleX(1)' }], 2400],
  type: [[{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], 0],
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* 2 · flujo: cables, sobres que viajan y cámara. Todo sale del segundo t */
const drawFlujo = (() => {
  const g = $('.flujo canvas').getContext('2d'), caja = $('#flujo'), nodos = [0, 1, 2, 3, 4, 5, 6].map(i => $('#n' + i));
  // [desde, hasta, empieza, color, sobres]
  const cables = [[0, 1, 1.2, '#ffb800', 2], [1, 2, 3, '#9b5cff', 2], [2, 3, 5.2, '#1e90ff', 3], [2, 4, 5.2, '#ff3b30', 2], [2, 5, 5.2, '#00b8f0', 3], [3, 6, 7.4, '#12c971', 3], [4, 6, 7.4, '#12c971', 2], [5, 6, 7.4, '#12c971', 3]];
  const activo = [[.3, 1.9], [1.9, 3.8], [3.8, 5.9], [6, 7.8], [6, 7.8], [6, 7.8], [8.2, 9.3]];   // cuándo trabaja cada nodo
  const pos = [[48, 148], [224, 148], [400, 148], [588, 14], [588, 148], [588, 282], [764, 148]];
  const camara = [[0, 150, 200, 1.75], [1.5, 170, 200, 1.75], [2.6, 290, 200, 1.75], [4.4, 440, 200, 1.65], [6, 600, 205, 1], [8, 600, 205, 1], [9.4, 447, 205, 1], [99, 447, 205, 1]];
  const suave = f => f * f * (3 - 2 * f);
  const punto = ([a, b], f) => { const x0 = pos[a][0] + 84, y0 = pos[a][1] + 42, x1 = pos[b][0], y1 = pos[b][1] + 42, m = (x0 + x1) / 2, u = 1 - f;
    return [u * u * u * x0 + 3 * u * u * f * m + 3 * u * f * f * m + f * f * f * x1, u * u * u * y0 + 3 * u * u * f * y0 + 3 * u * f * f * y1 + f * f * f * y1]; };
  const linea = (c, a, b) => { g.beginPath(); for (let i = 0; i <= 28; i++) g.lineTo(...punto(c, a + (b - a) * i / 28)); g.stroke(); };
  return t => {
    let i = 0; while (t >= camara[i + 1][0]) i++;
    const [A, B] = [camara[i], camara[i + 1]], k = suave(clamp((t - A[0]) / (B[0] - A[0]))), m = j => A[j] + (B[j] - A[j]) * k, z = m(3);
    caja.style.transform = `translate(${clamp(447 - m(1) * z, 894 - 894 * z, 0)}px,${clamp(205 - m(2) * z, 410 - 410 * z, 0)}px) scale(${z})`;
    nodos.forEach((n, j) => { n.classList.toggle('act', t >= activo[j][0] && t < activo[j][1]); n.classList.toggle('ok', t >= activo[j][1]); });
    const fin = t >= 9.3; $('#fEstado').textContent = fin ? 'Completado' : 'En marcha'; $('#fEstado').classList.toggle('listo', fin);
    g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 894, 410); g.lineCap = 'round';
    for (const c of cables) {
      const [, , ini, col, n] = c, av = clamp((t - ini) / .7);
      g.lineWidth = 5; g.strokeStyle = '#3a4156'; linea(c, 0, 1);
      if (!av) continue;
      g.shadowColor = col; g.shadowBlur = 22; g.strokeStyle = col; g.lineWidth = 4; linea(c, 0, av); g.shadowBlur = 0;
      for (let q = 0; q < n; q++) {                       // sobres con estela
        const f = (t - ini) * .75 - q / n; if (f < 0) continue; const p = f % 1;
        g.strokeStyle = '#fff'; g.lineWidth = 3.5; g.globalAlpha = .65; linea(c, Math.max(0, p - .14), p); g.globalAlpha = 1;
        const [x, y] = punto(c, p); g.fillStyle = '#fff'; g.shadowColor = col; g.shadowBlur = 16; g.beginPath(); g.roundRect(x - 10, y - 7, 20, 14, 2.5); g.fill(); g.shadowBlur = 0;
        g.strokeStyle = col; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 8, y - 5); g.lineTo(x, y + 1.5); g.lineTo(x + 8, y - 5); g.stroke();
      }
    }
    for (const [x, y] of pos) for (const dx of [0, 84]) { g.fillStyle = '#dfe5f3'; g.beginPath(); g.arc(x + dx, y + 42, 6, 0, 7); g.fill(); }
  };
})();
/* 4 · casas en riesgo: [segundo del video, casas alcanzadas por el agua] */
const CASAS = [[7.16, 0], [7.46, 20], [7.9, 39], [8.42, 59], [9.1, 78], [10, 98]];
const drawCasas = t => { let i = 0; while (i < CASAS.length - 2 && t >= CASAS[i + 1][0]) i++;
  const [a, b] = [CASAS[i], CASAS[i + 1]]; $('#nCasas').textContent = Math.round(a[1] + (b[1] - a[1]) * clamp((t - a[0]) / (b[0] - a[0]))); };
const DRAW = [null, drawFlujo, null, drawCasas];

let loop = 0, raf4 = 0;
const videos = scenes.map(s => s.querySelector('video'));
function stopScenes() { clearTimeout(loop); cancelAnimationFrame(raf4); videos.forEach(v => v?.pause()); }
const cargar = i => { const v = videos[i]; if (v && v.preload === 'none') { v.preload = 'auto'; v.load(); } };   // cada video se descarga recién cuando se va a necesitar
/* el video manda: textos y contadores se colocan en el segundo exacto en que va el video.
   Si el navegador no puede reproducirlo, queda la imagen fija y se usa un reloj normal. */
function startVideo(i, v, anims, draw) {
  const t0 = performance.now(), len = +scenes[i].dataset.loop / 1000; let reloj = false, ultimo = -1, visto = t0;
  anims.forEach(a => a.pause()); v.currentTime = 0;
  v.play().catch(e => { if (e.name !== 'AbortError') reloj = true; });
  const tick = () => {
    const t = reloj || v.error ? (performance.now() - t0) / 1000 : v.currentTime;
    if (v.ended || t >= len) return start(i);
    const ya = performance.now();                          // vigilancia: si el video se queda detenido, lo reactiva
    if (t !== ultimo) { ultimo = t; visto = ya; }
    else if (ya - visto > 4000 && v.readyState && !document.hidden) { visto = ya; v.currentTime = t + .05; v.play().catch(() => {}); }
    anims.forEach(a => a.currentTime = t * 1000); draw?.(t);
    raf4 = requestAnimationFrame(tick);
  };
  tick();
}
function start(i) {
  stopScenes();
  const sc = scenes[i], len = +sc.dataset.loop, vid = videos[i], lead = vid ? 0 : 450;
  lap.dataset.scene = i;
  cargar(i); cargar(i + 1);
  sc.querySelectorAll('[data-a]').forEach(el => {
    const n = el.textContent.length, [kf, d] = FX[el.dataset.a], ini = +el.dataset.d, fin = +el.dataset.h;
    if (fin) { const k = 300 / (fin - ini);                 // texto que entra y luego se va
      play(el, [{ opacity: 0 }, { opacity: 1, offset: k }, { opacity: 1, offset: 1 - k }, { opacity: 0 }], fin - ini, ini, 'linear'); return; }
    play(el, kf, d || n * 25, lead + +el.dataset.d, el.dataset.a === 'type' ? `steps(${n})` : el.dataset.a === 'load' ? 'linear' : OUT);
  });
  const draw = DRAW[i];
  if (RM) { if (vid) vid.currentTime = +vid.dataset.foto; draw?.(vid ? +vid.dataset.foto : len / 1000); return; }   // sin movimiento: una sola imagen
  if (vid) return startVideo(i, vid, [...sc.querySelectorAll('[data-a]')].map(el => live.get(el)), draw);
  if (draw) { const t0 = performance.now() + lead; let last = 0;
    const tick = now => { if (now - last > 30) { last = now; draw(Math.max(0, (now - t0) / 1000)); } raf4 = requestAnimationFrame(tick); };
    draw(0); raf4 = requestAnimationFrame(tick); }
  loop = setTimeout(() => start(i), len);
}
function fillCase(i) {
  const c = CONFIG.cases[i], p = x => String(x).padStart(2, '0');
  $('#pChip').textContent = 'Simulación';
  $('#pNum').textContent = p(i + 1) + '/' + p(CONFIG.cases.length);
  $('#pTitle').textContent = c.title; $('#pText').textContent = c.text;
  $('#pRows').innerHTML = rowsHTML([['Herramientas', c.tools], ['En pantalla', c.shows]]);
  $('#prevL').textContent = i ? 'Anterior' : 'Inicio';
}
fillCase(0);

/* ---------- geometry: hero frame and laptop are placed independently ---------- */
function layout() {
  const W = innerWidth, H = innerHeight, mob = isMob(), u = Math.max(.82, Math.min(W / 1440, H / 900));
  let s, x, y;
  if (mob) { s = Math.min(W / 480, .74 * H / 810); x = W / 2 - 720 * s; y = H - 810 * s; }
  else { s = Math.max(W / 1440, H / 810); x = (W - 1440 * s) / 2; y = 0; }
  frame.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  const vl = Math.max(0, -x / s), vr = Math.min(1440, (W - x) / s), vb = Math.min(810, (H - y) / s), pad = 26 * u / s;
  frame.style.setProperty('--vl', vl + 'px'); frame.style.setProperty('--vb', vb + 'px');
  if (!mob) {
    const wm = $('.frame .wm'), top = 62 * u / s;
    wm.style.left = vl + pad + 'px'; wm.style.width = vr - vl - 2 * pad + 'px'; wm.style.top = top + 'px';
    const sl = vl + pad + 30, fs = Math.max(44, Math.min(76, 76 * (570 - sl) / 560));   // stop before the face
    $('.frame .script').style.cssText = `left:${sl}px;top:${top + 222 + (76 - fs) * .5}px;font-size:${fs}px`;
    $('#badge').style.left = Math.min(968, vr - 36 / s - 435) + 'px';
    $('#badge').style.top = Math.min(-165, vb - 44 / s - 935) + 'px';
  } else document.documentElement.style.setProperty('--mbs', $('#mBadge').offsetWidth / 582);

  /* laptop silhouette in frame units: x 155–1285, y 80–767 */
  let ls, lx, ly;
  if (mob) {
    const top = 64, room = H - top - panel.offsetHeight - 14 - 18;
    ls = Math.min((W - 24) / 1130, Math.max(.18, room / 687));
    lx = W / 2 - 720 * ls; ly = top + Math.max(0, (room - 687 * ls) / 2) - 80 * ls;
  } else {
    const m = 26 * u, area = W - 2 * m - 334 * u - 28 * u, top = 76 * u, room = H - top - 36 * u;
    ls = Math.min(area / 1130, room / 687);
    lx = m + (area - 1130 * ls) / 2 - 155 * ls; ly = top + (room - 687 * ls) / 2 - 80 * ls;
  }
  lap.style.transform = `translate(${lx}px,${ly}px) scale(${ls})`;
}
addEventListener('resize', layout);

/* ---------- hero choreography ---------- */
const NONE = 'translate(0px,0px) scale(1)';
const letters = () => $$('.wm').map(s => [...s.querySelectorAll('text')]);

const lejos = b => b === mClone ? '-165%' : '-105%';   // en celular el carnet cuelga más abajo: sube más para salir
function heroShow(first) {
  $$('.pre').forEach(e => e.classList.remove('pre'));
  const t = first ? 1 : .55;
  letters().forEach(set => set.forEach((l, i) =>
    play(l, [{ transform: 'translateY(215px)' }, { transform: 'translateY(0px)' }], 1100 * (first ? 1 : .8), (120 + i * 75) * t)));
  play(person, first
    ? [{ opacity: 0, transform: 'translate(0px,70px) scale(1.04)', filter: 'blur(0px)' }, { opacity: 1, transform: NONE, filter: 'blur(0px)' }]
    : [{ opacity: 0, transform: 'translate(0px,30px) scale(1.5)', filter: 'blur(12px)' }, { opacity: 1, transform: NONE, filter: 'blur(0px)' }], 1100, 250 * t);
  [$('#badge'), mClone].forEach(b => play(b, [{ opacity: 1, transform: `translateY(${lejos(b)}) rotate(5deg)`, easing: 'cubic-bezier(.3,0,.3,1)' },
    { transform: 'translateY(1.5%) rotate(-2.4deg)', offset: .5, easing: 'ease-in-out' }, { transform: 'translateY(-.4%) rotate(1.1deg)', offset: .76, easing: 'ease-in-out' },
    { opacity: 1, transform: 'translateY(0) rotate(0deg)' }], 1350, 600 * t));
  $$('.script').forEach(s => play(s, [{ opacity: 1, clipPath: 'inset(-20% 100% -20% 0)' }, { opacity: 1, clipPath: 'inset(-20% -5% -20% 0)' }], 850, 1050 * t, 'cubic-bezier(.5,0,.3,1)'));
}
function heroHide() {   // the camera pushes forward: near layers leave fast, far ones slower
  letters().forEach(set => set.forEach((l, i) =>
    play(l, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-215px)' }], 460, Math.abs(i - (set.length - 1) / 2) * 28, IN)));
  $$('.script').forEach(s => play(s, [{ opacity: 1, clipPath: 'inset(-20% -5% -20% 0)' }, { opacity: 1, clipPath: 'inset(-20% -5% -20% 105%)' }], 320, 0, IN));
  [$('#badge'), mClone].forEach(b => play(b, [{ transform: 'translateY(0) rotate(0deg)' }, { transform: `translateY(${lejos(b)}) rotate(-5deg)` }], 520, 0, IN));
  return play(person, [{ opacity: 1, transform: NONE, filter: 'blur(0px)' }, { opacity: 0, transform: 'translate(0px,50px) scale(2)', filter: 'blur(14px)' }], 780, 60, IN);
}

/* ---------- hero ⇄ laptop ---------- */
const LAP_AWAY = 'perspective(1800px) translateY(560px) rotateX(58deg) scale(.62)';
const LAP_HOME = 'perspective(1800px) translateY(0px) rotateX(0deg) scale(1)';
const innerBits = () => [$('#pTitle'), $('#pText'), ...$('#pRows').children];
const bitsIn = (delay, dir = 1) => innerBits().forEach((b, i) =>
  play(b, [{ opacity: 0, transform: `translateX(${26 * dir}px)` }, { opacity: 1, transform: 'translateX(0px)' }], 520, delay + i * 45));

function setMode(m) {
  mode = m; body.classList.toggle('is-case', m === 'case');
  $('#tWork').textContent = m === 'case' ? 'inicio' : 'habilidades';   // en la laptop, el mismo botón regresa
}
async function toCase() {
  if (busy || mode !== 'hero' || !document.documentElement.dataset.in) return;
  busy = true; body.classList.add('busy');
  cur = 0; fillCase(0); layout();
  scenes.forEach(v => { live.get(v)?.cancel(); v.style.visibility = 'hidden'; });
  const v = scenes[0];
  heroHide();
  await wait(380);
  setMode('case'); lap.classList.add('on');
  play(lapBody, [{ opacity: 0, transform: LAP_AWAY }, { opacity: 1, offset: .22 }, { opacity: 1, transform: LAP_HOME }], 1300);
  await wait(420);
  v.style.visibility = 'visible'; start(0);           // the display switches on from its centre line
  play(v, [{ clipPath: 'inset(49.6% 0 49.6% 0)' }, { clipPath: 'inset(0% 0 0% 0)' }], 620, 0, IO);
  panelWrap.classList.add('on');
  play(panel, [{ opacity: 0, transform: isMob() ? 'translateY(60px)' : 'translateX(80px)' }, { opacity: 1, transform: 'translate(0px,0px)' }], 800);
  bitsIn(140);
  await wait(520);
  frame.style.visibility = 'hidden';
  busy = false; body.classList.remove('busy');
}
async function toHero() {
  if (busy || mode !== 'case') return;
  busy = true; body.classList.add('busy');
  play(panel, [{ opacity: 1, transform: 'translate(0px,0px)' }, { opacity: 0, transform: isMob() ? 'translateY(50px)' : 'translateX(60px)' }], 300, 0, IN)
    .then(() => panelWrap.classList.remove('on'));
  const gone = play(lapBody, [{ opacity: 1, transform: LAP_HOME }, { opacity: 1, offset: .55 }, { opacity: 0, transform: LAP_AWAY }], 620, 0, IN);
  await wait(330);
  setMode('hero'); frame.style.visibility = '';
  heroShow(false);
  await gone;
  lap.classList.remove('on'); stopScenes();
  await wait(500);
  busy = false; body.classList.remove('busy');
}

/* ---------- switching cases: the screen slides, the window stays put ---------- */
async function swapTo(n, dir) {
  if (busy || mode !== 'case' || n === cur) return;
  busy = true;
  const old = scenes[cur], v = scenes[n];
  v.style.visibility = 'visible'; v.style.zIndex = 2; old.style.zIndex = 1;
  start(n); cur = n; fillCase(n); layout(); bitsIn(60, dir);
  play(old, [{ transform: 'translateX(0%)', filter: 'brightness(1)' }, { transform: `translateX(${-22 * dir}%)`, filter: 'brightness(.35)' }], 620, 0, IO);
  await play(v, [{ clipPath: 'inset(0)', transform: `translateX(${100 * dir}%)` }, { clipPath: 'inset(0)', transform: 'translateX(0%)' }], 620, 0, IO);
  old.style.visibility = 'hidden'; live.get(old)?.cancel(); v.style.zIndex = '';
  busy = false;
}
const nextCase = () => swapTo((cur + 1) % scenes.length, 1);
const prevCase = () => cur === 0 ? toHero() : swapTo(cur - 1, -1);

/* ---------- pointer: depth parallax + badge swing ---------- */
if (!RM && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let gx = 0, gy = 0, px = 0, py = 0, raf = 0;
  const step = () => {
    px += (gx - px) * .07; py += (gy - py) * .07;
    frame.style.setProperty('--px', px.toFixed(4)); frame.style.setProperty('--py', py.toFixed(4));
    raf = Math.abs(gx - px) + Math.abs(gy - py) > .002 ? requestAnimationFrame(step) : 0;
  };
  addEventListener('pointermove', e => {
    if (mode !== 'hero') return;
    gx = e.clientX / innerWidth * 2 - 1; gy = e.clientY / innerHeight * 2 - 1;
    if (!raf) raf = requestAnimationFrame(step);
  });
}
$$('.hit').forEach(h => h.addEventListener('pointerenter', () => {
  if (RM || busy) return;
  h.closest('.swing').animate([0, -6, 4, -2, 0].map(d => ({ transform: `rotate(${d}deg)` })), { duration: 1500, easing: 'ease-in-out', composite: 'add' });
}));

/* ---------- input (the page never scrolls) ---------- */
const fwd = () => mode === 'hero' ? toCase() : nextCase();
const back = () => mode === 'case' && prevCase();
let lock = 0;
addEventListener('wheel', e => {
  if (about.open) return;
  e.preventDefault();
  if (Math.abs(e.deltaY) < 18 || Date.now() < lock) return;
  lock = Date.now() + 900; e.deltaY > 0 ? fwd() : back();
}, { passive: false });
let tx = 0, ty = 0;
addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
addEventListener('touchmove', e => { if (!about.open) e.preventDefault(); }, { passive: false });
addEventListener('touchend', e => {
  if (about.open) return;
  const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
  if (mode === 'hero') { if (dy < -40) toCase(); }
  else (Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? nextCase() : prevCase();
});
addEventListener('keydown', e => {
  if (about.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ' && e.target.closest('button,a,input')) return;      // let Space press the focused button
  const go = { ArrowDown: fwd, PageDown: fwd, ' ': fwd, ArrowUp: back, PageUp: back,
    ArrowRight: () => mode === 'case' && nextCase(), ArrowLeft: back, Escape: () => toHero() }[e.key];
  if (go) { e.preventDefault(); go(); }
});
$('#logo').onclick = toHero;
$('#tWork').onclick = () => mode === 'hero' ? toCase() : toHero();
$('#next').onclick = screenEl.onclick = nextCase;
$('#prev').onclick = prevCase;
$('#tAbout').onclick = () => { about.showModal();
  about.animate([{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: T(420), easing: OUT }); };
$('#abClose').onclick = () => about.close();
about.onclick = e => { if (e.target === about) about.close(); };

/* ---------- start ---------- */
function begin() {
  if (document.documentElement.dataset.in) return;
  document.documentElement.dataset.in = 1;
  buildWordmarks(); layout();
  const nav = $$('.nav .tag'), hint = $('#hint');
  heroShow(true);
  nav.forEach((t, i) => play(t, [{ opacity: 0, transform: 'translateY(-30px)' }, { opacity: 1, transform: 'translateY(0px)' }], 700, 100 + i * 70));
  play(hint, [{ opacity: 0 }, { opacity: 1 }], 600, 1900);
  setTimeout(() => cargar(0), T(1500));
  // enlaces que llegan desde las otras páginas: index.html#habilidades e index.html#sobre-mi
  if (location.hash === '#habilidades') setTimeout(toCase, T(900));
  if (location.hash === '#sobre-mi') setTimeout(() => $('#tAbout').click(), T(900));
}
layout();
const fonts = Promise.all([document.fonts.load('900 278px "Figtree"'), document.fonts.load('76px "Caveat Brush"')]).catch(() => {});
Promise.race([Promise.all([fonts, person.decode().catch(() => {})]), new Promise(r => setTimeout(r, 2500))]).then(begin);
fonts.then(() => { if (document.documentElement.dataset.in) buildWordmarks(); });
