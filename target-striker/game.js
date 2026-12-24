(function () {
'use strict';

/* =====================================================================
   TARGET STRIKER  -  penalty game with a moving target in the goal
   Modes: Single player, 2 players (same device), Online match
   ===================================================================== */

/* ---------- Bridge (stub only used when opened outside Playgama) ---------- */
function makeStub() {
  const mem = {};
  const noop = function () {};
  return {
    __stub: true,
    EVENT_NAME: {},
    initialize: function () { return Promise.resolve(); },
    setGameLoadingProgress: noop,
    platform: { id: 'mock', language: (navigator.language || 'en').slice(0, 2), isAudioEnabled: true, sendMessage: noop, on: noop },
    storage: {
      get: function (keys) { return Promise.resolve(keys.map(function (k) { return k in mem ? mem[k] : null; })); },
      set: function (keys, vals) { keys.forEach(function (k, i) { mem[k] = vals[i]; }); return Promise.resolve(); }
    },
    advertisement: { isInterstitialSupported: false, showInterstitial: noop },
    leaderboards: { type: 'not_available' },
    multiplayer: { isSupported: false },
    device: { type: 'desktop' }
  };
}
const B = window.bridge || makeStub();
function pm(name) { try { B.platform.sendMessage(name); } catch (e) {} }

/* ---------- Localization ---------- */
const I18N = {
  en: {
    title: 'TARGET STRIKER', tag: 'Hit the moving target!', single: 'Single Player', two: '2 Players', online: 'Online Match',
    howto: 'How to Play', best: 'Best', score: 'Score', goals: 'Goals', rival: 'Rival', you: 'You', p1: 'Player 1', p2: 'Player 2',
    again: 'Play Again', menu: 'Menu', resume: 'Resume', paused: 'Paused', ready2: 'Get ready!', start: 'Start', over: 'GAME OVER',
    newbest: 'New best!', win: 'YOU WIN!', lose: 'YOU LOSE', draw: 'DRAW', p1wins: 'PLAYER 1 WINS!', p2wins: 'PLAYER 2 WINS!',
    goal: 'GOAL!', perfect: 'PERFECT!', wide: 'WIDE!', saved: 'SAVED!', missed: 'MISSED!', post: 'POST!',
    find: 'Finding a player...', findsub: 'Players from all over the world', cancel: 'Cancel',
    botmsg: 'Nobody free right now. Facing a rival bot!', waitopp: 'Waiting for rival to finish...', oppleft: 'Rival left the match',
    leave: 'Leave', lb: 'Leaderboard', close: 'Close', loading: 'Loading...', empty: 'No scores yet',
    tut_title: 'How to Play', tut_touch: 'Drag to aim, release to shoot.', tut_mouse: 'Move the mouse to aim, click to shoot.',
    tut_goal: 'Hit the moving target to score.', tut_lives: '3 misses and the match ends. Your score stays!',
    tut_hard: 'Every goal makes it harder.', go: "Let's go!", beat: 'Score to beat', botname: 'Rival (bot)', combo: 'Combo'
  },
  es: {
    title: 'TARGET STRIKER', tag: '¡Acierta al objetivo móvil!', single: 'Un jugador', two: '2 jugadores', online: 'Partida online',
    howto: 'Cómo jugar', best: 'Mejor', score: 'Puntos', goals: 'Goles', rival: 'Rival', you: 'Tú', p1: 'Jugador 1', p2: 'Jugador 2',
    again: 'Jugar de nuevo', menu: 'Menú', resume: 'Seguir', paused: 'Pausa', ready2: '¡Prepárate!', start: 'Empezar', over: 'FIN DEL JUEGO',
    newbest: '¡Nuevo récord!', win: '¡GANAS!', lose: 'PIERDES', draw: 'EMPATE', p1wins: '¡GANA EL JUGADOR 1!', p2wins: '¡GANA EL JUGADOR 2!',
    goal: '¡GOL!', perfect: '¡PERFECTO!', wide: '¡FUERA!', saved: '¡PARADA!', missed: '¡FALLO!', post: '¡POSTE!',
    find: 'Buscando jugador...', findsub: 'Jugadores de todo el mundo', cancel: 'Cancelar',
    botmsg: 'Nadie libre ahora. ¡Te enfrentas a un bot!', waitopp: 'Esperando al rival...', oppleft: 'El rival se ha ido',
    leave: 'Salir', lb: 'Clasificación', close: 'Cerrar', loading: 'Cargando...', empty: 'Aún no hay puntuaciones',
    tut_title: 'Cómo jugar', tut_touch: 'Arrastra para apuntar y suelta para tirar.', tut_mouse: 'Mueve el ratón para apuntar y haz clic para tirar.',
    tut_goal: 'Acierta al objetivo móvil para puntuar.', tut_lives: 'Con 3 fallos termina la partida. ¡Tus puntos se quedan!',
    tut_hard: 'Cada gol lo hace más difícil.', go: '¡Vamos!', beat: 'Puntos a superar', botname: 'Rival (bot)', combo: 'Combo'
  },
  pt: {
    title: 'TARGET STRIKER', tag: 'Acerte o alvo em movimento!', single: 'Um jogador', two: '2 jogadores', online: 'Partida online',
    howto: 'Como jogar', best: 'Melhor', score: 'Pontos', goals: 'Gols', rival: 'Rival', you: 'Você', p1: 'Jogador 1', p2: 'Jogador 2',
    again: 'Jogar de novo', menu: 'Menu', resume: 'Continuar', paused: 'Pausado', ready2: 'Prepare-se!', start: 'Começar', over: 'FIM DE JOGO',
    newbest: 'Novo recorde!', win: 'VOCÊ VENCEU!', lose: 'VOCÊ PERDEU', draw: 'EMPATE', p1wins: 'JOGADOR 1 VENCE!', p2wins: 'JOGADOR 2 VENCE!',
    goal: 'GOL!', perfect: 'PERFEITO!', wide: 'PARA FORA!', saved: 'DEFENDEU!', missed: 'ERROU!', post: 'NA TRAVE!',
    find: 'Procurando jogador...', findsub: 'Jogadores do mundo todo', cancel: 'Cancelar',
    botmsg: 'Ninguém livre agora. Enfrente um bot!', waitopp: 'Esperando o rival terminar...', oppleft: 'O rival saiu da partida',
    leave: 'Sair', lb: 'Ranking', close: 'Fechar', loading: 'Carregando...', empty: 'Ainda sem pontuações',
    tut_title: 'Como jogar', tut_touch: 'Arraste para mirar e solte para chutar.', tut_mouse: 'Mova o mouse para mirar e clique para chutar.',
    tut_goal: 'Acerte o alvo em movimento para pontuar.', tut_lives: '3 erros e a partida acaba. Sua pontuação fica!',
    tut_hard: 'Cada gol deixa mais difícil.', go: 'Vamos!', beat: 'Pontos a superar', botname: 'Rival (bot)', combo: 'Combo'
  },
  ru: {
    title: 'TARGET STRIKER', tag: 'Попади в движущуюся цель!', single: 'Один игрок', two: '2 игрока', online: 'Онлайн-матч',
    howto: 'Как играть', best: 'Рекорд', score: 'Очки', goals: 'Голы', rival: 'Соперник', you: 'Вы', p1: 'Игрок 1', p2: 'Игрок 2',
    again: 'Играть снова', menu: 'Меню', resume: 'Продолжить', paused: 'Пауза', ready2: 'Приготовьтесь!', start: 'Старт', over: 'ИГРА ОКОНЧЕНА',
    newbest: 'Новый рекорд!', win: 'ПОБЕДА!', lose: 'ПОРАЖЕНИЕ', draw: 'НИЧЬЯ', p1wins: 'ПОБЕДИЛ ИГРОК 1!', p2wins: 'ПОБЕДИЛ ИГРОК 2!',
    goal: 'ГОЛ!', perfect: 'ИДЕАЛЬНО!', wide: 'МИМО!', saved: 'СЕЙВ!', missed: 'ПРОМАХ!', post: 'ШТАНГА!',
    find: 'Поиск игрока...', findsub: 'Игроки со всего мира', cancel: 'Отмена',
    botmsg: 'Сейчас нет свободных игроков. Играем с ботом!', waitopp: 'Ждём соперника...', oppleft: 'Соперник вышел',
    leave: 'Выйти', lb: 'Рейтинг', close: 'Закрыть', loading: 'Загрузка...', empty: 'Пока нет результатов',
    tut_title: 'Как играть', tut_touch: 'Тяни, чтобы целиться, отпусти для удара.', tut_mouse: 'Двигай мышь, чтобы целиться, кликни для удара.',
    tut_goal: 'Попади в движущуюся цель, чтобы набрать очки.', tut_lives: '3 промаха — и матч окончен. Очки сохраняются!',
    tut_hard: 'С каждым голом сложнее.', go: 'Поехали!', beat: 'Нужно побить', botname: 'Соперник (бот)', combo: 'Комбо'
  },
  tr: {
    title: 'TARGET STRIKER', tag: 'Hareketli hedefi vur!', single: 'Tek Oyuncu', two: '2 Oyuncu', online: 'Online Maç',
    howto: 'Nasıl Oynanır', best: 'En iyi', score: 'Skor', goals: 'Gol', rival: 'Rakip', you: 'Sen', p1: 'Oyuncu 1', p2: 'Oyuncu 2',
    again: 'Tekrar Oyna', menu: 'Menü', resume: 'Devam', paused: 'Duraklatıldı', ready2: 'Hazır ol!', start: 'Başla', over: 'OYUN BİTTİ',
    newbest: 'Yeni rekor!', win: 'KAZANDIN!', lose: 'KAYBETTİN', draw: 'BERABERE', p1wins: 'OYUNCU 1 KAZANDI!', p2wins: 'OYUNCU 2 KAZANDI!',
    goal: 'GOL!', perfect: 'MÜKEMMEL!', wide: 'DIŞARI!', saved: 'KURTARDI!', missed: 'ISKA!', post: 'DİREK!',
    find: 'Oyuncu aranıyor...', findsub: 'Dünyanın her yerinden oyuncular', cancel: 'İptal',
    botmsg: 'Şu an boşta kimse yok. Bota karşı oynuyorsun!', waitopp: 'Rakip bekleniyor...', oppleft: 'Rakip maçtan ayrıldı',
    leave: 'Ayrıl', lb: 'Sıralama', close: 'Kapat', loading: 'Yükleniyor...', empty: 'Henüz skor yok',
    tut_title: 'Nasıl Oynanır', tut_touch: 'Nişan için sürükle, şutlamak için bırak.', tut_mouse: 'Nişan için fareyi oynat, şut için tıkla.',
    tut_goal: 'Puan için hareketli hedefi vur.', tut_lives: '3 kaçırınca maç biter. Skorun kalır!',
    tut_hard: 'Her gol oyunu zorlaştırır.', go: 'Hadi!', beat: 'Geçilecek skor', botname: 'Rakip (bot)', combo: 'Kombo'
  }
};
let TR = I18N.en;
function t(k) { return TR[k] !== undefined ? TR[k] : I18N.en[k]; }

/* ---------- Helpers ---------- */
const FONT = '"Trebuchet MS","Segoe UI",Roboto,Arial,sans-serif';
const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
const lerp = function (a, b, k) { return a + (b - a) * k; };
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
}

/* ---------- Canvas / layout ---------- */
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
let W = 0, H = 0, dpr = 1, L = {}, bg = null;

function layout() {
  const hudH = clamp(H * 0.1, 44, 70);
  const goalW = clamp(Math.min(W * 0.74, H * 1.0), 180, 900);
  const goalH = goalW * 0.4;
  const goalY = Math.max(hudH + 34, H * 0.22);
  const goalBottom = goalY + goalH;
  const ballR = clamp(goalW * 0.05, 10, 30);
  const ballY = Math.min(H - ballR * 1.6, Math.max(goalBottom + ballR * 2.6, H * 0.84));
  L = { hudH: hudH, goalW: goalW, goalH: goalH, goalX: (W - goalW) / 2, goalY: goalY, goalBottom: goalBottom,
        ballR: ballR, ballX: W / 2, ballY: ballY, post: Math.max(3, goalW * 0.017) };
}

function buildBG() {
  bg = document.createElement('canvas');
  bg.width = Math.round(W * dpr); bg.height = Math.round(H * dpr);
  const g = bg.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const pitchTop = L.goalBottom - L.goalH * 0.16;
  // night sky
  let gr = g.createLinearGradient(0, 0, 0, pitchTop);
  gr.addColorStop(0, '#061224'); gr.addColorStop(1, '#17375f');
  g.fillStyle = gr; g.fillRect(0, 0, W, pitchTop + 2);
  // stands + crowd
  const boardH = Math.max(8, L.goalH * 0.13);
  const standsTop = Math.max(L.hudH * 0.4, pitchTop - L.goalH * 1.55);
  g.fillStyle = '#0c1d38'; g.fillRect(0, standsTop, W, pitchTop - standsTop);
  const r = rng(2024); const step = Math.max(6, L.goalW * 0.022);
  const cols = ['#e8453c', '#f2c14e', '#3fa7d6', '#f5f5f5', '#59c9a5', '#ff8c42', '#9b6bd6'];
  let row = 0;
  for (let y = standsTop + step * 0.7; y < pitchTop - boardH - step * 0.3; y += step * 0.85, row++) {
    for (let x = (row % 2) * step * 0.5; x < W + step; x += step) {
      g.globalAlpha = 0.5 + r() * 0.45;
      g.fillStyle = cols[(r() * cols.length) | 0];
      g.beginPath(); g.arc(x + r() * 2, y, step * 0.3, 0, 6.2832); g.fill();
    }
  }
  g.globalAlpha = 1;
  gr = g.createLinearGradient(0, standsTop, 0, pitchTop);
  gr.addColorStop(0, 'rgba(6,18,36,0.85)'); gr.addColorStop(1, 'rgba(6,18,36,0)');
  g.fillStyle = gr; g.fillRect(0, standsTop, W, pitchTop - standsTop);
  // ad boards (plain colour panels, no brands)
  const bw = Math.max(40, L.goalW * 0.16);
  for (let x = 0, i = 0; x < W; x += bw, i++) {
    g.fillStyle = i % 3 === 0 ? '#12806e' : (i % 3 === 1 ? '#e08a1e' : '#2866b8');
    g.fillRect(x, pitchTop - boardH, bw - 2, boardH);
  }
  // floodlights
  [W * 0.12, W * 0.88].forEach(function (lx) {
    const rg = g.createRadialGradient(lx, standsTop * 0.4, 2, lx, standsTop * 0.4, Math.max(W, H) * 0.35);
    rg.addColorStop(0, 'rgba(255,248,210,0.55)'); rg.addColorStop(1, 'rgba(255,248,210,0)');
    g.fillStyle = rg; g.fillRect(0, 0, W, pitchTop);
  });
  // pitch stripes (perspective)
  const N = 9;
  for (let i = 0; i < N; i++) {
    const y0 = pitchTop + (H - pitchTop) * Math.pow(i / N, 1.7);
    const y1 = pitchTop + (H - pitchTop) * Math.pow((i + 1) / N, 1.7);
    g.fillStyle = i % 2 ? '#2b8a3e' : '#339a49';
    g.fillRect(0, y0, W, y1 - y0 + 1);
  }
  gr = g.createRadialGradient(W / 2, H * 0.6, H * 0.1, W / 2, H * 0.6, Math.max(W, H) * 0.8);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.38)');
  g.fillStyle = gr; g.fillRect(0, pitchTop, W, H - pitchTop);
  // pitch lines
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = Math.max(2, L.goalW * 0.008);
  const gb = L.goalBottom, by = gb + (H - gb) * 0.6;
  g.beginPath(); g.moveTo(0, gb); g.lineTo(W, gb); g.stroke();
  g.beginPath();
  g.moveTo(L.goalX - L.goalW * 0.12, gb); g.lineTo(L.goalX - L.goalW * 0.32, by);
  g.lineTo(L.goalX + L.goalW * 1.32, by); g.lineTo(L.goalX + L.goalW * 1.12, gb); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.beginPath(); g.ellipse(L.ballX, L.ballY + L.ballR * 0.95, L.ballR * 0.5, L.ballR * 0.2, 0, 0, 6.2832); g.fill();
  // goal
  const x = L.goalX, y = L.goalY, w = L.goalW, h = L.goalH, p = L.post;
  g.fillStyle = 'rgba(4,12,24,0.55)'; g.fillRect(x, y, w, h);
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 1;
  const nx = Math.round(w / 14), ny = Math.round(h / 10);
  g.beginPath();
  for (let i = 0; i <= nx; i++) { g.moveTo(x + w * i / nx, y); g.lineTo(x + w * i / nx, y + h); }
  for (let j = 0; j <= ny; j++) { g.moveTo(x, y + h * j / ny); g.lineTo(x + w, y + h * j / ny); }
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.1)';
  g.beginPath();
  for (let i = -ny; i <= nx; i++) { g.moveTo(x + w * i / nx, y); g.lineTo(x + w * i / nx + h, y + h); }
  g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x - p, gb, w + p * 2, p * 1.2);
  g.fillStyle = '#f4f6f8';
  g.fillRect(x - p / 2, y - p / 2, p, h + p / 2);
  g.fillRect(x + w - p / 2, y - p / 2, p, h + p / 2);
  g.fillRect(x - p / 2, y - p / 2, w + p, p);
}

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  W = Math.max(200, window.innerWidth); H = Math.max(200, window.innerHeight);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  layout(); buildBG();
}

/* ---------- Audio (real recorded files go in /audio, see README) ---------- */
const AUD = {};
let platAudio = true, platPaused = false, muted = false, gestured = false;
function audioOn() { return platAudio && !muted && !platPaused && !document.hidden; }
function applyAudio() {
  const m = AUD.music;
  if (!m || !m.ok) return;
  if (audioOn() && gestured) { try { m.a.play().catch(function () {}); } catch (e) {} } else { m.a.pause(); }
}
function sfx(k) {
  const it = AUD[k];
  if (!it || !it.ok || !audioOn()) return;
  try { const n = it.a.cloneNode(); n.volume = it.a.volume; n.play().catch(function () {}); } catch (e) {}
}
function loadAudio() {
  const defs = { music: ['audio/music.mp3', true, 0.35], kick: ['audio/kick.mp3', false, 0.9], goal: ['audio/goal.mp3', false, 0.9],
                 miss: ['audio/miss.mp3', false, 0.8], click: ['audio/click.mp3', false, 0.6], over: ['audio/over.mp3', false, 0.8] };
  Object.keys(defs).forEach(function (k) {
    const d = defs[k]; const a = new Audio(); const it = { a: a, ok: false };
    a.preload = 'auto'; a.loop = d[1]; a.volume = d[2];
    a.addEventListener('canplaythrough', function () { it.ok = true; if (k === 'music') applyAudio(); }, { once: true });
    a.addEventListener('error', function () { it.ok = false; });
    a.src = d[0]; AUD[k] = it;
  });
}

/* ---------- Persistent state (Bridge storage only) ---------- */
const S = { screen: 'menu', t: 0, best: 0, tutSeen: false, findT: 0, matched: false, lb: null, lbState: '' };
function saveData() {
  try { B.storage.set(['ts_best', 'ts_mute', 'ts_tut'], [String(S.best), muted ? '1' : '0', S.tutSeen ? '1' : '0']).catch(function () {}); } catch (e) {}
}

/* ---------- Difficulty ---------- */
function omega(g) { return Math.min(3.6, 1.05 + 0.085 * g); }
function targetR(g) { return L.goalW * Math.max(0.042, 0.15 - 0.0055 * g); }
function patt(seed, idx) {
  const r = rng(seed * 131 + idx * 977 + 11);
  return { ph: r() * 6.2832, ph2: r() * 6.2832, dir: r() < 0.5 ? -1 : 1, kph: r() * 6.2832 };
}
function targetAt(g, tm, P) {
  const w = L.goalW, h = L.goalH, r = targetR(g), om = omega(g) * P.dir;
  let nx = Math.sin(om * tm + P.ph);
  if (g >= 12) nx = 0.7 * nx + 0.3 * Math.sin(2.3 * om * tm + P.ph2);
  let ny = 0;
  if (g >= 5) ny = Math.sin(om * 1.37 * tm + P.ph2) * Math.min(1, (g - 4) / 8);
  const ax = w / 2 - r - w * 0.03;
  const ay = Math.max(0, h / 2 - r - h * 0.06);
  return { x: L.goalX + w / 2 + nx * ax, y: L.goalY + h / 2 + ny * ay, r: r };
}
function keeperAt(g, tm, P) {
  if (g < 8) return null;
  const kw = L.goalW * (g >= 16 ? 0.2 : 0.15), kh = L.goalH * 0.6;
  const x = L.goalX + L.goalW / 2 + Math.sin(omega(g) * 0.55 * tm + P.kph) * (L.goalW / 2 - kw / 2 - L.post);
  return { x: x, w: kw, y: L.goalBottom - kh, h: kh };
}
function multFor(streak) { return Math.min(5, 1 + Math.floor(streak / 3)); }

/* ---------- Game state ---------- */
let G = null;
let O = { score: 0, lives: 3, done: false, bot: false, left: false, g: 0, streak: 0, botT: 1, botRng: null };
let MP = {}, MPok = false, onlineAvail = false;

function newRun() { return { score: 0, goals: 0, lives: 3, streak: 0, shots: 0 }; }
function newGame(mode, seed) {
  return { mode: mode, seed: seed, cur: 0, runs: [newRun(), newRun()], phase: 'ready', t: 0, readyT: 0, P: null,
           shot: null, resT: 0, res: '', rot: 0, aiming: false, aimX: 0, aimY: 0, floaters: [], parts: [],
           shake: 0, flash: 0, paused: false, anim: 0, newBest: false };
}
function begin(mode) {
  sfx('click');
  if (!S.tutSeen) { S.pendingMode = mode; S.screen = 'tut'; return; }
  launch(mode);
}
function launch(mode) {
  if (mode === 'online') { startFind(); return; }
  G = newGame(mode, (Math.random() * 1e9) | 0);
  S.screen = 'play'; spawn(); pm('level_started');
}
function spawn() {
  const run = G.runs[G.cur];
  G.phase = 'ready'; G.t = 0; G.readyT = 0; G.P = patt(G.seed, run.shots); G.aiming = false;
}
function shoot(ax, ay) {
  if (!G || G.phase !== 'ready') return;
  G.runs[G.cur].shots++;
  G.phase = 'fly'; G.aiming = false;
  G.shot = { t: 0, dur: 0.42, fx: L.ballX, fy: L.ballY, tx: ax, ty: ay };
  sfx('kick');
}
function addFloater(txt, x, y, col, sz, life) { G.floaters.push({ txt: txt, x: x, y: y, col: col, sz: sz, life: life || 1.1, max: life || 1.1 }); }
function confetti(x, y) {
  const cols = ['#ffd23f', '#ff4d6d', '#4cc9f0', '#80ed99', '#ffffff', '#ff9f1c'];
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * 6.2832, sp = 120 + Math.random() * 320;
    G.parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 160, life: 1.2 + Math.random() * 0.6,
                   col: cols[(Math.random() * cols.length) | 0], s: 3 + Math.random() * 4, rot: Math.random() * 6 });
  }
}
function resolve() {
  const run = G.runs[G.cur], g = run.goals;
  const tg = targetAt(g, G.t, G.P), kp = keeperAt(g, G.t, G.P);
  const tx = G.shot.tx, ty = G.shot.ty;
  const gx = L.goalX, gw = L.goalW, gy = L.goalY, gb = L.goalBottom, p = L.post;
  let res = 'missed';
  const inGoal = tx >= gx && tx <= gx + gw && ty >= gy && ty <= gb;
  if (!inGoal) {
    const nearPost = (Math.abs(tx - gx) < p * 2 || Math.abs(tx - (gx + gw)) < p * 2) && ty > gy - p * 2 && ty < gb;
    const nearBar = Math.abs(ty - gy) < p * 2 && tx > gx && tx < gx + gw;
    res = (nearPost || nearBar) ? 'post' : 'wide';
  } else if (kp && tx > kp.x - kp.w / 2 && tx < kp.x + kp.w / 2 && ty > kp.y) {
    res = 'saved';
  } else {
    const d = Math.hypot(tx - tg.x, ty - tg.y);
    if (d <= tg.r * 1.08) res = d <= tg.r * 0.36 ? 'perfect' : 'goal';
  }
  G.res = res; G.phase = 'res'; G.resT = 0;
  if (res === 'goal' || res === 'perfect') {
    run.streak++; const m = multFor(run.streak);
    const pts = (res === 'perfect' ? 20 : 10) * m;
    run.score += pts; run.goals++;
    confetti(tx, ty); G.flash = 1;
    addFloater(t(res), L.goalX + L.goalW / 2, L.goalY + L.goalH * 0.5, '#ffd23f', clamp(L.goalW * 0.12, 22, 64), 1.0);
    addFloater('+' + pts + (m > 1 ? '  x' + m : ''), tx, ty - 26, '#ffffff', clamp(L.goalW * 0.06, 16, 30), 1.0);
    sfx('goal');
  } else {
    run.lives--; run.streak = 0; G.shake = 0.4;
    addFloater(t(res), L.goalX + L.goalW / 2, L.goalY + L.goalH * 0.5, '#ff5d6c', clamp(L.goalW * 0.11, 22, 58), 1.0);
    sfx('miss');
  }
  if (G.mode === 'online') mpSend('prog', { s: run.score, l: run.lives, d: run.lives <= 0 ? 1 : 0 });
}
function afterRes() {
  const run = G.runs[G.cur];
  if (run.lives > 0) { spawn(); return; }
  endRun();
}
function endRun() {
  const run = G.runs[G.cur];
  G.phase = 'over'; pm('level_failed'); sfx('over');
  if (G.mode === 'single') {
    if (run.score > S.best) { S.best = run.score; G.newBest = true; }
    saveData(); submitScore(run.score); showResult();
  } else if (G.mode === 'local') {
    if (G.cur === 0) { S.screen = 'handoff'; } else { showResult(); }
  } else {
    // online: wait for the rival if still playing
    if (O.done) showResult();
  }
}
function showResult() {
  S.screen = 'result';
  if (G.mode === 'online') { leaveRoom(); }
  try { if (B.advertisement && B.advertisement.isInterstitialSupported) B.advertisement.showInterstitial('game_over'); } catch (e) {}
}
function submitScore(score) {
  try {
    if (score > 0 && B.leaderboards && B.leaderboards.type && B.leaderboards.type !== 'not_available') {
      B.leaderboards.setScore('main', score).catch(function () {});
    }
  } catch (e) {}
}

/* ---------- Online (Bridge multiplayer, bot fills empty seats) ---------- */
function mpSend(type, data) { try { if (MPok && !O.bot && MP.send) MP.send(type, data); } catch (e) {} }
function leaveRoom() { try { if (MPok && MP.leaveRoom) MP.leaveRoom(); } catch (e) {} }
function startFind() {
  S.screen = 'find'; S.findT = 0; S.matched = false;
  O = { score: 0, lives: 3, done: false, bot: false, left: false, g: 0, streak: 0, botT: 1.5, botRng: null };
  if (MPok) {
    try {
      MP.joinOrCreateRoom({ maxPlayers: 2, filter: { mode: 'duel', v: 1 } }).then(function () {
        if (S.screen !== 'find') { leaveRoom(); return; }
        tryHostStart();
      }).catch(function () { if (S.screen === 'find') S.findT = 99; });
    } catch (e) { S.findT = 99; }
  }
}
function tryHostStart() {
  if (S.screen === 'find' && !S.matched && MP.isHost && MP.players && MP.players.length >= 2) {
    const seed = (Math.random() * 1e9) | 0;
    S.matched = true; MP.send('start', { seed: seed }); beginOnline(seed, false);
  }
}
function beginOnline(seed, bot) {
  O.bot = bot; O.botRng = rng(seed ^ 0x9e3779b9);
  G = newGame('online', seed); S.screen = 'play'; spawn(); pm('level_started');
}
function fallbackBot() {
  leaveRoom(); S.matched = true; beginOnline((Math.random() * 1e9) | 0, true);
  addFloater(t('botmsg'), W / 2, L.hudH + 30, '#ffffff', clamp(W * 0.035, 13, 20), 3);
}
function botTick(dt) {
  if (!O.bot || O.done) return;
  O.botT -= dt;
  if (O.botT > 0) return;
  O.botT = 1.4 + O.botRng() * 1.3;
  const p = Math.max(0.22, 0.88 - 0.032 * O.g);
  if (O.botRng() < p) { O.g++; O.streak++; O.score += (O.botRng() < 0.2 ? 20 : 10) * multFor(O.streak); }
  else { O.lives--; O.streak = 0; if (O.lives <= 0) { O.lives = 0; O.done = true; } }
}
function oppGone() { if (G && G.mode === 'online' && S.screen === 'play' && !O.done) { O.left = true; O.done = true; } }
function setupOnline() {
  try { MP = B.multiplayer || {}; MPok = !!MP.isSupported; } catch (e) { MP = {}; MPok = false; }
  let demo = false;
  try { demo = !MPok && B.platform.id === 'mock'; } catch (e) {}
  onlineAvail = MPok || demo;
  if (!MPok) return;
  try {
    const EV = B.EVENT_NAME;
    MP.on(EV.MULTIPLAYER_PLAYER_JOINED, function () { tryHostStart(); });
    MP.on(EV.MULTIPLAYER_PLAYER_LEFT, function () { oppGone(); });
    MP.on(EV.MULTIPLAYER_ROOM_LEFT, function () { oppGone(); });
    MP.on(EV.MULTIPLAYER_MESSAGE_RECEIVED, function (m) {
      if (!m) return;
      if (m.type === 'start' && S.screen === 'find' && !S.matched && m.data) { S.matched = true; beginOnline(m.data.seed | 0, false); }
      else if (m.type === 'prog' && m.data && G && G.mode === 'online') {
        O.score = m.data.s | 0; O.lives = m.data.l | 0; if (m.data.d) O.done = true;
      }
    });
  } catch (e) {}
}

/* ---------- Input ---------- */
let ptr = { x: 0, y: 0, down: false, hover: false, touch: false };
let pressed = null;
const ui = [];
function hitBtn(x, y) {
  for (let i = ui.length - 1; i >= 0; i--) {
    const b = ui[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
  }
  return null;
}
function setAim(x, y) {
  if (!G) return;
  G.aimX = clamp(x, 0, W); G.aimY = clamp(y - (ptr.touch ? clamp(L.goalH * 0.45, 36, 64) : 0), 0, H);
}
function onDown(e) {
  e.preventDefault();
  gestured = true; applyAudio();
  ptr.touch = e.pointerType !== 'mouse'; ptr.x = e.clientX; ptr.y = e.clientY; ptr.down = true;
  const b = hitBtn(ptr.x, ptr.y);
  if (b) { pressed = b.id; return; }
  if (S.screen === 'play' && G && !G.paused && G.phase === 'ready') { G.aiming = true; setAim(ptr.x, ptr.y); }
}
function onMove(e) {
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.hover = true;
  if (e.pointerType === 'mouse') ptr.touch = false;
  if (S.screen === 'play' && G && G.phase === 'ready' && (G.aiming || !ptr.touch)) setAim(ptr.x, ptr.y);
}
function onUp(e) {
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.down = false;
  if (pressed) {
    const b = hitBtn(ptr.x, ptr.y);
    const id = pressed; pressed = null;
    if (b && b.id === id) b.cb();
    return;
  }
  if (S.screen === 'play' && G && G.aiming && G.phase === 'ready' && !G.paused) {
    setAim(ptr.x, ptr.y); G.aiming = false; shoot(G.aimX, G.aimY);
  }
}
function onCancel() { pressed = null; ptr.down = false; if (G) G.aiming = false; }

/* ---------- Update ---------- */
function frozen() { return platPaused || document.hidden; }
function update(dt) {
  S.t += dt;
  if (frozen()) return;
  if (S.screen === 'find') {
    S.findT += dt;
    const limit = MPok ? 10 : 2.5;
    if (!S.matched && S.findT >= limit) fallbackBot();
  }
  if (S.screen === 'play' && G) updatePlay(dt);
}
function updatePlay(dt) {
  G.anim += dt;
  for (let i = G.parts.length - 1; i >= 0; i--) {
    const p = G.parts[i]; p.life -= dt; p.vy += 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 8;
    if (p.life <= 0) G.parts.splice(i, 1);
  }
  for (let i = G.floaters.length - 1; i >= 0; i--) {
    const f = G.floaters[i]; f.life -= dt; f.y -= 22 * dt;
    if (f.life <= 0) G.floaters.splice(i, 1);
  }
  G.shake = Math.max(0, G.shake - dt); G.flash = Math.max(0, G.flash - dt * 2.2);
  if (G.paused) return;
  if (G.mode === 'online') {
    botTick(dt);
    if (G.phase === 'over' && O.done) showResult();
  }
  if (G.phase === 'ready') { G.t += dt; G.readyT += dt; }
  else if (G.phase === 'fly') { G.t += dt; G.shot.t += dt; G.rot += dt * 14; if (G.shot.t >= G.shot.dur) resolve(); }
  else if (G.phase === 'res') { G.t += dt; G.resT += dt; if (G.resT >= 0.95) afterRes(); }
}

/* ---------- Drawing primitives ---------- */
function text(str, x, y, size, color, align, weight, maxW, stroke) {
  let s = size;
  ctx.font = (weight || '800') + ' ' + s + 'px ' + FONT;
  if (maxW) { const w = ctx.measureText(str).width; if (w > maxW) { s = size * maxW / w; ctx.font = (weight || '800') + ' ' + s + 'px ' + FONT; } }
  ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineWidth = Math.max(2, s * 0.14); ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function button(id, label, cx, cy, w, h, cb, kind) {
  const x = cx - w / 2, y = cy - h / 2;
  ui.push({ id: id, x: x, y: y, w: w, h: h, cb: cb });
  const hot = pressed === id;
  const hover = ptr.hover && !ptr.touch && ptr.x >= x && ptr.x <= x + w && ptr.y >= y && ptr.y <= y + h;
  ctx.save();
  if (hot) { ctx.translate(cx, cy); ctx.scale(0.97, 0.97); ctx.translate(-cx, -cy); }
  rr(ctx, x, y + 3, w, h, h * 0.3); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  const gr = ctx.createLinearGradient(0, y, 0, y + h);
  if (kind === 'alt') { gr.addColorStop(0, hover ? '#3b5f95' : '#2f4f80'); gr.addColorStop(1, '#1e3558'); }
  else { gr.addColorStop(0, hover ? '#5fe07a' : '#46cf63'); gr.addColorStop(1, '#25a047'); }
  rr(ctx, x, y, w, h, h * 0.3); ctx.fillStyle = gr; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
  text(label, cx, cy + 1, h * 0.42, '#ffffff', 'center', '800', w * 0.88);
  ctx.restore();
}
function iconBtn(id, cx, cy, size, cb, draw) {
  const x = cx - size / 2, y = cy - size / 2;
  ui.push({ id: id, x: x - 4, y: y - 4, w: size + 8, h: size + 8, cb: cb });
  ctx.save();
  if (pressed === id) { ctx.translate(cx, cy); ctx.scale(0.93, 0.93); ctx.translate(-cx, -cy); }
  rr(ctx, x, y, size, size, size * 0.28); ctx.fillStyle = 'rgba(14,30,56,0.85)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.stroke();
  draw(cx, cy, size);
  ctx.restore();
}
function drawSoundIcon(cx, cy, s) {
  const k = s * 0.16;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(2, s * 0.06); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - k * 2, cy - k * 0.9); ctx.lineTo(cx - k * 0.8, cy - k * 0.9); ctx.lineTo(cx + k * 0.6, cy - k * 2);
  ctx.lineTo(cx + k * 0.6, cy + k * 2); ctx.lineTo(cx - k * 0.8, cy + k * 0.9); ctx.lineTo(cx - k * 2, cy + k * 0.9); ctx.closePath(); ctx.fill();
  if (!muted) {
    ctx.beginPath(); ctx.arc(cx + k * 0.6, cy, k * 1.6, -0.9, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + k * 0.6, cy, k * 2.6, -0.8, 0.8); ctx.stroke();
  } else {
    ctx.strokeStyle = '#ff5d6c'; ctx.beginPath(); ctx.moveTo(cx + k * 1.2, cy - k * 1.6); ctx.lineTo(cx + k * 3, cy + k * 1.6);
    ctx.moveTo(cx + k * 3, cy - k * 1.6); ctx.lineTo(cx + k * 1.2, cy + k * 1.6); ctx.stroke();
  }
}
function drawPauseIcon(cx, cy, s) {
  ctx.fillStyle = '#fff';
  rr(ctx, cx - s * 0.2, cy - s * 0.26, s * 0.14, s * 0.52, 2); ctx.fill();
  rr(ctx, cx + s * 0.06, cy - s * 0.26, s * 0.14, s * 0.52, 2); ctx.fill();
}
function toggleMute() { muted = !muted; saveData(); applyAudio(); sfx('click'); }
function drawBall(x, y, r, rot, alpha) {
  ctx.save(); ctx.globalAlpha = alpha === undefined ? 1 : alpha;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
  const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#c9d2dc');
  ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = '#1b2330';
  const pent = function (cx, cy, rad, a0) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = a0 + i * 1.2566; const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill();
  };
  pent(x + Math.cos(rot) * r * 0.1, y + Math.sin(rot) * r * 0.1, r * 0.36, rot);
  for (let i = 0; i < 5; i++) { const a = rot + i * 1.2566 + 0.63; pent(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95, r * 0.3, a); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = (alpha === undefined ? 1 : alpha); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(20,30,45,0.6)';
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore();
}
function drawLives(cx, cy, n, r, total) {
  const gap = r * 2.5, x0 = cx - gap * (total - 1) / 2;
  for (let i = 0; i < total; i++) {
    if (i < n) drawBall(x0 + gap * i, cy, r, i, 1);
    else { ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(x0 + gap * i, cy, r, 0, 6.2832); ctx.stroke(); }
  }
}
function drawTarget(tg, tm) {
  const x = tg.x, y = tg.y, r = tg.r, pulse = 1 + Math.sin(tm * 6) * 0.04;
  const rg = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.8);
  rg.addColorStop(0, 'rgba(255,90,90,0.45)'); rg.addColorStop(1, 'rgba(255,90,90,0)');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, 6.2832); ctx.fill();
  const rings = [[1, '#e63946'], [0.72, '#ffffff'], [0.5, '#e63946'], [0.36, '#ffd23f']];
  rings.forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(x, y, r * q[0] * pulse, 0, 6.2832); ctx.fill(); });
  ctx.lineWidth = Math.max(2, r * 0.05); ctx.strokeStyle = 'rgba(20,10,10,0.55)';
  ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, 6.2832); ctx.stroke();
}
function drawKeeper(k) {
  const x = k.x, w = k.w, top = k.y, h = k.h, bot = top + h;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, bot, w * 0.55, h * 0.06, 0, 0, 6.2832); ctx.fill();
  ctx.strokeStyle = '#2b3a67'; ctx.lineWidth = w * 0.16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - w * 0.15, top + h * 0.62); ctx.lineTo(x - w * 0.2, bot); ctx.moveTo(x + w * 0.15, top + h * 0.62); ctx.lineTo(x + w * 0.2, bot); ctx.stroke();
  ctx.strokeStyle = '#ff8a1f'; ctx.lineWidth = w * 0.14;
  ctx.beginPath(); ctx.moveTo(x - w * 0.22, top + h * 0.34); ctx.lineTo(x - w * 0.5, top + h * 0.16); ctx.moveTo(x + w * 0.22, top + h * 0.34); ctx.lineTo(x + w * 0.5, top + h * 0.16); ctx.stroke();
  ctx.fillStyle = '#d7f542';
  ctx.beginPath(); ctx.arc(x - w * 0.52, top + h * 0.14, w * 0.11, 0, 6.2832); ctx.arc(x + w * 0.52, top + h * 0.14, w * 0.11, 0, 6.2832); ctx.fill();
  rr(ctx, x - w * 0.27, top + h * 0.26, w * 0.54, h * 0.4, w * 0.12); ctx.fillStyle = '#ff8a1f'; ctx.fill();
  ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(x, top + h * 0.16, w * 0.2, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#3b2a1e'; ctx.beginPath(); ctx.arc(x, top + h * 0.12, w * 0.2, Math.PI, 6.2832); ctx.fill();
}

/* ---------- Scenes ---------- */
function drawScene(g, tm, P, showKeeper) {
  ctx.drawImage(bg, 0, 0, W, H);
  const tg = targetAt(g, tm, P);
  drawTarget(tg, tm);
  if (showKeeper) { const kp = keeperAt(g, tm, P); if (kp) drawKeeper(kp); }
  return tg;
}
function drawPlay() {
  ctx.save();
  if (G.shake > 0) ctx.translate((Math.random() - 0.5) * G.shake * 18, (Math.random() - 0.5) * G.shake * 18);
  const run = G.runs[G.cur];
  drawScene(run.goals, G.t, G.P, true);
  if (G.flash > 0) { ctx.fillStyle = 'rgba(255,255,200,' + (G.flash * 0.22) + ')'; ctx.fillRect(0, 0, W, H); }
  // ball
  const r0 = L.ballR;
  if (G.phase === 'ready') {
    const s = clamp(G.readyT / 0.3, 0, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(L.ballX, L.ballY + r0 * 0.95, r0 * 0.9 * s, r0 * 0.28 * s, 0, 0, 6.2832); ctx.fill();
    drawBall(L.ballX, L.ballY, r0 * (0.3 + 0.7 * s), 0.3, s);
    const showAim = G.aiming || (!ptr.touch && ptr.hover);
    if (showAim && !G.paused) {
      const ax = G.aimX, ay = G.aimY;
      ctx.setLineDash([6, 8]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.moveTo(L.ballX, L.ballY - r0); ctx.lineTo(ax, ay); ctx.stroke(); ctx.setLineDash([]);
      ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff';
      const cr = r0 * 1.1;
      ctx.beginPath(); ctx.arc(ax, ay, cr, 0, 6.2832); ctx.moveTo(ax - cr * 1.5, ay); ctx.lineTo(ax - cr * 0.5, ay); ctx.moveTo(ax + cr * 0.5, ay); ctx.lineTo(ax + cr * 1.5, ay);
      ctx.moveTo(ax, ay - cr * 1.5); ctx.lineTo(ax, ay - cr * 0.5); ctx.moveTo(ax, ay + cr * 0.5); ctx.lineTo(ax, ay + cr * 1.5); ctx.stroke();
    }
  } else if (G.phase === 'fly') {
    const sh = G.shot, u = clamp(sh.t / sh.dur, 0, 1), e = 1 - Math.pow(1 - u, 1.6);
    const dist = Math.hypot(sh.tx - sh.fx, sh.ty - sh.fy);
    const x = lerp(sh.fx, sh.tx, e), y = lerp(sh.fy, sh.ty, e) - Math.sin(Math.PI * u) * dist * 0.16;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(lerp(sh.fx, sh.tx, e), lerp(sh.fy, L.goalBottom, e) + 6, r0 * 0.6, r0 * 0.18, 0, 0, 6.2832); ctx.fill();
    drawBall(x, y, lerp(r0, r0 * 0.5, e), G.rot, 1);
  } else if (G.phase === 'res') {
    const sh = G.shot, a = 1 - clamp((G.resT - 0.5) / 0.4, 0, 1);
    drawBall(sh.tx, sh.ty, r0 * 0.5, G.rot, a);
  }
  // particles + floaters
  G.parts.forEach(function (p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = clamp(p.life, 0, 1); ctx.fillStyle = p.col;
    ctx.fillRect(-p.s, -p.s * 0.5, p.s * 2, p.s); ctx.restore();
  });
  G.floaters.forEach(function (f) {
    const a = clamp(f.life / f.max * 2, 0, 1); ctx.globalAlpha = a;
    text(f.txt, clamp(f.x, 10, W - 10), f.y, f.sz, f.col, 'center', '900', W * 0.92, 'rgba(10,20,40,0.85)');
    ctx.globalAlpha = 1;
  });
  ctx.restore();
  drawHUD();
}
function drawHUD() {
  const run = G.runs[G.cur], hh = L.hudH, pad = 12;
  ctx.fillStyle = 'rgba(5,12,24,0.6)'; ctx.fillRect(0, 0, W, hh);
  const sz = clamp(hh * 0.46, 16, 30);
  text(t('score').toUpperCase(), pad, hh * 0.27, sz * 0.5, '#9fc3e6', 'left', '700');
  ctx.font = '900 ' + sz + 'px ' + FONT;
  const sw = Math.min(ctx.measureText(String(run.score)).width, W * 0.2);
  text(String(run.score), pad, hh * 0.67, sz, '#ffffff', 'left', '900', W * 0.2);
  const nm = multFor(run.streak + 1);
  if (run.streak >= 2 && nm > 1) text('x' + nm, pad + sw + 6, hh * 0.67, sz * 0.7, '#ffd23f', 'left', '900');
  drawLives(W / 2, hh / 2, run.lives, clamp(hh * 0.15, 6, 10), 3);
  const bs = clamp(hh * 0.62, 32, 44);
  iconBtn('mute', W - pad - bs / 2, hh / 2, bs, toggleMute, drawSoundIcon);
  if (G.mode !== 'online') iconBtn('pause', W - pad - bs * 1.5 - 8, hh / 2, bs, function () { G.paused = true; G.aiming = false; sfx('click'); pm('level_paused'); }, drawPauseIcon);
  // strip above the goal
  const sy = L.goalY - clamp(L.goalH * 0.16, 14, 26), ss = clamp(L.goalW * 0.05, 13, 20);
  if (G.mode === 'online') {
    const label = (O.bot ? t('botname') : t('rival')).toUpperCase() + '  ' + O.score;
    ctx.font = '800 ' + ss + 'px ' + FONT;
    const lw = Math.min(ctx.measureText(label).width, W * 0.6);
    const iw = 3 * ss * 1.2;
    const x0 = W / 2 - (lw + iw + 10) / 2;
    text(label, x0, sy, ss, '#ffffff', 'left', '800', W * 0.6, 'rgba(0,0,0,0.6)');
    drawLives(x0 + lw + 10 + iw / 2, sy, O.lives, ss * 0.38, 3);
  } else {
    const label = (G.mode === 'local' ? t(G.cur === 0 ? 'p1' : 'p2').toUpperCase() + '  -  ' : '') + t('goals').toUpperCase() + ' ' + run.goals;
    text(label, W / 2, sy, ss, '#ffffff', 'center', '800', W * 0.9, 'rgba(0,0,0,0.6)');
  }
  if (G.paused) drawPausePanel();
  else if (G.phase === 'over' && G.mode === 'online') drawWaitOpp();
}

/* ---------- Overlays / screens ---------- */
function dim(a) { ctx.fillStyle = 'rgba(4,10,22,' + a + ')'; ctx.fillRect(0, 0, W, H); }
function card(cx, cy, w, h) {
  rr(ctx, cx - w / 2, cy - h / 2, w, h, Math.min(26, h * 0.12));
  const gr = ctx.createLinearGradient(0, cy - h / 2, 0, cy + h / 2);
  gr.addColorStop(0, 'rgba(24,46,84,0.96)'); gr.addColorStop(1, 'rgba(12,26,50,0.96)');
  ctx.fillStyle = gr; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
}
function sizing() {
  const sc = clamp(Math.min(W / 480, H / 600), 0.55, 1.3);
  return { sc: sc, cw: Math.min(W - 20, 470 * Math.max(sc, 0.85)), bh: clamp(46 * sc, 34, 58) };
}
function goMenu() {
  sfx('click'); leaveRoom(); G = null; S.screen = 'menu'; ctx.setLineDash([]);
}
function drawPausePanel() {
  dim(0.55);
  const z = sizing(), cw = Math.min(z.cw, 360), ch = z.bh * 3.6 + 70 * z.sc;
  card(W / 2, H / 2, cw, ch);
  text(t('paused').toUpperCase(), W / 2, H / 2 - ch / 2 + 38 * z.sc, 34 * z.sc, '#ffffff', 'center', '900', cw * 0.8);
  button('resume', t('resume'), W / 2, H / 2 - z.bh * 0.1, cw * 0.78, z.bh, function () { sfx('click'); G.paused = false; pm('level_resumed'); });
  button('pmenu', t('menu'), W / 2, H / 2 + z.bh * 1.2, cw * 0.78, z.bh, goMenu, 'alt');
}
function drawWaitOpp() {
  dim(0.5);
  const z = sizing(), cw = Math.min(z.cw, 400), ch = z.bh * 2.8 + 120 * z.sc;
  card(W / 2, H / 2, cw, ch);
  text(t('waitopp'), W / 2, H / 2 - ch * 0.26, 22 * z.sc, '#ffffff', 'center', '800', cw * 0.88);
  const dots = '.'.repeat(1 + ((S.t * 2) | 0) % 3);
  text(t('you') + ' ' + G.runs[0].score + '   -   ' + (O.bot ? t('botname') : t('rival')) + ' ' + O.score + dots, W / 2, H / 2, 20 * z.sc, '#ffd23f', 'center', '800', cw * 0.9);
  button('leave', t('leave'), W / 2, H / 2 + ch * 0.28, cw * 0.6, z.bh, goMenu, 'alt');
}
function drawMenu() {
  const idle = patt(7, 1);
  drawScene(3, S.t, idle, false);
  dim(0.45);
  const items = [
    { id: 'single', label: t('single'), cb: function () { begin('single'); }, kind: '' },
    { id: 'two', label: t('two'), cb: function () { begin('local'); }, kind: '' }
  ];
  if (onlineAvail) items.push({ id: 'online', label: t('online'), cb: function () { begin('online'); }, kind: '' });
  items.push({ id: 'howto', label: t('howto'), cb: function () { sfx('click'); S.screen = 'tut'; S.pendingMode = null; }, kind: 'alt' });
  let lbOn = false;
  try { lbOn = B.leaderboards && B.leaderboards.type === 'in_game'; } catch (e) {}
  if (lbOn) items.push({ id: 'lb', label: t('lb'), cb: openLB, kind: 'alt' });
  const n = items.length;
  const titleSz = clamp(Math.min(W * 0.1, H * 0.085), 24, 64);
  const topBlock = titleSz * 2.3 + 14;
  const bh = clamp((H - 24 - topBlock) / (n * 1.28), 28, 58), gap = bh * 0.28, bw = Math.min(W * 0.82, 360);
  const total = topBlock + n * (bh + gap);
  let y = Math.max(8, (H - total) / 2);
  text(t('title'), W / 2, y + titleSz * 0.6, titleSz, '#ffffff', 'center', '900', W * 0.92, '#0b3a6b');
  text(t('tag'), W / 2, y + titleSz * 1.4, titleSz * 0.36, '#ffd23f', 'center', '700', W * 0.9, 'rgba(0,0,0,0.6)');
  if (S.best > 0) text(t('best') + ': ' + S.best, W / 2, y + titleSz * 2, titleSz * 0.32, '#c8e1ff', 'center', '700', W * 0.9);
  y += topBlock;
  items.forEach(function (it) { button(it.id, it.label, W / 2, y + bh / 2, bw, bh, it.cb, it.kind); y += bh + gap; });
  const bs = clamp(H * 0.075, 32, 44);
  iconBtn('mute', W - 12 - bs / 2, 12 + bs / 2, bs, toggleMute, drawSoundIcon);
}
function drawTut() {
  const idle = patt(9, 2);
  drawScene(1, S.t, idle, false);
  dim(0.6);
  const z = sizing(), cw = z.cw, lines = [t(ptr.touch ? 'tut_touch' : 'tut_mouse'), t('tut_goal'), t('tut_lives'), t('tut_hard')];
  const lh = 30 * z.sc, ch = 70 * z.sc + lines.length * lh * 1.55 + z.bh + 20;
  card(W / 2, H / 2, cw, ch);
  let y = H / 2 - ch / 2 + 40 * z.sc;
  text(t('tut_title').toUpperCase(), W / 2, y, 30 * z.sc, '#ffffff', 'center', '900', cw * 0.85);
  y += 26 * z.sc;
  lines.forEach(function (ln, i) {
    y += lh * 1.2;
    ctx.fillStyle = i === 2 ? '#ff5d6c' : '#ffd23f'; ctx.beginPath(); ctx.arc(W / 2 - cw * 0.44, y, 5 * z.sc, 0, 6.2832); ctx.fill();
    text(ln, W / 2 - cw * 0.4, y, 18 * z.sc, '#eaf3ff', 'left', '700', cw * 0.82);
    y += lh * 0.35;
  });
  button('go', t('go'), W / 2, H / 2 + ch / 2 - z.bh * 0.85, cw * 0.6, z.bh, function () {
    sfx('click'); S.tutSeen = true; saveData();
    const m = S.pendingMode; S.pendingMode = null;
    if (m) launch(m); else S.screen = 'menu';
  });
}
function drawHandoff() {
  drawScene(2, S.t, patt(3, 3), false);
  dim(0.6);
  const z = sizing(), cw = Math.min(z.cw, 420), ch = 190 * z.sc + z.bh;
  card(W / 2, H / 2, cw, ch);
  text(t('p2').toUpperCase(), W / 2, H / 2 - ch * 0.3, 40 * z.sc, '#ffd23f', 'center', '900', cw * 0.85, '#0b3a6b');
  text(t('ready2'), W / 2, H / 2 - ch * 0.12, 24 * z.sc, '#ffffff', 'center', '800', cw * 0.85);
  text(t('beat') + ': ' + G.runs[0].score, W / 2, H / 2 + ch * 0.04, 20 * z.sc, '#c8e1ff', 'center', '700', cw * 0.85);
  button('start2', t('start'), W / 2, H / 2 + ch * 0.28, cw * 0.6, z.bh, function () {
    sfx('click'); G.cur = 1; S.screen = 'play'; spawn(); pm('level_started');
  });
}
function drawResult() {
  drawScene(2, S.t, patt(5, 5), false);
  dim(0.62);
  const z = sizing(), cw = Math.min(z.cw, 440), ch = 260 * z.sc + z.bh * 1.2;
  card(W / 2, H / 2, cw, ch);
  let title = t('over'), tcol = '#ffffff';
  if (G.mode === 'local') {
    const a = G.runs[0].score, b = G.runs[1].score;
    title = a === b ? t('draw') : (a > b ? t('p1wins') : t('p2wins')); tcol = a === b ? '#ffffff' : '#ffd23f';
  } else if (G.mode === 'online') {
    const a = G.runs[0].score, b = O.score;
    title = a === b ? t('draw') : (a > b ? t('win') : t('lose')); tcol = a > b ? '#ffd23f' : (a === b ? '#ffffff' : '#ff8a8a');
  }
  const top = H / 2 - ch / 2;
  text(title, W / 2, top + 46 * z.sc, 34 * z.sc, tcol, 'center', '900', cw * 0.88, '#0b3a6b');
  if (G.mode === 'single') {
    text(String(G.runs[0].score), W / 2, top + 112 * z.sc, 60 * z.sc, '#ffffff', 'center', '900', cw * 0.7, '#0b3a6b');
    text(G.newBest ? t('newbest') : t('best') + ': ' + S.best, W / 2, top + 164 * z.sc, 22 * z.sc, G.newBest ? '#ffd23f' : '#c8e1ff', 'center', '800', cw * 0.85);
  } else {
    const n1 = G.mode === 'local' ? t('p1') : t('you'), n2 = G.mode === 'local' ? t('p2') : (O.bot ? t('botname') : t('rival'));
    const s2 = G.mode === 'local' ? G.runs[1].score : O.score;
    text(n1, W / 2 - cw * 0.24, top + 92 * z.sc, 19 * z.sc, '#c8e1ff', 'center', '700', cw * 0.4);
    text(n2, W / 2 + cw * 0.24, top + 92 * z.sc, 19 * z.sc, '#c8e1ff', 'center', '700', cw * 0.4);
    text(String(G.runs[0].score), W / 2 - cw * 0.24, top + 140 * z.sc, 54 * z.sc, '#ffffff', 'center', '900', cw * 0.4, '#0b3a6b');
    text(String(s2), W / 2 + cw * 0.24, top + 140 * z.sc, 54 * z.sc, '#ffffff', 'center', '900', cw * 0.4, '#0b3a6b');
    if (G.mode === 'online' && O.left) text(t('oppleft'), W / 2, top + 188 * z.sc, 18 * z.sc, '#ff8a8a', 'center', '700', cw * 0.9);
  }
  const mode = G.mode;
  button('again', t('again'), W / 2, H / 2 + ch / 2 - z.bh * 1.85, cw * 0.7, z.bh, function () { sfx('click'); launch(mode); });
  button('rmenu', t('menu'), W / 2, H / 2 + ch / 2 - z.bh * 0.7, cw * 0.7, z.bh, goMenu, 'alt');
}
function drawFind() {
  drawScene(1, S.t, patt(11, 4), false);
  dim(0.6);
  const z = sizing(), cw = Math.min(z.cw, 420), ch = 220 * z.sc + z.bh;
  card(W / 2, H / 2, cw, ch);
  const cy = H / 2 - ch * 0.18, rr0 = 26 * z.sc;
  drawBall(W / 2, cy, rr0, S.t * 5, 1);
  ctx.lineWidth = 4; ctx.strokeStyle = '#ffd23f'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(W / 2, cy, rr0 + 10 * z.sc, S.t * 4, S.t * 4 + 1.6); ctx.stroke();
  text(t('find'), W / 2, H / 2 + ch * 0.02, 24 * z.sc, '#ffffff', 'center', '800', cw * 0.88);
  text(t('findsub'), W / 2, H / 2 + ch * 0.14, 16 * z.sc, '#c8e1ff', 'center', '700', cw * 0.88);
  button('cancel', t('cancel'), W / 2, H / 2 + ch * 0.33, cw * 0.55, z.bh, goMenu, 'alt');
}
function openLB() {
  sfx('click'); S.screen = 'lb'; S.lb = null; S.lbState = 'loading';
  try {
    B.leaderboards.getEntries('main').then(function (e) { S.lb = e || []; S.lbState = 'ok'; }).catch(function () { S.lb = []; S.lbState = 'ok'; });
  } catch (e) { S.lb = []; S.lbState = 'ok'; }
}
function drawLB() {
  drawScene(1, S.t, patt(13, 6), false);
  dim(0.62);
  const z = sizing(), cw = Math.min(z.cw, 440), ch = Math.min(H - 24, 420 * Math.max(z.sc, 0.8));
  card(W / 2, H / 2, cw, ch);
  const top = H / 2 - ch / 2;
  text(t('lb').toUpperCase(), W / 2, top + 36 * z.sc, 28 * z.sc, '#ffffff', 'center', '900', cw * 0.85);
  if (S.lbState === 'loading') text(t('loading'), W / 2, H / 2, 20 * z.sc, '#c8e1ff', 'center', '700');
  else if (!S.lb || !S.lb.length) text(t('empty'), W / 2, H / 2, 20 * z.sc, '#c8e1ff', 'center', '700');
  else {
    const rows = Math.min(S.lb.length, Math.max(3, Math.floor((ch - 70 * z.sc - z.bh * 1.6) / (30 * z.sc))));
    for (let i = 0; i < rows; i++) {
      const e = S.lb[i], y = top + 76 * z.sc + i * 30 * z.sc;
      text(String(e.rank || i + 1), W / 2 - cw * 0.4, y, 18 * z.sc, '#ffd23f', 'left', '800');
      text(String(e.name || '---'), W / 2 - cw * 0.3, y, 18 * z.sc, '#ffffff', 'left', '700', cw * 0.42);
      text(String(e.score), W / 2 + cw * 0.4, y, 18 * z.sc, '#ffffff', 'right', '800');
    }
  }
  button('lbclose', t('close'), W / 2, H / 2 + ch / 2 - z.bh * 0.85, cw * 0.55, z.bh, function () { sfx('click'); S.screen = 'menu'; }, 'alt');
}

/* ---------- Render + loop ---------- */
function render() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ui.length = 0;
  ctx.clearRect(0, 0, W, H);
  switch (S.screen) {
    case 'menu': drawMenu(); break;
    case 'tut': drawTut(); break;
    case 'handoff': drawHandoff(); break;
    case 'result': drawResult(); break;
    case 'find': drawFind(); break;
    case 'lb': drawLB(); break;
    case 'play': if (G) drawPlay(); break;
  }
}
let last = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (ts - last) / 1000 || 0)); last = ts;
  update(dt); render();
}

/* ---------- Startup: Bridge first, then the game ---------- */
async function init() {
  try { await B.initialize(); } catch (e) {}
  try { const lang = String(B.platform.language || 'en').slice(0, 2).toLowerCase(); TR = I18N[lang] || I18N.en; } catch (e) {}
  try { B.setGameLoadingProgress(20); } catch (e) {}
  try { const d = B.device && B.device.type; if (d === 'mobile' || d === 'tablet') ptr.touch = true; } catch (e) {}
  setupOnline();
  try { platAudio = B.platform.isAudioEnabled !== false; } catch (e) {}
  try {
    B.platform.on(B.EVENT_NAME.AUDIO_STATE_CHANGED, function (v) { platAudio = !!v; applyAudio(); });
    B.platform.on(B.EVENT_NAME.PAUSE_STATE_CHANGED, function (v) { platPaused = !!v; applyAudio(); });
  } catch (e) {}
  try {
    const d = await B.storage.get(['ts_best', 'ts_mute', 'ts_tut']);
    const v = function (i, k) { return Array.isArray(d) ? d[i] : (d ? d[k] : null); };
    S.best = parseInt(v(0, 'ts_best'), 10) || 0;
    muted = v(1, 'ts_mute') === '1';
    S.tutSeen = v(2, 'ts_tut') === '1';
  } catch (e) {}
  try { B.setGameLoadingProgress(60); } catch (e) {}
  cv.style.display = 'block';
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', applyAudio);
  cv.addEventListener('pointerdown', onDown);
  cv.addEventListener('pointermove', onMove);
  cv.addEventListener('pointerup', onUp);
  cv.addEventListener('pointercancel', onCancel);
  cv.addEventListener('pointerleave', function () { ptr.hover = false; });
  cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('selectstart', function (e) { e.preventDefault(); });
  loadAudio();
  try { B.setGameLoadingProgress(100); } catch (e) {}
  render();
  requestAnimationFrame(frame);
  pm('game_ready');
}
if (window.__TS_TEST) { window.__TS = { S: S, ui: ui, begin: begin, launch: launch, shoot: shoot, targetAt: targetAt, keeperAt: keeperAt, getG: function () { return G; }, getO: function () { return O; }, update: update, render: render, L: function () { return L; } }; }
init();
})();
