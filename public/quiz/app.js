/* Le Grand Quiz du Cafard — moteur (ES2015, sans dépendance). */
(function(){
'use strict';

/* Relais temps réel (canal éphémère, aucune donnée stockée). Clé publique par conception. */
var RT_HOST = 'fmmaswtopehavdtergdl.supabase.co';
var RT_KEY = 'sb_publishable_YlhHuuPk8wHFvAp9tmNGpw_f7SpbEtT';

var D = window.CAFARD, VOX = window.CAFARD_VOX || {}, L = D.L, CHARS = D.CHARS;
var LETTERS = ['A','B','C','D'];
var COLORS = ['#e63946','#f77f00','#e0a100','#2a9d55','#17a2a2','#1d7fe0','#5e60ce','#9d4edd','#d63384','#8d6e63','#607d8b','#3f8f3f'];
var LVL = ['Mixte','Facile','Corsé'];
var FMT = ['Rapide','Tournoi','Quiz pur'];
var FMT_INFO = ['5 étapes, environ 8 min','8 étapes, environ 18 min','3 manches de quiz, environ 9 min'];
var PTS = [1000,700,500,350,250,150,100,50];
var RX_PTS = [500,350,250,150,100,50];
var BLOCKING = ['glue','glace','cafards'];
var SP = {}, SP_LIST = [];
D.SPELLS.forEach(function(s){ SP[s[0]] = { id: s[0], name: s[1], ico: s[2], desc: s[3] }; SP_LIST.push(s[0]); });
var T_INTRO = 7500, T_SCORES = 7500, T_GRACE = 800;
var T_REVEAL = { qcm: 6500, tri: 9500, estim: 8500, course: 7500, reflex: 5000 };
var GOAL_RUN = 50, FIN_GOAL = 3, T_GATE_MAX = 60000, T_HOLD = 900;

/* ---------- Utilitaires ---------- */
var $app = document.getElementById('app');
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function rnd(n){ return Math.floor(Math.random() * n); }
function pick(a){ return a[rnd(a.length)]; }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function sec(ms){ return (ms / 1000).toFixed(1).replace('.', ','); }
function fill(s, o){ return s.replace(/\{(\w+)\}/g, function(m, k){ return o[k] == null ? '' : o[k]; }); }
function load(k){ try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function save(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function param(k){ var m = new RegExp('[?&]' + k + '(?:=([^&]*))?(?:&|$)').exec(location.search); return m ? decodeURIComponent(m[1] || '1') : null; }
function ck(v){ v = (v == null ? -1 : v | 0); return (v >= 0 && v < CHARS.length) ? v : -1; }
function av(p, cls){
  var c = COLORS[(p.a | 0) % COLORS.length], k = ck(p.k);
  if (k >= 0) return '<span class="av pic ' + (cls || '') + '" style="background-color:' + c + ';background-image:url(av/' + k + '.jpg)"></span>';
  return '<span class="av ' + (cls || '') + '" style="background:' + c + '">' + esc(String(p.n || '?').charAt(0)) + '</span>';
}
function ord(r){ return r === 1 ? '1er' : r + 'e'; }
function each(sel, fn){ Array.prototype.slice.call(document.querySelectorAll(sel)).forEach(fn); }
function wake(){ try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(function(){}); } catch (e) {} }
function buzz(x){ try { if (navigator.vibrate) navigator.vibrate(x); } catch (e) {} }
function talkMs(t){ return Math.min(16000, 1300 + String(t).length * 68); }
function onTap(el, fn){
  if (window.PointerEvent) el.addEventListener('pointerdown', function(e){ e.preventDefault(); fn(e); });
  else { el.addEventListener('touchstart', function(e){ e.preventDefault(); fn(e); }); el.addEventListener('mousedown', fn); }
}
function track(el, cb){
  var down = false;
  function pos(e){ var r = el.getBoundingClientRect(), t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e; return [t.clientX - r.left, t.clientY - r.top]; }
  function d(e){ down = true; var p = pos(e); cb('down', p[0], p[1]); e.preventDefault(); }
  function m(e){ if (!down) return; var p = pos(e); cb('move', p[0], p[1]); e.preventDefault(); }
  function u(e){ if (!down) return; down = false; var p = pos(e); cb('up', p[0], p[1]); }
  if (window.PointerEvent) {
    el.addEventListener('pointerdown', function(e){ try { el.setPointerCapture(e.pointerId); } catch (x) {} d(e); });
    el.addEventListener('pointermove', m); el.addEventListener('pointerup', u); el.addEventListener('pointercancel', u);
  } else {
    el.addEventListener('touchstart', d); el.addEventListener('touchmove', m); el.addEventListener('touchend', u);
    el.addEventListener('mousedown', d); el.addEventListener('mousemove', m); el.addEventListener('mouseup', u);
  }
}

function roachSVG(){
  return '<svg class="roach" viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg">' +
  '<g class="antL"><path d="M128 78 C100 30 62 18 30 40" stroke="#5a2d0c" stroke-width="5" fill="none" stroke-linecap="round"/></g>' +
  '<g class="antR"><path d="M172 78 C200 30 238 18 270 40" stroke="#5a2d0c" stroke-width="5" fill="none" stroke-linecap="round"/></g>' +
  '<g stroke="#5a2d0c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M100 178 L58 158 L36 184"/><g class="arm"><path d="M200 178 L246 160 L260 124"/></g>' +
  '<path d="M96 222 L50 232 L36 262"/><path d="M204 222 L250 232 L264 262"/>' +
  '<path d="M116 296 L96 336 L68 344"/><path d="M184 296 L204 336 L232 344"/></g>' +
  '<g class="arm"><rect x="254" y="98" width="11" height="30" rx="4" fill="#2b2b2b"/><circle cx="259.5" cy="90" r="13" fill="#c9c9c9" stroke="#555" stroke-width="3"/></g>' +
  '<ellipse cx="150" cy="232" rx="68" ry="98" fill="#9a5220"/>' +
  '<ellipse cx="124" cy="222" rx="17" ry="52" fill="#c98444" opacity=".45"/>' +
  '<path d="M150 150 L150 328" stroke="#5a2d0c" stroke-width="4"/>' +
  '<path d="M88 250 Q150 272 212 250 M96 290 Q150 308 204 290" stroke="#5a2d0c" stroke-width="3" fill="none" opacity=".6"/>' +
  '<path d="M86 172 Q150 112 214 172 Q150 196 86 172Z" fill="#7a3d14"/>' +
  '<path d="M150 158 L120 142 L120 174Z M150 158 L180 142 L180 174Z" fill="#e63946"/><circle cx="150" cy="158" r="8" fill="#b81d2c"/>' +
  '<g class="head"><ellipse cx="150" cy="100" rx="54" ry="45" fill="#7a3d14"/>' +
  '<ellipse cx="129" cy="92" rx="17" ry="20" fill="#fff"/><ellipse cx="171" cy="92" rx="17" ry="20" fill="#fff"/>' +
  '<circle class="pupil" cx="132" cy="95" r="7.5" fill="#111"/><circle class="pupil" cx="174" cy="95" r="7.5" fill="#111"/>' +
  '<path d="M112 68 L144 75 M188 68 L156 75" stroke="#3b1c06" stroke-width="5" stroke-linecap="round"/>' +
  '<path class="mouth m-happy" d="M126 118 Q150 144 174 118Z" fill="#fff" stroke="#3b1c06" stroke-width="4" stroke-linejoin="round"/>' +
  '<path class="mouth m-smug" d="M130 124 Q156 134 174 114" fill="none" stroke="#3b1c06" stroke-width="5" stroke-linecap="round"/>' +
  '<ellipse class="mouth m-shock" cx="150" cy="126" rx="11" ry="13" fill="#3b1c06"/></g></svg>';
}

/* ---------- Relais temps réel : protocole Phoenix brut sur WebSocket ---------- */
function Relay(room, onmsg, onstatus){
  var ws = null, ref = 0, joined = false, hb = null, timer = null, gen = 0;
  var topic = 'realtime:cafard-' + room;
  function down(){ if (hb) { clearInterval(hb); hb = null; } if (joined) { joined = false; onstatus(false); } }
  function retry(){ if (timer) return; timer = setTimeout(function(){ timer = null; open(); }, 1500); }
  function open(){
    var my = ++gen, s;
    down();
    try { s = new WebSocket('wss://' + RT_HOST + '/realtime/v1/websocket?apikey=' + RT_KEY + '&vsn=1.0.0'); }
    catch (e) { retry(); return; }
    ws = s;
    s.onopen = function(){
      if (my !== gen) return;
      s.send(JSON.stringify({ topic: topic, event: 'phx_join', payload: { config: { broadcast: { self: false, ack: false }, presence: { key: '' } } }, ref: String(++ref) }));
      hb = setInterval(function(){ if (s.readyState === 1) s.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++ref) })); }, 20000);
    };
    s.onmessage = function(m){
      if (my !== gen) return;
      var d; try { d = JSON.parse(m.data); } catch (e) { return; }
      if (d.event === 'broadcast' && d.payload) { onmsg(d.payload.event, d.payload.payload || {}); }
      else if (d.event === 'phx_reply' && d.topic === topic && !joined) {
        if (d.payload && d.payload.status === 'ok') { joined = true; onstatus(true); } else { try { s.close(); } catch (e) {} }
      }
      else if (d.event === 'phx_error' || d.event === 'phx_close') { try { s.close(); } catch (e) {} }
    };
    s.onclose = function(){ if (my !== gen) return; down(); retry(); };
    s.onerror = function(){ try { s.close(); } catch (e) {} };
  }
  this.send = function(ev, data){
    if (joined && ws && ws.readyState === 1) {
      try { ws.send(JSON.stringify({ topic: topic, event: 'broadcast', payload: { type: 'broadcast', event: ev, payload: data }, ref: String(++ref) })); return true; } catch (e) {}
    }
    return false;
  };
  this.kick = function(){ if (!ws || ws.readyState > 1) { if (timer) { clearTimeout(timer); timer = null; } open(); } };
  open();
}

/* ---------- Sons, voix, musiques (écran TV) ---------- */
var AC = null, soundOn = true, voiceOn = true, musicOn = true;
function audioInit(){ try { var C = window.AudioContext || window.webkitAudioContext; if (C && !AC) AC = new C(); if (AC && AC.state === 'suspended') AC.resume(); } catch (e) {} }
function beep(f, d, type, vol, delay){
  if (!AC || !soundOn) return;
  try {
    var t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(vol || 0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) {}
}
var SFX = {
  join: function(){ beep(660, .12, 'triangle', .15); beep(880, .15, 'triangle', .15, .1); },
  q: function(){ beep(392, .12, 'square', .08); beep(523, .12, 'square', .08, .12); beep(659, .2, 'square', .08, .24); },
  tick: function(){ beep(1000, .05, 'square', .06); },
  ans: function(){ beep(740, .08, 'triangle', .1); },
  reveal: function(){ beep(523, .5, 'triangle', .14); beep(659, .5, 'triangle', .14, .02); beep(784, .6, 'triangle', .14, .04); },
  fail: function(){ beep(196, .35, 'sawtooth', .1); beep(147, .5, 'sawtooth', .1, .25); },
  spell: function(){ [880, 1175, 1568, 1319, 1760].forEach(function(f, i){ beep(f, .16, 'sine', .13, i * .07); }); },
  shield: function(){ beep(300, .3, 'square', .1); beep(600, .4, 'square', .1, .12); },
  go: function(){ beep(523, .15, 'square', .1); },
  start: function(){ beep(1047, .5, 'square', .12); },
  light: function(){ beep(1568, .35, 'square', .14); beep(2093, .35, 'square', .1, .03); },
  map: function(){ beep(392, .15, 'triangle', .12); beep(494, .15, 'triangle', .12, .12); beep(587, .15, 'triangle', .12, .24); beep(784, .3, 'triangle', .12, .36); },
  win: function(){ [523, 659, 784, 1047, 784, 1047].forEach(function(f, i){ beep(f, .28, 'triangle', .16, i * .16); }); }
};
var voiceGen = 0, voiceEl = null, mus = { el: null, slot: '' };
/* Certains navigateurs refusent de jouer du son tant que personne n'a cliqué sur la page : on l'affiche. */
function blocked(e){ if (e && e.name === 'NotAllowedError') { var u = $('unlock'); if (u) u.style.display = 'block'; } }
function duck(on){ if (mus.el) { try { mus.el.volume = on ? 0.09 : 0.3; } catch (e) {} } }
function stopVoice(){ voiceGen++; if (voiceEl) { try { voiceEl.pause(); } catch (e) {} voiceEl = null; } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} duck(false); }
function speak(x){
  var list = [].concat(x).filter(function(s){ return typeof s === 'string' && s; });
  stopVoice();
  if (!voiceOn || !list.length) return;
  var my = voiceGen;
  (function next(i){
    if (my !== voiceGen) return;
    if (i >= list.length) { duck(false); return; }
    var id = VOX[list[i]], done = false;
    var go = function(){ if (done) return; done = true; next(i + 1); };
    if (id) {
      try {
        var a = new Audio('voice/' + id + '.mp3'); voiceEl = a; duck(true);
        a.onended = go; a.onerror = go;
        var pr = a.play(); if (pr && pr.catch) pr.catch(function(e){ blocked(e); go(); });
      } catch (e) { go(); }
    } else if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
      try {
        var u = new SpeechSynthesisUtterance(list[i]); u.lang = 'fr-FR'; u.rate = 1.05; u.pitch = 1.35;
        var vs = speechSynthesis.getVoices() || [];
        for (var k = 0; k < vs.length; k++) { if (vs[k].lang && vs[k].lang.toLowerCase().indexOf('fr') === 0) { u.voice = vs[k]; break; } }
        u.onend = go; u.onerror = go; duck(true); speechSynthesis.speak(u);
        setTimeout(go, talkMs(list[i]) + 3000);
      } catch (e) { go(); }
    } else { go(); }
  })(0);
}
function music(slot){
  if (!musicOn) slot = '';
  if (mus.slot === slot) return;
  mus.slot = slot;
  if (mus.el) { try { mus.el.pause(); } catch (e) {} mus.el = null; }
  if (!slot) return;
  try {
    var a = new Audio('music/' + slot + '.mp3'); a.loop = true; a.volume = 0.3; a.onerror = function(){};
    mus.el = a; var pr = a.play(); if (pr && pr.catch) pr.catch(blocked);
  } catch (e) {}
}

/* =====================================================================
   ÉCRAN TV = hôte : il fait tourner le tournoi et arbitre les scores
   ===================================================================== */
var H = null;
function makePlan(f){
  var S = function(g, n, place, title, sp, dbl){ return { g: g, n: n, place: place, title: title, sp: sp ? 1 : 0, dbl: dbl ? 1 : 0, items: [] }; };
  var dbg = param('plan'); /* réglage de test : ?plan=estim,reflex */
  if (dbg) return dbg.split(',').map(function(g, i){ return S(g, g === 'final' ? 0 : 2, 'Test ' + (i + 1), g, g === 'qcm' || g === 'final'); });
  if (f === 0) return [ S('qcm', 4, 'Le Frigo', 'Quiz d\'échauffement'), S('tri', 1, 'L\'Évier', 'Le Grand Tri'), S('qcm', 4, 'Le Placard', 'Quiz ensorcelé', 1),
    S('course', 1, 'La Plinthe', 'La Course des Cafards'), S('final', 0, 'Le Four', 'La Grande Finale', 1) ];
  if (f === 2) return [ S('qcm', 6, 'Le Frigo', 'Quiz d\'échauffement'), S('qcm', 6, 'Le Placard', 'Quiz ensorcelé', 1), S('qcm', 4, 'La Poubelle', 'Quiz ensorcelé, points doublés', 1, 1) ];
  return [ S('qcm', 5, 'Le Frigo', 'Quiz d\'échauffement'), S('tri', 2, 'L\'Évier', 'Le Grand Tri'), S('qcm', 5, 'Le Placard', 'Quiz ensorcelé', 1),
    S('course', 1, 'La Plinthe', 'La Course des Cafards'), S('estim', 3, 'Le Garde-manger', 'Le Juste Chiffre'), S('reflex', 3, 'L\'Interrupteur', 'Lumière !'),
    S('qcm', 5, 'La Poubelle', 'Quiz ensorcelé, points doublés', 1, 1), S('final', 0, 'Le Four', 'La Grande Finale', 1) ];
}
function draw(kind, n, filter){
  var all = D[kind], used = load('cafard_used_' + kind) || [], pool = [], i;
  for (i = 0; i < all.length; i++) if (!filter || filter(all[i])) pool.push(i);
  var fresh = pool.filter(function(x){ return used.indexOf(x) < 0; });
  if (fresh.length < n) { used = used.filter(function(x){ return pool.indexOf(x) < 0; }); fresh = pool; }
  var out = shuffle(fresh.slice()).slice(0, n);
  save('cafard_used_' + kind, used.concat(out));
  return out;
}
function mkP(id){ return { id: id, name: '', av: 0, k: -1, score: 0, streak: 0, last: 0, cur: null, an: false, pr: 0, d: 0, ok: null, note: '', ch: -1, c: 2, shield: false, fx: [], z: 0, bet: null, fr: 0, hold: 0 }; }

function hostStart(){
  document.documentElement.className = 'tv';
  audioInit(); wake();
  var old = param('new') ? null : load('cafard_host2');
  var fresh = old && old.code && (Date.now() - old.at < 3 * 3600 * 1000);
  H = { code: fresh ? old.code : newCode(), players: {}, plan: [], si: -1, ti: -1, tk: 0, phase: 'lobby', task: null, res: null, fin: null, pend: {}, log: null, logN: 0,
        tEnd: 0, t0: 0, timer: null, tick: null, gate: null, litT: null, castT: null, up: false, firstDone: false,
        set: (fresh && old.set) || { fmt: 1, lvl: 0, dur: 15 } };
  if (fresh) {
    (old.players || []).forEach(function(q){ var p = mkP(q.id); p.name = q.name; p.av = q.av; p.k = ck(q.k); p.score = q.score || 0; p.c = q.c == null ? 2 : q.c; H.players[p.id] = p; });
    if (old.plan && old.plan.length && old.si >= 0 && old.phase !== 'lobby' && old.phase !== 'final') { H.plan = old.plan; H.si = old.si; H.phase = 'scores'; }
  }
  hShell();
  H.relay = new Relay(H.code, hOnMsg, function(up){ H.up = up; if (up) hCast(); });
  setInterval(hCast, 2000);
  setInterval(hGateTick, 150);
  setInterval(function(){ if (H.phase === 'lobby') { hLive(); if (!H.talkUntil || Date.now() > H.talkUntil + 9000) say(pick(L.lobby), 'happy', false); } }, 4000);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) { wake(); H.relay.kick(); } });
  var unlock = function(){ audioInit(); var u = $('unlock'); if (u) u.style.display = 'none'; if (mus.el && mus.el.paused) { var pr = mus.el.play(); if (pr && pr.catch) pr.catch(function(){}); } };
  document.addEventListener('click', unlock); document.addEventListener('keydown', unlock);
  hStage(); hMusic();
  if (H.phase === 'scores') { say(L.resume[0], 'smug', true); after(nextStage, 5500); }
  else say(L.lobby[0], 'happy', true);
}
function newCode(){ var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ', s = ''; for (var i = 0; i < 4; i++) s += a.charAt(rnd(a.length)); return s; }
var SPEED = Math.max(1, +param('speed') || 1); /* réglage de test : ?speed=3 raccourcit les pauses */
function after(fn, ms){ if (H.timer) clearTimeout(H.timer); H.timer = setTimeout(function(){ H.timer = null; fn(); }, ms / SPEED); }
/* Porte de synchronisation : la suite démarre quand tous les joueurs connectés maintiennent leur bouton en même temps. */
function holding(p){ return Date.now() - p.hold < 1300; }
function gate(next, minMs){
  if (H.timer) { clearTimeout(H.timer); H.timer = null; }
  if (param('nogate')) { after(next, minMs); return; }
  var now = Date.now();
  H.gate = { next: next, t0: now, minAt: now + minMs / SPEED, since: 0, sig: '', nagAt: now + 14000 };
  hList().forEach(function(p){ p.hold = 0; });
  hGateUI(); hCast();
}
function hGateFire(){
  var G = H.gate; if (!G) return;
  H.gate = null; hList().forEach(function(p){ p.hold = 0; });
  hGateUI(); G.next();
}
function hGateTick(){
  var G = H && H.gate; if (!G) return;
  var now = Date.now(), ps = hList().filter(online), miss = ps.filter(function(p){ return !holding(p); });
  if (ps.length && !miss.length && now >= G.minAt) { if (!G.since) G.since = now; } else G.since = 0;
  var sig = ps.map(function(p){ return p.id + (holding(p) ? 1 : 0); }).join() + (G.since ? 'go' : '');
  if (sig !== G.sig) { G.sig = sig; hGateUI(); hCast(); }
  if ((G.since && now - G.since >= T_HOLD) || now - G.t0 > T_GATE_MAX) { hGateFire(); return; }
  if (now > G.nagAt && now > (H.talkUntil || 0)) {
    G.nagAt = now + 16000;
    if (miss.length && miss.length < ps.length) sayAbout(L.gate_wait, L.gate_waitx, pick(miss), 'smug');
    else say(pick(L.gate), 'happy', true);
  }
}
function hGateUI(){
  var el = $('gate'), G = H.gate, tr = document.querySelector('.tv-right'); if (!el) return;
  if (!G) { el.className = ''; if (tr) tr.className = 'tv-right'; return; }
  var on = hList().filter(online);
  $('gateP').innerHTML = on.map(function(p){ return '<span class="gc' + (holding(p) ? ' h' : '') + '">' + av(pv(p)) + (on.length <= 5 ? esc(p.name) : '') + '</span>'; }).join('');
  el.className = 'on' + (G.since ? ' go' : '');
  if (tr) tr.className = 'tv-right gated';
}
function hSave(){
  save('cafard_host2', { code: H.code, at: Date.now(), set: H.set, plan: H.plan, si: H.si, phase: H.phase,
    players: hList().map(function(p){ return { id: p.id, name: p.name, av: p.av, k: p.k, score: p.score, c: p.c }; }) });
}
function hList(){ var a = []; for (var k in H.players) if (H.players.hasOwnProperty(k)) a.push(H.players[k]); return a; }
function online(p){ return Date.now() - p.last < 9000; }
function pv(p){ return { n: p.name, a: p.av, k: p.k }; }
function isFam(p){ return p && p.k >= 0 && p.name === CHARS[p.k]; }
function hRanked(){
  var a = hList().sort(function(x, y){ return (x.fr || 9) - (y.fr || 9) || y.score - x.score || (x.name < y.name ? -1 : 1); });
  a.forEach(function(p, i){ p.rank = (i > 0 && !p.fr && !a[i - 1].fr && a[i - 1].score === p.score) ? a[i - 1].rank : i + 1; });
  return a;
}
function stg(){ return H.plan[H.si] || null; }
function inFinal(){ var s = stg(); return !!(s && s.g === 'final' && H.fin); }
function isFinalist(p){ return !!(H.fin && (p.id === H.fin.a || p.id === H.fin.b)); }
function elig(p){ return inFinal() ? isFinalist(p) : true; }
function finOver(){ return !!(H.fin && (H.fin.sa >= FIN_GOAL || H.fin.sb >= FIN_GOAL || H.fin.q >= stg().items.length)); }
function castOpen(){
  var ph = H.phase, st = stg(), nx = H.plan[H.si + 1];
  if (!st) return false;
  var nxSp = !!(nx && nx.sp && nx.g === 'qcm');
  if (ph === 'map') return !!(st.sp && st.g === 'qcm');
  if (ph === 'finintro') return true;
  if (ph === 'scores') return nxSp;
  if (ph === 'reveal') {
    if (st.g === 'final') return !finOver();
    if (st.g === 'qcm' && st.sp && H.ti < st.n - 1) return true;
    return H.ti >= st.n - 1 && nxSp;
  }
  return false;
}
function hSnap(){
  var now = Date.now(), ph = H.phase, st = stg(), res = (ph === 'reveal' || ph === 'scores' || ph === 'final');
  var s = { ph: ph, si: H.si, ns: H.plan.length, ti: H.ti, tk: H.tk, set: H.set, sp: castOpen() ? 1 : 0 };
  if (H.gate) s.gt = H.gate.since ? 2 : 1;
  if (st) s.stg = { g: st.g, title: st.title, place: st.place, sp: st.sp, dbl: st.dbl, n: st.n };
  if (H.task && (ph === 'play' || ph === 'reveal')) { s.task = H.task.pub; s.dur = H.task.dur; s.left = Math.max(0, H.tEnd - now); }
  if (ph === 'reveal' && H.res) s.res = H.res;
  if (H.fin && st && st.g === 'final') s.fin = { a: H.fin.a, b: H.fin.b, sa: H.fin.sa, sb: H.fin.sb, goal: FIN_GOAL };
  if (H.log) s.log = H.log;
  s.P = hRanked().map(function(p){
    var o = { id: p.id, n: p.name, a: p.av, k: p.k, s: p.score, r: p.rank, on: online(p) ? 1 : 0, c: p.c, sh: p.shield ? 1 : 0, z: p.z };
    if (ph === 'play') { o.an = p.an ? 1 : 0; if (p.pr) o.pr = p.pr; if (p.fx && p.fx.length) o.fx = p.fx; }
    if (res) { o.d = p.d; o.ok = p.ok ? 1 : 0; if (p.note) o.note = p.note; }
    if (p.bet) o.bet = p.bet;
    if (H.gate && holding(p)) o.h = 1;
    return o; });
  return s;
}
function hCast(){ if (H && H.relay) H.relay.send('state', hSnap()); }
function hCastSoon(){ if (H.castT) return; H.castT = setTimeout(function(){ H.castT = null; hCast(); }, 300); }
function setPhase(ph){ H.phase = ph; hSave(); hStage(); hMusic(); hCast(); }
function hMusic(){
  var ph = H.phase, st = stg(), g = st ? st.g : '';
  if (ph === 'final') return music('victoire');
  if (g === 'final' && (ph === 'finintro' || ph === 'play' || ph === 'reveal')) return music('finale');
  if (ph === 'play' || ph === 'reveal') {
    if (g === 'qcm') return music(st.sp ? 'sorts' : 'quiz');
    if (g === 'estim') return music('quiz');
    return music('action');
  }
  music('lobby');
}
/* Parle d'un joueur : réplique nominative si son prénom est enregistré, sinon variante générique pour la voix. */
function sayAbout(arr, arrx, p, mood, pre){
  var t = fill(pick(arr), { n: p.name });
  var spoken = isFam(p) ? t : (arrx ? pick(arrx) : t);
  say((pre ? pre.txt + ' ' : '') + t, mood, pre ? [pre.vox, spoken] : spoken);
}

function hOnMsg(ev, d){
  if (!d || typeof d.id !== 'string' || !/^[a-z0-9]{4,24}$/i.test(d.id)) return;
  var p = H.players[d.id];
  if (ev === 'hi') {
    var nm = String(d.n || 'Joueur').slice(0, 12);
    if (!p) {
      if (hList().length >= 12) return;
      p = H.players[d.id] = mkP(d.id);
      p.name = nm; p.av = d.a | 0; p.k = ck(d.k); p.last = Date.now();
      SFX.join();
      if (H.phase === 'lobby') { if (isFam(p)) say(D.CHAR_JOIN[p.k], 'happy', true); else say(fill(pick(L.join), { n: p.name }), 'happy', L.joinx[0]); }
      hSave(); hLive(); hCast(); return;
    }
    var was = online(p); p.last = Date.now();
    if (nm !== p.name || (d.a | 0) !== p.av || ck(d.k) !== p.k || !was) { p.name = nm; p.av = d.a | 0; p.k = ck(d.k); hSave(); hLive(); hCast(); }
    return;
  }
  if (!p) return;
  p.last = Date.now();
  if (ev === 'rdy') { p.hold = d.v ? Date.now() : 0; hGateTick(); }
  else if (ev === 'ans') hOnAns(p, d);
  else if (ev === 'spell') hOnSpell(p, d);
  else if (ev === 'bet') { if (H.phase === 'finintro' && !isFinalist(p) && H.fin && (d.to === H.fin.a || d.to === H.fin.b) && p.bet !== d.to) { p.bet = d.to; hLive(); hCast(); } }
  else if (ev === 'set' && H.phase === 'lobby') {
    if ([0, 1, 2].indexOf(d.fmt) >= 0) H.set.fmt = d.fmt;
    if ([0, 1, 2].indexOf(d.lvl) >= 0) H.set.lvl = d.lvl;
    if ([10, 15, 20].indexOf(d.dur) >= 0) H.set.dur = d.dur;
    hSave(); hFoot(); hCast();
  }
  else if (ev === 'go' && H.phase === 'lobby') startGame();
  else if (ev === 'again' && H.phase === 'final') toLobby();
  else if (ev === 'bye' && H.phase === 'lobby') { delete H.players[d.id]; hSave(); hLive(); hCast(); }
}

function hOnAns(p, d){
  var t = H.task; if (H.phase !== 'play' || !t || d.tk !== H.tk || !elig(p)) return;
  var g = t.g, x = d.d || {}, dur = t.dur, tot, n, ms;
  if (g === 'qcm') {
    if (p.an) return;
    var ch = x.ch | 0; if (ch < 0 || ch > 3) return;
    p.cur = { ch: ch, ms: Math.max(0, Math.min(dur, x.ms | 0)) }; p.an = true; SFX.ans();
    if (!H.firstDone) { H.firstDone = true; if (hList().filter(elig).length > 1) say(p.name + ' dégaine en premier !', 'smug', false); }
  }
  else if (g === 'estim') {
    if (p.an) return;
    var v = Number(x.v); if (!isFinite(v) || Math.abs(v) > 1e12) return;
    p.cur = { v: v, ms: Math.max(0, Math.min(dur, x.ms | 0)) }; p.an = true; SFX.ans();
  }
  else if (g === 'tri') {
    tot = (x.ok | 0) + (x.ko | 0);
    if (tot < p.pr || tot > t.pub.items.length || (x.ok | 0) < 0 || (x.ko | 0) < 0) return;
    p.cur = { ok: x.ok | 0, ko: x.ko | 0, ms: Math.max(0, Math.min(dur, x.ms | 0)) }; p.pr = tot;
    if (x.done || tot >= t.pub.items.length) p.an = true;
  }
  else if (g === 'course') {
    n = Math.max(0, Math.min(GOAL_RUN, x.n | 0)); if (n < p.pr) return;
    p.pr = n; ms = Math.max(0, Math.min(dur, x.ms | 0));
    if (!p.cur) p.cur = { n: 0, ms: 0, fin: 0 };
    p.cur.n = n; p.cur.ms = ms;
    if (n >= GOAL_RUN && !p.an) { p.an = true; p.cur.fin = ms; SFX.ans(); }
  }
  else if (g === 'reflex') {
    if (p.an) return;
    ms = x.ms | 0;
    if (ms >= 0 && !t.pub.lit) return;
    p.cur = { ms: ms < 0 ? -1 : Math.min(5000, ms) }; p.an = true; SFX.ans();
  }
  hLive();
  if (g === 'tri' || g === 'course') hCastSoon(); else hCast();
  var waiting = hList().filter(function(q){ return elig(q) && online(q) && !q.an; }).length;
  if (!waiting) after(endTask, g === 'course' ? 1200 : 700);
}

function logSpell(by, to, sp, r){
  H.log = { n: ++H.logN, by: by.id, to: to.id, sp: sp, r: r };
  var name = SP[sp].name;
  if (r === 'up') { SFX.shield(); toast(av(pv(by)) + esc(by.name) + ' lève un Bouclier'); var su = fill(pick(L.shield_up), { n: by.name }); say(su, 'smug', isFam(by) ? su : false); }
  else if (r === 'shield') { SFX.shield(); toast(av(pv(to)) + 'Bouclier de ' + esc(to.name) + ' ! ' + esc(name) + ' revient sur ' + esc(by.name) + av(pv(by))); say(pick(L.shield_hit), 'shock', true); }
  else if (r === 'ok') {
    SFX.spell(); toast(av(pv(by)) + esc(by.name) + ' jette ' + esc(name) + ' sur ' + esc(to.name) + av(pv(to)));
    var a = fill(pick(L.spell_cast), { n: by.name }), b = fill(pick(L.spell[sp]), { m: to.name });
    say(a + ' ' + b, 'smug', [isFam(by) ? a : pick(L.spell_castx), isFam(to) ? b : null]);
  }
}
function hOnSpell(p, d){
  if (d.z == null || d.z === p.z) return;
  var sp = String(d.sp), fin = inFinal();
  if (!SP[sp]) return;
  p.z = d.z;
  if (!castOpen() || p.c <= 0 || (fin && isFinalist(p))) { hCast(); return; }
  if (sp === 'bouclier') {
    if (fin || p.shield) { hCast(); return; }
    p.shield = true; p.c--; logSpell(p, p, sp, 'up');
  } else {
    var t = H.players[d.to];
    if (!t || t.id === p.id || (fin && !isFinalist(t))) { hCast(); return; }
    var q = H.pend[t.id] || (H.pend[t.id] = []);
    if (q.length >= 2) { H.log = { n: ++H.logN, by: p.id, to: t.id, sp: sp, r: 'full' }; hCast(); return; }
    p.c--;
    if (t.shield) { t.shield = false; var qb = H.pend[p.id] || (H.pend[p.id] = []); if (qb.length < 2 && !fin) qb.push(sp); logSpell(p, t, sp, 'shield'); }
    else { q.push(sp); logSpell(p, t, sp, 'ok'); }
  }
  hSave(); hLive(); hCast();
}

function toLobby(){ if (H.timer) clearTimeout(H.timer); H.gate = null; hGateUI(); H.si = -1; H.ti = -1; H.plan = []; H.task = null; H.fin = null; H.pend = {}; hList().forEach(function(p){ p.fr = 0; p.bet = null; }); confetti(false); setPhase('lobby'); say(L.again[0], 'happy', true); }

function startGame(){
  if (!hList().length) return;
  audioInit();
  var lv = H.set.lvl, f = lv ? function(q){ return q[1] === lv; } : null;
  H.plan = makePlan(H.set.fmt);
  var nq = 0; H.plan.forEach(function(s){ if (s.g === 'qcm') nq += s.n; if (s.g === 'final') nq += 13; });
  var qs = draw('Q', nq, f), qi = 0;
  H.plan.forEach(function(s){
    if (s.g === 'qcm') { s.items = qs.slice(qi, qi + s.n); qi += s.n; }
    else if (s.g === 'final') { s.items = qs.slice(qi, qi + 13); qi += 13; }
    else if (s.g === 'tri') s.items = draw('TRI', s.n);
    else if (s.g === 'estim') s.items = draw('EST', s.n);
  });
  hList().forEach(function(p){ p.score = 0; p.streak = 0; p.d = 0; p.ok = null; p.ch = -1; p.cur = null; p.an = false; p.pr = 0; p.note = ''; p.c = 2; p.shield = false; p.fx = []; p.bet = null; p.fr = 0; });
  H.si = -1; H.ti = -1; H.task = null; H.fin = null; H.pend = {}; H.res = null; H.gate = null; hGateUI(); confetti(false);
  setPhase('intro');
  say(pick(L.intro), 'happy', true);
  after(nextStage, T_INTRO);
}

function nextStage(){
  H.si++; H.ti = -1; H.task = null; H.res = null;
  var st = stg();
  if (!st || (st.g === 'final' && hList().length < 2)) { finish(); return; }
  setPhase('map'); SFX.map();
  var key = (st.g === 'qcm' && st.sp) ? 'qcmsp' : st.g, txt = L.rules[key];
  if (st.g === 'final') { say(txt, 'happy', true); after(finalIntro, talkMs(txt) + 1200); return; }
  var gl = pick(L.gate);
  say(txt, 'happy', H.si === 0 ? [txt, gl] : true);
  gate(nextTurn, 3500);
}
function nextTurn(){
  var st = stg();
  H.ti++;
  if (H.ti >= st.n) { endStage(); return; }
  startTask();
}
function endStage(){
  var r = hRanked(), half = Math.ceil(r.length / 2), nx = H.plan[H.si + 1];
  r.forEach(function(p, i){ p.c = Math.min(5, p.c + 1 + (r.length > 1 && i >= half ? 1 : 0)); });
  setPhase('scores');
  var lastP = r[r.length - 1];
  if (nx && nx.sp && nx.g === 'qcm') say(pick(L.charges), 'smug', true);
  else if (r.length > 1 && r[0].score === r[1].score) say(pick(L.tie), 'smug', true);
  else if (r.length > 2 && isFam(lastP) && H.si % 2 === 1) sayAbout(L.lastp, null, lastP, 'smug');
  else if (r.length) { var ll = fill(pick(L.lead), { n: r[0].name }); say(ll + ' ' + fmt(r[0].score) + ' points.', 'smug', isFam(r[0]) ? ll : pick(L.leadx)); }
  after(nextStage, T_SCORES);
}

function startTask(){
  var st = stg(), g = st.g === 'final' ? 'qcm' : st.g, t = { g: g }, pub, dur, raw, idx;
  H.tk++; H.res = null; H.firstDone = false;
  if (H.litT) { clearTimeout(H.litT); H.litT = null; }
  hList().forEach(function(p){ p.cur = null; p.an = false; p.pr = 0; p.d = 0; p.ok = null; p.note = ''; p.ch = -1; p.fx = []; });
  if (g === 'qcm') {
    raw = D.Q[st.g === 'final' ? st.items[H.fin.q++] : st.items[H.ti]]; idx = shuffle([0, 1, 2, 3]);
    t.ok = idx.indexOf(0); dur = H.set.dur * 1000;
    pub = { g: 'qcm', t: raw[2], c: idx.map(function(i){ return raw[3 + i]; }), cat: raw[0], dbl: st.dbl, fin: st.g === 'final' ? 1 : 0 };
    if (st.sp) hList().forEach(function(p){ if (elig(p)) p.fx = (H.pend[p.id] || []).slice(0, 2); });
    H.pend = {};
  } else if (g === 'tri') {
    raw = D.TRI[st.items[H.ti]];
    pub = { g: 'tri', t: raw[0], l: raw[1], r: raw[2], items: shuffle(raw[3].map(function(x){ return [x, 0]; }).concat(raw[4].map(function(x){ return [x, 1]; }))) };
    dur = 30000;
  } else if (g === 'estim') {
    raw = D.EST[st.items[H.ti]]; t.v = raw[1];
    pub = { g: 'estim', t: raw[0], u: raw[2] }; dur = 22000;
  } else if (g === 'course') {
    pub = { g: 'course', goal: GOAL_RUN, cd: 4500 }; dur = 4500 + 20000;
  } else {
    pub = { g: 'reflex', lit: 0, rd: H.ti + 1 }; dur = 60000;
  }
  t.pub = pub; t.dur = dur; H.task = t; H.t0 = Date.now(); H.tEnd = H.t0 + dur;
  setPhase('play');
  if (g === 'qcm') {
    SFX.q();
    var last = (st.g !== 'final' && H.ti === st.n - 1 && st.n > 2);
    say(last ? L.last[0] : (st.g === 'final' ? 'Duel ! Seuls les finalistes répondent.' : 'Question ' + (H.ti + 1) + ' sur ' + st.n + ' — ' + pub.cat + '. À vos téléphones !'), last ? 'shock' : 'happy', [pub.t]);
    after(endTask, dur + T_GRACE);
  } else if (g === 'tri') {
    SFX.q(); say('À gauche : ' + pub.l + '. À droite : ' + pub.r + '. Triez !', 'happy', [pub.t]);
    after(endTask, dur + T_GRACE);
  } else if (g === 'estim') {
    SFX.q(); say('Tapez votre chiffre sur le téléphone. Le plus proche gagne !', 'happy', [pub.t]);
    after(endTask, dur + T_GRACE);
  } else if (g === 'course') {
    say(L.course_go[0], 'shock', true);
    after(endTask, dur + T_GRACE);
  } else {
    var w = pick(L.reflex_wait); say(w, 'smug', true);
    H.litT = setTimeout(function(){
      H.litT = null;
      if (H.phase !== 'play' || H.task !== t) return;
      t.pub.lit = 1; H.tEnd = Date.now() + 2600; SFX.light(); stopVoice();
      hCast(); hLit(); after(endTask, 2600 + T_GRACE);
    }, talkMs(w) + 1200 + rnd(3500));
  }
}

function endTask(){
  if (H.phase !== 'play') return;
  if (H.litT) { clearTimeout(H.litT); H.litT = null; }
  var t = H.task, st = stg(), g = t.g, ps = hList().filter(elig), mult = st.dbl ? 2 : 1, dur = t.dur, sorted, best = null, nAns = 0, nOk = 0;
  ps.forEach(function(p){ p.d = 0; p.ok = false; p.note = ''; });
  if (g === 'qcm') {
    ps.forEach(function(p){
      p.ch = p.cur ? p.cur.ch : -1;
      if (p.cur) nAns++;
      if (p.cur && p.cur.ch === t.ok) {
        p.ok = true; nOk++; p.streak++;
        if (!best || p.cur.ms < best.cur.ms) best = p;
        if (st.g !== 'final') { var pts = 500 + Math.round(500 * (1 - p.cur.ms / dur)); if (p.streak >= 3) pts += 100; p.d = pts * mult; }
        p.note = 'Bonne réponse en ' + sec(p.cur.ms) + ' s';
      } else { p.streak = 0; p.note = p.cur ? 'Mauvaise réponse' : 'Pas de réponse'; }
    });
    H.res = { h: 'La bonne réponse', v: LETTERS[t.ok] + ' — ' + t.pub.c[t.ok], ok: t.ok };
  } else if (g === 'tri') {
    var N = t.pub.items.length;
    ps.forEach(function(p){
      var c = p.cur || { ok: 0, ko: 0, ms: dur };
      var pts = Math.max(0, c.ok * 100 - c.ko * 50);
      if (p.an && c.ok + c.ko >= N) pts += Math.round((c.ko ? 150 : 300) * (1 - c.ms / dur));
      p.d = pts; p.ok = c.ok >= N * 0.7; p.note = c.ok + ' / ' + N + ' bien triés' + (c.ko ? ', ' + c.ko + ' erreur' + (c.ko > 1 ? 's' : '') : '');
      if (p.cur) nAns++;
      if (p.d > 0 && (!best || p.d > best.d)) best = p;
    });
    H.res = { h: t.pub.t, v: 'Regarde la télé pour le corrigé' };
  } else if (g === 'estim') {
    sorted = ps.filter(function(p){ return p.cur; }).sort(function(a, b){ return Math.abs(a.cur.v - t.v) - Math.abs(b.cur.v - t.v) || a.cur.ms - b.cur.ms; });
    nAns = sorted.length;
    sorted.forEach(function(p, i){
      var gap = Math.abs(p.cur.v - t.v), same = i > 0 && Math.abs(sorted[i - 1].cur.v - t.v) === gap;
      p.pos = same ? sorted[i - 1].pos : i;
      p.d = (PTS[p.pos] || 50) + (gap === 0 ? 300 : 0); p.ok = p.pos === 0;
      p.note = 'Réponse : ' + fmt(p.cur.v) + (gap === 0 ? ' (pile !)' : ' (écart ' + fmt(Math.round(gap * 10) / 10) + ')');
    });
    ps.forEach(function(p){ if (!p.cur) p.note = 'Pas de réponse'; });
    best = sorted[0] || null;
    H.res = { h: 'La bonne réponse', v: fmt(t.v) + (t.pub.u ? ' ' + t.pub.u : '') };
  } else if (g === 'course') {
    sorted = ps.slice().sort(function(a, b){
      var fa = a.an ? 0 : 1, fb = b.an ? 0 : 1;
      return fa - fb || (a.an ? a.cur.fin - b.cur.fin : (b.pr - a.pr));
    });
    sorted.forEach(function(p, i){
      if (p.an) { p.d = PTS[i] || 50; p.ok = i === 0; p.note = 'Arrivé ' + ord(i + 1) + ' en ' + sec(Math.max(0, p.cur.fin - t.pub.cd)) + ' s'; nAns++; }
      else { p.d = Math.round(300 * p.pr / GOAL_RUN); p.note = p.pr + ' pas sur ' + GOAL_RUN; }
    });
    best = sorted[0] && sorted[0].an ? sorted[0] : null;
    H.res = { h: 'La Course des Cafards', v: best ? 'Victoire de ' + best.name : 'Personne à l\'arrivée' };
  } else {
    sorted = ps.filter(function(p){ return p.cur && p.cur.ms >= 0; }).sort(function(a, b){ return a.cur.ms - b.cur.ms; });
    sorted.forEach(function(p, i){ p.d = RX_PTS[i] || 30; p.ok = i === 0; p.note = (p.cur.ms / 1000).toFixed(3).replace('.', ',') + ' s'; });
    ps.forEach(function(p){ if (!p.cur) p.note = 'Trop lent'; else if (p.cur.ms < 0) p.note = 'Grillé ! Trop tôt'; });
    nAns = sorted.length; best = sorted[0] || null;
    H.res = { h: 'Lumière ! Manche ' + t.pub.rd, v: best ? best.name + ' en ' + best.note : 'Personne' };
  }
  ps.forEach(function(p){ p.score += p.d; });

  var isFin = st.g === 'final', pre = null;
  if (isFin) {
    var F = H.fin, pa = H.players[F.a], pb = H.players[F.b], w = null;
    if (pa.ok && pb.ok) w = pa.cur.ms <= pb.cur.ms ? pa : pb; else if (pa.ok) w = pa; else if (pb.ok) w = pb;
    if (w) { if (w === pa) F.sa++; else F.sb++; w.note = 'Marque le point !'; }
    [pa, pb].forEach(function(p){ if (p !== w && p.ok) p.note = 'Bonne réponse, mais trop lent'; });
    hList().forEach(function(p){ if (!isFinalist(p)) p.c = Math.min(3, p.c + 1); });
    best = w;
  }
  setPhase('reveal');
  if (g === 'qcm') {
    pre = { txt: 'Réponse ' + LETTERS[t.ok] + ' : ' + t.pub.c[t.ok] + '.', vox: L.ans[t.ok] };
    if (nOk) SFX.reveal(); else SFX.fail();
    if (isFin) {
      if (!best) { var fn = pick(L.fin_none); say(pre.txt + ' ' + fn, 'shock', [pre.vox, fn]); }
      else {
        var sc = best.id === H.fin.a ? H.fin.sa : H.fin.sb;
        if (sc === FIN_GOAL - 1) sayAbout(L.fin_match, L.fin_pointx, best, 'shock', pre); else sayAbout(L.fin_point, L.fin_pointx, best, 'happy', pre);
      }
    }
    else if (!nAns || !nOk || (nOk === ps.length && ps.length > 1)) {
      var quip = pick(!nAns ? L.silent : (!nOk ? L.none : L.allok));
      say(pre.txt + ' ' + quip, nOk ? 'smug' : 'shock', [pre.vox, quip]);
    }
    else {
      var hot = ps.filter(function(p){ return p.ok && p.streak === 3; })[0];
      if (nOk === 1 && ps.length > 2) sayAbout(L.lone, L.lonex, best, 'shock', pre);
      else if (hot) sayAbout(L.streak, L.streakx, hot, 'shock', pre);
      else sayAbout(L.fast, L.fastx, best, 'happy', pre);
    }
  } else {
    if (best) SFX.reveal(); else SFX.fail();
    if (g === 'tri') { if (best && best.cur && best.cur.ok >= 7) sayAbout(L.tri_win, L.leadx, best, 'happy'); else say(pick(L.tri_bad), 'shock', true); }
    else if (g === 'estim') { if (!best) say(pick(L.est_none), 'shock', true); else if (best.cur.v === t.v) sayAbout(L.est_exact, L.fastx, best, 'shock'); else sayAbout(L.est_win, L.fastx, best, 'happy'); }
    else if (g === 'course') { if (best) sayAbout(L.course_win, L.fastx, best, 'happy'); else say(L.reflex_bad[1], 'shock', true); }
    else { if (best) sayAbout(L.reflex_win, L.fastx, best, 'smug'); else say(pick([L.reflex_bad[0], L.reflex_bad[2]]), 'shock', true); }
  }
  var wait = (T_REVEAL[g] || 6500) + (isFin ? 1500 : 0);
  if (isFin) { if (finOver()) after(finish, wait); else gate(startTask, 3500); }
  else if (H.ti >= st.n - 1) after(nextTurn, wait);
  else gate(nextTurn, 3500);
}

function finalIntro(){
  var r = hRanked(), on = r.filter(online);
  if (on.length < 2) on = r;
  if (on.length < 2) { finish(); return; }
  H.fin = { a: on[0].id, b: on[1].id, sa: 0, sb: 0, q: 0 };
  H.pend = {};
  hList().forEach(function(p){ p.bet = null; p.shield = false; if (!isFinalist(p)) p.c = Math.max(p.c, 2); });
  setPhase('finintro');
  var a = on[0], b = on[1], t = fill(L.fin_intro[0], { n: a.name, m: b.name });
  say(t, 'shock', (isFam(a) && isFam(b)) ? t : L.fin_introx[0]);
  gate(startTask, 4000);
}

function finish(){
  if (H.fin && stg() && stg().g === 'final') {
    var F = H.fin, pa = H.players[F.a], pb = H.players[F.b];
    var w = F.sa > F.sb ? pa : (F.sb > F.sa ? pb : (pa.score >= pb.score ? pa : pb)), l = w === pa ? pb : pa;
    w.fr = 1; l.fr = 2;
    var top = 0, up = function(x){ return Math.ceil(x / 100) * 100; };
    hList().forEach(function(p){ p.note = ''; p.d = 0; });
    hList().forEach(function(p){
      if (isFinalist(p)) return;
      if (p.bet && p.bet === w.id) { p.score += 500; p.note = 'Pari gagné : +500'; p.d = 500; }
      if (p.score > top) top = p.score;
    });
    /* Le vainqueur de la finale est champion, le perdant deuxième : les primes garantissent que les points le reflètent. */
    l.d = Math.max(600, up(top + 100 - l.score)); l.score += l.d; l.note = 'Prime de finaliste : +' + fmt(l.d);
    w.d = Math.max(1500, up(l.score + 100 - w.score)); w.score += w.d; w.note = 'Prime de champion : +' + fmt(w.d);
  }
  var r = hRanked();
  setPhase('final');
  SFX.win(); confetti(true);
  if (r.length > 1 && !r[0].fr && r[0].score === r[1].score) say(L.wintie[0], 'happy', true);
  else if (r.length) sayAbout(L.win, L.winx, r[0], 'happy');
}

/* ----- Rendu TV ----- */
function say(txt, mood, spoken){
  var b = $('bub'), t = $('bubT'), r = $('roach');
  if (!b) return;
  t.textContent = txt;
  b.className = 'bubble'; void b.offsetWidth; b.className = 'bubble pop';
  var dur = Math.min(9000, 1200 + txt.length * 55);
  H.talkUntil = Date.now() + dur;
  r.className = 'roachbox talking mood-' + (mood || 'happy');
  if (H.talkT) clearTimeout(H.talkT);
  H.talkT = setTimeout(function(){ r.className = 'roachbox mood-' + (mood === 'shock' ? 'smug' : (mood || 'happy')); }, dur);
  if (spoken === true) speak(txt); else if (spoken) speak(spoken);
}
function toast(html){
  var el = $('toast'); if (!el) return;
  el.innerHTML = html; el.className = ''; void el.offsetWidth; el.className = 'on';
  if (H.toastT) clearTimeout(H.toastT);
  H.toastT = setTimeout(function(){ el.className = ''; }, 4200);
}
function hShell(){
  $app.innerHTML = '<div class="tvw"><div class="tv-left"><div class="bubble" id="bub"><span id="bubT"></span></div>' +
    '<div class="roachbox mood-happy" id="roach">' + roachSVG() + '</div><div class="nameplate">Gégé le Cafard</div></div>' +
    '<div class="tv-right"><div class="top"><div class="logo">LE GRAND QUIZ DU CAFARD</div><div class="top-r"><span class="qc" id="qc"></span>Salle<b>' + H.code + '</b></div></div>' +
    '<div class="stage" id="stage"></div></div>' +
    '<div class="ctl"><button id="bSnd">Bruitages : oui</button><button id="bVox">Voix : oui</button><button id="bMus">Musique : oui</button><button id="bNew">Nouvelle salle</button></div><div id="toast"></div><div id="confetti"></div>' +
    '<div id="gate"><i class="fill"></i><div class="gt">Maintenez tous le bouton PRÊT</div><div class="gp" id="gateP"></div></div>' +
    '<div id="unlock" style="display:none;position:fixed;left:50%;top:4.4rem;transform:translateX(-50%);z-index:9;white-space:nowrap;background:#ffd166;color:#1a1433;font-weight:bold;font-size:1.5rem;padding:.7rem 1.4rem;border-radius:.8rem;cursor:pointer">Son bloqué par le navigateur : cliquez sur cette page (ou touche OK) pour l\'activer</div></div>';
  $('bSnd').onclick = function(){ soundOn = !soundOn; this.textContent = 'Bruitages : ' + (soundOn ? 'oui' : 'non'); audioInit(); };
  $('bVox').onclick = function(){ voiceOn = !voiceOn; this.textContent = 'Voix : ' + (voiceOn ? 'oui' : 'non'); if (!voiceOn) stopVoice(); };
  $('bMus').onclick = function(){ musicOn = !musicOn; this.textContent = 'Musique : ' + (musicOn ? 'oui' : 'non'); hMusic(); };
  $('gate').onclick = hGateFire;
  $('bNew').onclick = function(){ try { localStorage.removeItem('cafard_host2'); } catch (e) {} location.href = location.pathname + '?tv&new'; };
}
function joinUrl(){ return location.origin + location.pathname; }
function chips(ps, fn){ return ps.map(function(p){ var x = fn ? fn(p) : {}; return '<div class="pchip ' + (x.cls || '') + '">' + av(pv(p)) + esc(p.name) + (x.html || '') + '</div>'; }).join(''); }
function fxTags(p){ return (p.fx || []).map(function(s){ return '<span class="tag">' + esc(SP[s].name) + '</span>'; }).join('') + (p.shield ? '<span class="tag sh">Bouclier</span>' : ''); }
function tileHTML(q, okIdx, ps){
  var h = '<div class="tiles">';
  for (var i = 0; i < 4; i++) {
    var cls = 'tile c' + i, who = '';
    if (okIdx >= 0) { cls += (i === okIdx ? ' good' : ' bad'); ps.forEach(function(p){ if (p.ch === i) who += av(pv(p)); }); }
    h += '<div class="tilew"><div class="' + cls + '"><span class="let">' + LETTERS[i] + '</span><span class="tx">' + esc(q.c[i]) + '</span><div class="who">' + who + '</div></div></div>';
  }
  return h + '</div>';
}
function scoreRows(r, compact){
  var max = Math.max(1, r.length ? r[0].score : 1);
  r.forEach(function(p){ if (p.score > max) max = p.score; });
  return r.map(function(p){
    return '<div class="srow' + (compact ? ' compact' : '') + '"><span class="rg">' + p.rank + '.</span>' + av(pv(p)) + '<span class="nm">' + esc(p.name) + '</span>' +
      '<span class="barw"><span class="bar" data-w="' + Math.round(100 * p.score / max) + '" style="display:block;background:' + COLORS[p.av % COLORS.length] + '"></span></span>' +
      '<span class="sc">' + fmt(p.score) + '</span>' + (compact ? '' : '<span class="dl z">' + (p.c ? p.c + ' sort' + (p.c > 1 ? 's' : '') : '') + '</span>') + '</div>';
  }).join('');
}
function resRows(ps){
  return ps.slice().sort(function(a, b){ return b.d - a.d; }).map(function(p){
    return '<div class="prow">' + av(pv(p)) + '<span class="nm">' + esc(p.name) + '</span><span class="nt">' + esc(p.note || '') + '</span><span class="dl' + (p.d ? '' : ' z') + '">' + (p.d ? '+' + fmt(p.d) : '—') + '</span></div>';
  }).join('');
}
function growBars(){ setTimeout(function(){ each('.bar[data-w]', function(b){ b.style.width = b.getAttribute('data-w') + '%'; }); }, 60); }
function duelHTML(){
  var F = H.fin, a = H.players[F.a], b = H.players[F.b];
  var pips = function(n){ var h = '<div class="pips">'; for (var i = 0; i < FIN_GOAL; i++) h += '<i class="' + (i < n ? 'on' : '') + '"></i>'; return h + '</div>'; };
  return '<div class="duel"><div class="fz r">' + av(pv(a)) + '<div>' + esc(a.name) + pips(F.sa) + '</div></div><div class="sc">' + F.sa + ' – ' + F.sb + '</div><div class="fz">' + av(pv(b)) + '<div>' + esc(b.name) + pips(F.sb) + '</div></div></div>';
}
function mapHTML(){
  var n = H.plan.length, pts = [], h = '', i, x, y;
  for (i = 0; i < n; i++) { x = (i + 0.5) / n * 100; y = (i % 2) ? 66 : 30; pts.push([x, y]); }
  h += '<div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="' + pts.map(function(p){ return p[0] + ',' + p[1]; }).join(' ') + '" fill="none" stroke="#5d50a8" stroke-dasharray="14 10" vector-effect="non-scaling-stroke" style="stroke-width:5px"/></svg>';
  for (i = 0; i < n; i++) {
    var s = H.plan[i], cls = i < H.si ? ' done' : (i === H.si ? ' cur' : '');
    h += '<div class="node' + cls + '" style="left:' + pts[i][0] + '%;top:' + pts[i][1] + '%"><div class="dot">' + (i < H.si ? '✓' : (i + 1)) + '</div><div class="pl">' + esc(s.place) + '</div><div class="gm">' + esc(s.title) + '</div></div>';
  }
  return h + '</div>';
}
function timerHTML(hidden){ return hidden ? '<div class="timer" style="visibility:hidden"><div class="tbarw"></div><div class="tnum">0</div></div>' : '<div class="timer"><div class="tbarw"><div class="tbar" id="tbar"></div></div><div class="tnum" id="tnum"></div></div>'; }
function runTimer(){
  var bar = $('tbar'), num = $('tnum'); if (!bar) return;
  var left = Math.max(0, H.tEnd - Date.now()), lastSec = -1;
  bar.style.width = (100 * left / H.task.dur) + '%'; void bar.offsetWidth;
  bar.style.transition = 'width ' + left + 'ms linear'; bar.style.width = '0%';
  var upd = function(){
    var s = Math.max(0, Math.ceil((H.tEnd - Date.now()) / 1000));
    if (s !== lastSec) { lastSec = s; num.textContent = s; if (s <= 5) { num.className = 'tnum hot'; if (s > 0) SFX.tick(); } }
  };
  upd(); H.tick = setInterval(upd, 200);
}
function hStage(){
  var st = $('stage'), ph = H.phase, sg = stg(), t = H.task, h = '', ps, i;
  if (H.tick) { clearInterval(H.tick); H.tick = null; }
  st.className = 'stage';
  $('qc').textContent = (sg && ph !== 'lobby' && ph !== 'final' && ph !== 'intro') ? 'Étape ' + (H.si + 1) + '/' + H.plan.length + ' · ' + sg.place : '';
  if (ph === 'lobby') {
    st.innerHTML = '<div class="lobby"><div class="join"><div class="qr" id="qr"></div><div class="joininfo"><div class="h1">Rejoignez la partie !</div>' +
      '<div class="step">Scannez le QR code avec votre téléphone, ou ouvrez :</div><div class="url">' + esc(location.host + location.pathname) + '</div>' +
      '<div class="step">puis entrez le code</div><div class="bigcode">' + H.code + '</div></div></div>' +
      '<div class="plist" id="plist"></div><div class="lobbyfoot"><span id="setline"></span><button id="bGo">Lancer la partie</button></div></div>';
    try { var g = window.__qr(0, 'M'); g.addData(joinUrl() + '?r=' + H.code); g.make(); $('qr').innerHTML = g.createSvgTag({ scalable: true, margin: 1 }); }
    catch (e) { $('qr').style.display = 'none'; }
    $('bGo').onclick = startGame;
  }
  else if (ph === 'intro') {
    st.innerHTML = '<div class="center"><div class="h1">Le Grand Tournoi du Cafard</div><div class="h2">' + H.plan.length + ' étapes · ' + esc(FMT[H.set.fmt]) + ' · niveau ' + LVL[H.set.lvl].toLowerCase() + '<br>Gardez votre téléphone en main !</div></div>';
  }
  else if (ph === 'map') {
    var key = (sg.g === 'qcm' && sg.sp) ? 'qcmsp' : sg.g;
    st.innerHTML = mapHTML() + '<div class="mstep">Étape ' + (H.si + 1) + ' sur ' + H.plan.length + ' — ' + esc(sg.place) + '</div><div class="mtitle">' + esc(sg.title) + '</div>' +
      '<div class="mrules">' + esc(L.rules[key]) + '</div><div class="mini" id="plist"></div>';
  }
  else if (ph === 'finintro') {
    var F = H.fin, a = H.players[F.a], b = H.players[F.b];
    st.innerHTML = '<div class="sh">La Grande Finale — premier à ' + FIN_GOAL + ' points</div><div class="vs"><div class="fz">' + av(pv(a)) + '<div class="nm">' + esc(a.name) + '</div><div class="bets" id="betA"></div></div>' +
      '<div class="mid">VS</div><div class="fz">' + av(pv(b)) + '<div class="nm">' + esc(b.name) + '</div><div class="bets" id="betB"></div></div></div>' +
      '<div class="mrules" style="text-align:center;max-width:none">' + (hList().length > 2 ? 'Spectateurs : pariez sur votre champion et jetez des sorts à son adversaire !' : 'Que le meilleur gagne !') + '</div>';
  }
  else if (ph === 'play' || ph === 'reveal') {
    var rev = ph === 'reveal', q = t.pub, g = t.g;
    ps = hList().filter(elig);
    if (g === 'qcm') {
      h = (q.fin ? duelHTML() : '<div class="qmeta"><span class="cat">' + esc(q.cat) + '</span>' + (q.dbl ? '<span class="dbl">Points doublés !</span>' : '') + (sg.sp ? '<span class="cat" style="margin-left:.8rem;background:#d63384">Sorts actifs</span>' : '') + '</div>') +
        '<div class="qtext' + (q.t.length > 70 ? ' long' : '') + '">' + esc(q.t) + '</div>' + timerHTML(rev) + tileHTML(q, rev ? t.ok : -1, ps) + '<div class="answered" id="plist"></div>';
    } else if (g === 'tri') {
      if (!rev) {
        h = '<div class="qmeta"><span class="cat">Le Grand Tri</span></div><div class="qtext">' + esc(q.t) + '</div>' + timerHTML(false) +
          '<div class="sides"><div class="side sl">◀ ' + esc(q.l) + '</div><div class="side sr">' + esc(q.r) + ' ▶</div></div><div id="prog">' +
          ps.map(function(p){ return '<div class="prow" data-pid="' + p.id + '">' + av(pv(p)) + '<span class="nm">' + esc(p.name) + '</span><span class="barw"><span class="bar" style="background:' + COLORS[p.av % COLORS.length] + '"></span></span><span class="ct">0 / ' + q.items.length + '</span></div>'; }).join('') + '</div>';
      } else {
        var col = function(side){ return '<ul>' + q.items.filter(function(it){ return it[1] === side; }).map(function(it){ return '<li>' + esc(it[0]) + '</li>'; }).join('') + '</ul>'; };
        h = '<div class="qmeta"><span class="cat">Le Grand Tri — corrigé</span></div><div class="sides" style="margin-top:.2rem"><div class="side sl">' + esc(q.l) + col(0) + '</div><div class="side sr">' + esc(q.r) + col(1) + '</div></div>' + resRows(ps);
      }
    } else if (g === 'estim') {
      h = '<div class="qmeta"><span class="cat">Le Juste Chiffre</span></div><div class="qtext' + (q.t.length > 70 ? ' long' : '') + '">' + esc(q.t) + '</div>';
      if (!rev) h += timerHTML(false) + '<div class="mrules">Tapez votre estimation sur le téléphone' + (q.u ? ' (en ' + esc(q.u) + ')' : '') + '. Le plus proche gagne.</div><div class="answered" id="plist"></div>';
      else h += '<div class="truth">' + fmt(t.v) + ' <small>' + esc(q.u) + '</small></div>' + resRows(ps);
    } else if (g === 'course') {
      if (!rev) {
        h = '<div class="qmeta"><span class="cat">La Course des Cafards</span></div><div class="cdbig" id="cd"></div><div id="lanes">' +
          ps.map(function(p){ return '<div class="lane"><div class="run" data-pid="' + p.id + '">' + av(pv(p)) + esc(p.name) + '</div></div>'; }).join('') + '</div><div class="mrules" style="margin-top:.6rem">Tapez GAUCHE, DROITE, GAUCHE, DROITE… ' + GOAL_RUN + ' pas jusqu\'au frigo !</div>';
      } else h = '<div class="sh">La Course des Cafards — arrivée</div>' + resRows(ps);
    } else {
      if (!rev) h = '<div class="qmeta"><span class="cat">Lumière ! — manche ' + q.rd + ' / ' + sg.n + '</span></div><div class="dark" id="dark">Chut…<br>Attendez la lumière</div><div class="answered" id="plist"></div>';
      else h = '<div class="sh">Lumière ! — manche ' + q.rd + '</div>' + resRows(ps);
    }
    st.innerHTML = h;
    st.className = 'stage' + (g === 'qcm' && q.fin ? ' finq' : '');
    if (!rev) {
      if (g !== 'course' && g !== 'reflex') runTimer();
      if (g === 'course') {
        var cd = $('cd'), lastC = -1;
        var updC = function(){
          var left = t.pub.cd - (Date.now() - H.t0), s = Math.ceil(left / 1000);
          if (left <= 0) { if (lastC !== 0) { lastC = 0; cd.textContent = 'PARTEZ !'; SFX.start(); setTimeout(function(){ if (cd.parentNode) cd.style.display = 'none'; }, 900); } return; }
          if (s !== lastC) { lastC = s; cd.textContent = s > 3 ? 'Prêts ?' : s; if (s <= 3) SFX.go(); }
        };
        updC(); H.tick = setInterval(updC, 100);
      }
      if (g === 'reflex' && q.lit) hLit();
    }
  }
  else if (ph === 'scores') {
    st.innerHTML = '<div class="scores"><div class="sh">Classement après l\'étape ' + (H.si + 1) + '</div>' + scoreRows(hRanked(), false) + '</div>';
    growBars();
  }
  else if (ph === 'final') {
    var r = hRanked(), pod = function(p, k){
      return p ? '<div class="pod p' + k + '">' + av(pv(p)) + '<div class="nm">' + esc(p.name) + '</div><div class="sc">' + fmt(p.score) + ' pts</div>' + (p.fr && p.note ? '<div class="pn">' + esc(p.note) + '</div>' : '') + '<div class="blk">' + k + '</div></div>' : '';
    };
    st.innerHTML = '<div class="final"><div class="sh">Podium final</div><div class="podium">' + pod(r[1], 2) + pod(r[0], 1) + pod(r[2], 3) + '</div>' +
      '<div class="rest">' + scoreRows(r.slice(3), true) + '</div></div>';
    growBars();
  }
  hLive();
}
function hLit(){ var d = $('dark'); if (d) { d.className = 'dark lit'; d.textContent = 'LUMIÈRE !'; } }
function hLive(){
  var ph = H.phase, el = $('plist'), ps = hList(), t = H.task;
  if (ph === 'lobby') {
    if (el) el.innerHTML = ps.length ? chips(ps, function(p){ return { cls: online(p) ? '' : 'off' }; }) : '<div class="pchip" style="background:none;color:#b9b3d6">En attente de joueurs…</div>';
    hFoot();
  }
  else if (ph === 'map') { if (el) el.innerHTML = chips(hRanked(), function(p){ return { html: '<b>' + fmt(p.score) + '</b>' + (p.c && castOpen() ? '<span class="tag">' + p.c + ' sort' + (p.c > 1 ? 's' : '') + '</span>' : '') + (p.shield ? '<span class="tag sh">Bouclier</span>' : '') }; }); }
  else if (ph === 'finintro') {
    var A = '', B = '';
    ps.forEach(function(p){ if (p.bet === H.fin.a) A += av(pv(p)); else if (p.bet === H.fin.b) B += av(pv(p)); });
    if ($('betA')) { $('betA').innerHTML = A; $('betB').innerHTML = B; }
  }
  else if (ph === 'play' && t) {
    ps = ps.filter(elig);
    if (t.g === 'qcm' || t.g === 'estim' || t.g === 'reflex') {
      if (el) el.innerHTML = chips(ps, function(p){ return { cls: p.an ? 'lit' : (online(p) ? '' : 'off'), html: t.g === 'qcm' ? fxTags(p) : '' }; });
    } else if (t.g === 'tri') {
      each('#prog .prow', function(row){ var p = H.players[row.getAttribute('data-pid')]; if (!p) return; var N = t.pub.items.length;
        row.querySelector('.bar').style.width = (100 * p.pr / N) + '%'; row.querySelector('.ct').textContent = p.an ? 'Terminé !' : p.pr + ' / ' + N; });
    } else if (t.g === 'course') {
      each('#lanes .run', function(run){ var p = H.players[run.getAttribute('data-pid')]; if (!p) return; run.style.left = (84 * p.pr / GOAL_RUN) + '%'; });
    }
  }
  else if (ph === 'reveal' && t && t.g === 'qcm') {
    if (el) el.innerHTML = chips(hList().filter(elig), function(p){ return { html: '<span class="gain' + (p.ok ? '' : ' z') + '">' + (p.d ? '+' + fmt(p.d) : (p.ok ? '✓' : (p.ch < 0 ? '…' : '✗'))) + '</span>' }; });
  }
}
function hFoot(){
  var el = $('setline'); if (!el) return;
  el.textContent = FMT[H.set.fmt] + ' (' + FMT_INFO[H.set.fmt] + ') · niveau ' + LVL[H.set.lvl].toLowerCase() + ' · ' + H.set.dur + ' s par question. Réglages et lancement depuis un téléphone.';
  var b = $('bGo'); if (b) b.style.visibility = hList().length ? 'visible' : 'hidden';
}
function confetti(on){
  var el = $('confetti'); if (!el) return;
  var h = '';
  if (on) for (var i = 0; i < 70; i++) h += '<i style="left:' + rnd(100) + '%;background:' + pick(COLORS) + ';animation-duration:' + (2.5 + Math.random() * 3).toFixed(2) + 's;animation-delay:' + (Math.random() * 3).toFixed(2) + 's"></i>';
  el.innerHTML = h;
}

/* =====================================================================
   TÉLÉPHONE = joueur
   ===================================================================== */
var P = null;
function playerStart(){
  var me = load('cafard_me') || {};
  if (!me.id || !/^[a-z0-9]{4,24}$/i.test(me.id)) me.id = 'p' + Date.now().toString(36) + rnd(1e6).toString(36);
  if (me.a == null) me.a = rnd(COLORS.length);
  me.k = ck(me.k);
  P = { me: me, room: (param('r') || me.room || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4), joined: false, up: false, S: null, lastState: 0,
        my: null, shown: null, key: '', timers: [], offs: [], fx: null, tri: null, run: null, rx: null, sel: null, cast: null, msg: '', logSeen: 0, hit: '', bet: null };
  if (param('r') && me.n && me.room === P.room) { pJoin(); } else { pForm(); }
}
function pForm(){
  var me = P.me;
  $app.innerHTML = '<div class="ph"><div class="ph-mid"><div style="width:120px;height:144px;margin:0 auto" class="mood-happy">' + roachSVG() + '</div>' +
    '<h2>Le Grand Quiz du Cafard</h2><div class="card"><label class="lbl">Qui es-tu ?</label><div class="chars" id="fK">' + CHARS.map(function(c, i){ return '<button data-k="' + i + '" class="' + (i === me.k ? 'on' : '') + '"><img src="av/' + i + '.jpg" alt=""><span>' + c + '</span></button>'; }).join('') + '</div>' +
    '<label class="lbl">Ton prénom (ou un invité)</label><input class="fld" id="fN" maxlength="12" autocomplete="off" value="' + esc(me.n || '') + '">' +
    '<label class="lbl">Code affiché sur la télé</label><input class="fld code" id="fR" maxlength="4" autocomplete="off" autocapitalize="characters" value="' + esc(P.room) + '">' +
    '<label class="lbl">Ta couleur</label><div class="colors" id="fC">' + COLORS.map(function(c, i){ return '<button data-i="' + i + '" class="' + (i === me.a ? 'on' : '') + '" style="background:' + c + '"></button>'; }).join('') + '</div>' +
    '<button class="bigbtn alt" id="fGo">Entrer dans la partie</button></div></div></div>';
  $('fC').onclick = function(e){ var i = e.target.getAttribute('data-i'); if (i == null) return; me.a = +i; each('#fC button', function(b){ b.className = (+b.getAttribute('data-i') === me.a) ? 'on' : ''; }); };
  $('fK').onclick = function(e){
    var b = e.target; while (b && b !== this && !b.getAttribute('data-k')) b = b.parentNode;
    if (!b || b === this) return;
    var k = +b.getAttribute('data-k'), cur = $('fN').value.trim();
    me.k = (me.k === k) ? -1 : k;
    if (me.k >= 0 && (!cur || CHARS.indexOf(cur) >= 0)) $('fN').value = CHARS[k];
    each('#fK button', function(x){ x.className = (+x.getAttribute('data-k') === me.k) ? 'on' : ''; });
  };
  $('fGo').onclick = function(){
    var n = $('fN').value.replace(/\s+/g, ' ').trim().slice(0, 12), r = $('fR').value.toUpperCase().replace(/[^A-Z]/g, '');
    if (!n) { $('fN').focus(); return; }
    if (r.length !== 4) { $('fR').focus(); return; }
    me.n = n; P.room = r; pJoin();
  };
}
function pJoin(){
  P.me.room = P.room; save('cafard_me', P.me);
  P.joined = true; P.joinAt = Date.now(); wake(); pHoldInit();
  P.relay = new Relay(P.room, pOnMsg, function(up){ P.up = up; if (up) pHi(); pRender(); });
  setInterval(pHi, 3000);
  setInterval(pTick, 400);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) { wake(); P.relay.kick(); pHi(); } });
  pRender();
}
function pHoldInit(){
  var hb = document.createElement('div'); hb.id = 'holdbar';
  hb.innerHTML = '<i></i><b id="holdT"></b><span id="holdS"></span>';
  document.body.appendChild(hb);
  var set = function(v){ if (P.hold === v) return; P.hold = v; if (P.relay) pSend('rdy', { v: v ? 1 : 0 }); if (v) buzz(25); pHoldUI(); };
  if (window.PointerEvent) {
    hb.addEventListener('pointerdown', function(e){ e.preventDefault(); P.holdId = e.pointerId; set(true); });
    var upP = function(e){ if (P.hold && e.pointerId === P.holdId) set(false); };
    window.addEventListener('pointerup', upP); window.addEventListener('pointercancel', upP);
  } else {
    hb.addEventListener('touchstart', function(e){ e.preventDefault(); set(true); });
    hb.addEventListener('touchend', function(){ set(false); }); hb.addEventListener('touchcancel', function(){ set(false); });
    hb.addEventListener('mousedown', function(){ set(true); }); window.addEventListener('mouseup', function(){ set(false); });
  }
  hb.addEventListener('contextmenu', function(e){ e.preventDefault(); });
  setInterval(function(){ if (P.hold && P.S && P.S.gt) pSend('rdy', { v: 1 }); }, 350);
}
function pHoldUI(){
  var hb = $('holdbar'), S = P.S; if (!hb) return;
  var show = !!(S && S.gt && Date.now() - P.lastState < 7000);
  hb.style.display = show ? 'block' : 'none';
  document.body.className = show ? 'hashold' : '';
  if (!show) { P.hold = false; return; }
  var wait = S.P.filter(function(p){ return p.on && !p.h && p.id !== P.me.id; }).map(function(p){ return p.n; });
  hb.className = (P.hold ? 'on' : '') + (S.gt === 2 && P.hold ? ' go' : '');
  $('holdT').textContent = !P.hold ? 'MAINTIENS ICI quand tu es prêt' : (S.gt === 2 ? 'C\'est parti !' : (wait.length ? 'Ne lâche pas…' : 'Tout le monde est prêt…'));
  $('holdS').textContent = !P.hold ? 'La suite démarre quand tout le monde appuie en même temps' : (wait.length ? 'On attend : ' + wait.join(', ') : '');
}
function pHi(){ if (P.relay) P.relay.send('hi', { id: P.me.id, n: P.me.n, a: P.me.a, k: P.me.k }); }
function pSend(ev, extra){ var d = extra || {}; d.id = P.me.id; return P.relay.send(ev, d); }
function pFind(id){ var S = P.S; if (!S) return null; for (var i = 0; i < S.P.length; i++) if (S.P[i].id === id) return S.P[i]; return null; }
function pMe(){ return pFind(P.me.id); }
function pFinalist(){ var S = P.S; return !!(S && S.fin && (S.fin.a === P.me.id || S.fin.b === P.me.id)); }
function pSpect(){ var S = P.S; return !!(S && S.fin && !pFinalist()); }
function pElapsed(){ return P.shown ? Math.round(P.shown.base + (Date.now() - P.shown.at)) : 0; }
function pOnMsg(ev, d){
  if (ev !== 'state' || !d || !d.P) return;
  var prev = P.S; P.S = d; P.lastState = Date.now();
  if (d.ph === 'play' && (!P.shown || P.shown.tk !== d.tk)) {
    P.shown = { tk: d.tk, at: Date.now(), base: Math.max(0, (d.dur || 0) - (d.left || 0)) };
    if (d.task && d.task.g === 'reflex') P.shown.base = 0;
    P.my = null; P.fx = null; P.tri = null; P.run = null; P.rx = null;
  }
  if (d.ph === 'play' && d.task && d.task.g === 'reflex' && d.task.lit) {
    if (!P.rx || P.rx.tk !== d.tk) P.rx = { tk: d.tk, litAt: 0, sent: null };
    if (!P.rx.litAt) { P.rx.litAt = Date.now(); buzz(40); }
  }
  if (d.ph === 'reveal' && (!prev || prev.ph !== 'reveal')) { var m = pMe(); if (m && (!d.fin || pFinalist())) buzz(m.ok ? [60, 40, 60] : 300); }
  if (d.log && d.log.n !== P.logSeen) {
    P.logSeen = d.log.n;
    var by = pFind(d.log.by), to = pFind(d.log.to), sn = SP[d.log.sp] ? SP[d.log.sp].name : '';
    if (d.log.r === 'ok' && d.log.to === P.me.id) { P.hit = (by ? by.n : 'Quelqu\'un') + ' t\'a jeté : ' + sn + ' !'; buzz([80, 60, 80, 60, 200]); }
    else if (d.log.r === 'shield' && d.log.by === P.me.id) { P.hit = 'Bouclier de ' + (to ? to.n : '') + ' ! Ton sort te revient…'; buzz(300); }
    else if (d.log.r === 'shield' && d.log.to === P.me.id) P.hit = 'Ton bouclier a renvoyé ' + sn + ' à ' + (by ? by.n : '') + ' !';
    if (d.log.by === P.me.id) {
      if (d.log.r === 'ok') P.msg = sn + ' lancé sur ' + (to ? to.n : '') + ' !';
      else if (d.log.r === 'full') P.msg = (to ? to.n : 'Ce joueur') + ' est déjà bien assez ensorcelé.';
      else if (d.log.r === 'up') P.msg = 'Bouclier levé !';
    }
  }
  if (d.ph === 'play') { P.msg = ''; P.sel = null; P.hit = ''; }
  if (d.ph === 'lobby' || d.ph === 'intro') { P.my = null; P.hit = ''; P.msg = ''; P.bet = null; }
  pRender();
}
function pTick(){
  var S = P.S, m = pMe();
  if (S && S.ph === 'play' && P.my && P.my.tk === S.tk) {
    var g = S.task.g, need = false;
    if (g === 'tri' || g === 'course') need = !m || (m.pr | 0) < P.my.pr || (P.my.fin && !m.an);
    else need = !m || !m.an;
    if (need) pSend('ans', { tk: P.my.tk, d: P.my.d });
  }
  if (S && P.cast && m && m.z !== P.cast.z) pSend('spell', { z: P.cast.z, to: P.cast.to, sp: P.cast.sp });
  if (S && P.cast && m && m.z === P.cast.z) { P.cast = null; P.key = ''; }
  if (S && S.ph === 'finintro' && P.bet && m && m.bet !== P.bet) pSend('bet', { to: P.bet });
  pRender();
}
function pAnswer(d, pr, fin){
  var S = P.S; if (!S || S.ph !== 'play') return;
  P.my = { tk: S.tk, d: d, pr: pr || 0, fin: !!fin };
  pSend('ans', { tk: S.tk, d: d });
}
function pCleanup(){
  P.timers.forEach(function(t){ clearInterval(t); }); P.timers = [];
  P.offs.forEach(function(f){ try { f(); } catch (e) {} }); P.offs = [];
}

/* ----- Sorts : obstacles sur le téléphone de la cible ----- */
function fxMount(kind, box, done){
  var o = document.createElement('div'); o.className = 'fx fx-' + kind; box.appendChild(o);
  var finish = function(){ if (o.parentNode) o.parentNode.removeChild(o); buzz(60); done(); };
  if (kind === 'glue') {
    var c = document.createElement('canvas'), w = Math.max(50, box.clientWidth + 8), h = Math.max(50, box.clientHeight + 2), n = 0, lx = null, ly = null, i;
    c.width = w; c.height = h; o.appendChild(c);
    var g = c.getContext('2d');
    g.fillStyle = '#4dbb2a'; g.fillRect(0, 0, w, h);
    for (i = 0; i < 46; i++) { g.fillStyle = pick(['rgba(130,225,80,.7)', 'rgba(40,140,25,.6)', 'rgba(170,240,110,.6)']); g.beginPath(); g.arc(rnd(w), rnd(h), 8 + rnd(30), 0, 7); g.fill(); }
    g.fillStyle = '#fff'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center';
    g.fillText('GLUE VERTE !', w / 2, h / 2 - 8); g.font = 'bold 16px sans-serif'; g.fillText('Frotte avec ton doigt', w / 2, h / 2 + 18);
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = 58; g.lineCap = 'round';
    track(o, function(type, x, y){
      x = x * w / o.clientWidth; y = y * h / o.clientHeight;
      if (type === 'up') { lx = null; return; }
      g.beginPath(); g.arc(x, y, 29, 0, 7); g.fill();
      if (lx != null) { g.beginPath(); g.moveTo(lx, ly); g.lineTo(x, y); g.stroke(); }
      lx = x; ly = y;
      if (++n % 6 === 0) {
        var data = g.getImageData(0, 0, w, h).data, tot = 0, clr = 0;
        for (var k = 3; k < data.length; k += 4 * 29) { tot++; if (data[k] < 40) clr++; }
        if (clr / tot > 0.55) finish();
      }
    });
  } else if (kind === 'glace') {
    var left = 10, cracks = '';
    o.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" id="fxsvg"></svg><div class="fxl">GLACE ! Tape pour la briser<b id="fxn">10</b></div>';
    onTap(o, function(){
      left--; buzz(20);
      var x = 10 + rnd(80), y = 10 + rnd(80);
      for (var j = 0; j < 3; j++) cracks += '<path d="M' + x + ' ' + y + ' L' + (x + rnd(50) - 25) + ' ' + (y + rnd(50) - 25) + ' L' + (x + rnd(70) - 35) + ' ' + (y + rnd(70) - 35) + '" stroke="#fff" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>';
      var sv = $('fxsvg'), nb = $('fxn'); if (sv) sv.innerHTML = cracks; if (nb) nb.textContent = Math.max(0, left);
      if (left <= 0) finish();
    });
  } else {
    var bugs = 6, moveAll;
    o.innerHTML = '<div>INVASION ! Écrase les 6 cafards</div>';
    for (var b = 0; b < 6; b++) {
      (function(){
        var el = document.createElement('button'); el.className = 'bug'; el.innerHTML = roachSVG();
        el.style.left = rnd(80) + '%'; el.style.top = (10 + rnd(65)) + '%'; o.appendChild(el);
        onTap(el, function(e){ if (e.stopPropagation) e.stopPropagation(); if (!el.parentNode) return; el.parentNode.removeChild(el); buzz(30); if (--bugs <= 0) finish(); });
      })();
    }
    moveAll = setInterval(function(){ Array.prototype.slice.call(o.querySelectorAll('.bug')).forEach(function(el){ el.style.left = rnd(80) + '%'; el.style.top = (10 + rnd(65)) + '%'; }); }, 700);
    P.timers.push(moveAll);
  }
}
function fxPassive(list){
  var qa = $('qa'), ans = $('ans'); if (!qa || !ans) return;
  if (list.indexOf('miroir') >= 0) qa.className += ' fxm-miroir';
  if (list.indexOf('mini') >= 0) qa.className += ' fxm-mini';
  if (list.indexOf('seisme') >= 0) {
    qa.className += ' fxm-seisme';
    P.timers.push(setInterval(function(){ var kids = Array.prototype.slice.call(ans.querySelectorAll('.abtn')); shuffle(kids).forEach(function(k){ ans.appendChild(k); }); }, 1300));
  }
  if (list.indexOf('noir') >= 0) {
    var o = document.createElement('div'); o.className = 'fxnoir'; document.body.appendChild(o);
    var spot = function(x, y){ o.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(0,0,0,0) 0, rgba(0,0,0,0) 55px, rgba(0,0,0,.985) 95px)'; };
    spot(window.innerWidth / 2, 120);
    var mv = function(e){ var t = (e.touches && e.touches[0]) || e; spot(t.clientX, t.clientY); };
    document.addEventListener('touchstart', mv); document.addEventListener('touchmove', mv); document.addEventListener('mousemove', mv);
    P.offs.push(function(){ document.removeEventListener('touchstart', mv); document.removeEventListener('touchmove', mv); document.removeEventListener('mousemove', mv); if (o.parentNode) o.parentNode.removeChild(o); });
  }
}

function pTop(m){
  return '<div class="ph-top"><span class="me">' + av({ n: P.me.n, a: P.me.a, k: P.me.k }) + esc(P.me.n) + '</span><span>' + (m ? fmt(m.s) + ' pts · ' : '') + 'Salle ' + esc(P.room) + '</span></div>';
}
function seg(name, vals, labels, cur){
  return '<div class="seg" data-k="' + name + '">' + vals.map(function(v, i){ return '<button data-v="' + v + '" class="' + (v === cur ? 'on' : '') + '">' + labels[i] + '</button>'; }).join('') + '</div>';
}
function pBar(){ return '<div class="pbar"><i id="pbar"></i></div>'; }
function pSpellPanel(S, m){
  if (!S.sp || !m || pFinalist()) return '';
  var fin = !!S.fin, tgs = S.P.filter(function(p){ return p.id !== P.me.id && (!fin || p.id === S.fin.a || p.id === S.fin.b); });
  if (!tgs.length && fin) return '';
  var h = '<div class="card spellcard"><h3>Jette un sort ! Il te reste ' + m.c + ' sort' + (m.c > 1 ? 's' : '') + '</h3>';
  if (m.c > 0) {
    h += '<div class="tg">' + tgs.map(function(p){ return '<button data-to="' + p.id + '" class="' + (P.sel === p.id ? 'on' : '') + '">' + av(p) + esc(p.n) + (p.sh ? '' : '') + '</button>'; }).join('') + '</div>';
    if (P.sel && pFind(P.sel)) {
      h += '<div class="spg">' + SP_LIST.filter(function(s){ return s !== 'bouclier'; }).map(function(s){ return '<button data-sp="' + s + '"' + (P.cast ? ' disabled' : '') + '><i>' + SP[s].ico + '</i>' + esc(SP[s].name) + '</button>'; }).join('') + '</div>';
    } else if (tgs.length) h += '<div class="spmsg">Choisis ta victime…</div>';
    if (!fin) h += '<div class="spg" style="margin-top:8px"><button class="shd" data-sp="bouclier"' + ((P.cast || m.sh) ? ' disabled' : '') + '><i>' + SP.bouclier.ico + '</i>' + (m.sh ? 'Bouclier déjà levé' : 'Bouclier pour moi') + '</button></div>';
  }
  return h + '<div class="spmsg">' + esc(P.msg || '') + '</div></div>';
}
function pHit(){ return P.hit ? '<div class="hit">' + esc(P.hit) + '</div>' : ''; }

function pRender(){
  if (!P.joined) return;
  var S = P.S, m = pMe(), stale = !S || Date.now() - P.lastState > 7000, key, h, T, g, el;
  pHoldUI();
  var net = P.up ? '' : '<div class="net">Connexion en cours…</div>';
  var spk = S && S.sp && m ? 'sp' + m.c + (m.sh ? 's' : '') + (P.sel || '') + (P.cast ? 'c' : '') + P.msg + S.P.length : '';
  if (stale && !S && Date.now() - P.joinAt < 5000) {
    key = 'conn';
    h = '<div class="ph">' + pTop(null) + '<div class="ph-mid"><div class="card"><h2>Connexion à la salle ' + esc(P.room) + '…</h2></div></div></div>';
  }
  else if (stale) {
    key = 'stale' + P.up;
    h = '<div class="ph">' + pTop(null) + '<div class="ph-mid"><div class="card"><h2>Recherche de l\'écran…</h2><p class="sub">Salle <b>' + esc(P.room) + '</b> introuvable pour l\'instant.<br>Vérifie que la page « Écran TV » est ouverte et que le code est le bon.</p>' +
      '<button class="bigbtn" id="pBack">Changer de code</button></div></div>' + net + '</div>';
  }
  else if (S.ph === 'lobby') {
    key = 'lobby' + P.up + JSON.stringify(S.set) + S.P.map(function(p){ return p.id + p.n + p.a + p.k + p.on; }).join();
    h = '<div class="ph">' + pTop(null) + '<div class="ph-mid"><div class="card"><h2>Tu es dans la partie !</h2><p class="sub">Regarde la télé. Quand tout le monde est là, lance la partie.</p>' +
      '<div class="plist-ph">' + S.P.map(function(p){ return '<span class="chip' + (p.on ? '' : ' off') + '">' + av(p) + esc(p.n) + '</span>'; }).join('') + '</div></div>' +
      '<div class="card"><label class="lbl">Format — ' + esc(FMT_INFO[S.set.fmt]) + '</label>' + seg('fmt', [0, 1, 2], FMT, S.set.fmt) +
      '<label class="lbl">Niveau des questions</label>' + seg('lvl', [1, 0, 2], ['Facile', 'Mixte', 'Corsé'], S.set.lvl) +
      '<label class="lbl">Temps par question</label>' + seg('dur', [10, 15, 20], ['10 s', '15 s', '20 s'], S.set.dur) + '</div>' +
      '<button class="bigbtn alt" id="pGo">Lancer la partie !</button></div>' + net + '</div>';
  }
  else if (S.ph === 'intro') {
    key = 'intro';
    h = '<div class="ph">' + pTop(m) + '<div class="ph-mid"><div class="card"><h2>C\'est parti !</h2><p class="sub">Regarde la télé, garde ton téléphone en main.</p></div></div>' + net + '</div>';
  }
  else if (S.ph === 'map') {
    var rk = (S.stg.g === 'qcm' && S.stg.sp) ? 'qcmsp' : S.stg.g;
    key = 'map' + S.si + spk + P.hit;
    h = '<div class="ph">' + pTop(m) + '<div class="ph-mid">' + pHit() + '<div class="card"><p class="sub" style="margin:0">Étape ' + (S.si + 1) + ' sur ' + S.ns + ' — ' + esc(S.stg.place) + '</p><h2>' + esc(S.stg.title) + '</h2><p class="sub" style="margin:0">' + esc(L.rules[rk]) + '</p></div>' + pSpellPanel(S, m) + '</div>' + net + '</div>';
  }
  else if (S.ph === 'finintro') {
    var fa = pFind(S.fin.a), fb = pFind(S.fin.b), mybet = P.bet || (m && m.bet);
    key = 'fi' + (mybet || '') + spk;
    if (pFinalist()) h = '<div class="ph">' + pTop(m) + '<div class="ph-mid"><div class="card"><h2>Tu es en finale !</h2><p class="sub">Duel contre ' + esc((S.fin.a === P.me.id ? fb : fa).n) + '. Le plus rapide à donner la bonne réponse marque le point. Premier à ' + S.fin.goal + ' !</p></div></div>' + net + '</div>';
    else h = '<div class="ph">' + pTop(m) + '<div class="ph-mid"><div class="card"><h2>Qui va gagner ?</h2><p class="sub">Parie sur ton champion : +500 points s\'il gagne.</p><div class="tg">' +
      [fa, fb].map(function(p){ return '<button data-bet="' + p.id + '" class="' + (mybet === p.id ? 'on' : '') + '">' + av(p) + esc(p.n) + '</button>'; }).join('') + '</div></div>' + pSpellPanel(S, m) + '</div>' + net + '</div>';
  }
  else if (S.ph === 'play') {
    T = S.task; g = T.g;
    var mine = (P.my && P.my.tk === S.tk) ? P.my : null, late = !mine && pElapsed() > S.dur;
    if (g === 'qcm') {
      if (T.fin && !pFinalist()) {
        key = 'qs' + S.tk;
        h = '<div class="ph">' + pTop(m) + '<div class="pmeta">La Grande Finale — tu es spectateur</div><div class="pq">' + esc(T.t) + '</div>' +
          T.c.map(function(c, i){ return '<div class="abtn dim c' + i + '"><span class="let">' + LETTERS[i] + '</span><span>' + esc(c) + '</span></div>'; }).join('') + '<div class="wait">Regarde le duel sur la télé !</div>' + net + '</div>';
      } else {
        var fx = (m && m.fx) || [];
        if (!P.fx || P.fx.tk !== S.tk) P.fx = { tk: S.tk, block: fx.filter(function(s){ return BLOCKING.indexOf(s) >= 0; }), pass: fx.filter(function(s){ return BLOCKING.indexOf(s) < 0; }) };
        key = 'q' + S.tk + (mine ? 'a' + mine.d.ch : '') + (late ? 'late' : '') + P.up + 'b' + P.fx.block.length + 'p' + P.fx.pass.join('');
        h = '<div class="ph">' + pTop(m) + '<div class="pmeta">' + (T.fin ? 'DUEL FINAL' : 'Question ' + (S.ti + 1) + ' / ' + S.stg.n + ' · ' + esc(T.cat)) + (T.dbl ? ' · POINTS DOUBLÉS' : '') + '</div>' + pBar() +
          ((fx.length && !mine) ? '<div class="fxwarn">Tu es ensorcelé : ' + fx.map(function(s){ return esc(SP[s].name); }).join(' + ') + ' !</div>' : '') +
          '<div id="qa"><div class="pq">' + esc(T.t) + '</div><div id="ans">' +
          T.c.map(function(c, i){ return '<button class="abtn c' + i + (mine ? (mine.d.ch === i ? ' sel' : ' dim') : (late ? ' dim' : '')) + '" data-ch="' + i + '"><span class="let">' + LETTERS[i] + '</span><span>' + esc(c) + '</span></button>'; }).join('') + '</div></div>' +
          '<div class="wait">' + (mine ? 'Réponse envoyée en ' + sec(mine.d.ms) + ' s. Regarde la télé !' : (late ? 'Trop tard !' : 'Vite, vite, vite !')) + '</div>' + net + '</div>';
      }
    } else if (g === 'tri') {
      if (!P.tri || P.tri.tk !== S.tk) P.tri = { tk: S.tk, i: 0, ok: 0, ko: 0, done: false };
      if (late && !P.tri.done) P.tri.done = true;
      key = 'tri' + S.tk + (P.tri.done ? 'd' : '');
      h = '<div class="ph">' + pTop(m) + '<div class="pmeta">Le Grand Tri</div>' + pBar() + '<div class="pq">' + esc(T.t) + '</div>';
      if (P.tri.done) h += '<div class="card"><h2>' + (P.tri.i >= T.items.length ? 'Terminé !' : 'Temps écoulé !') + '</h2><div class="pts">' + P.tri.ok + ' / ' + T.items.length + '</div><p class="sub">Regarde la télé pour le corrigé.</p></div>';
      else h += '<div class="tricard" id="tcard"></div><div class="pmeta" id="tcount"></div><div class="trilabels"><button class="tl" id="tL">◀ ' + esc(T.l) + '</button><button class="tr" id="tR">' + esc(T.r) + ' ▶</button></div><div class="wait">Glisse la carte à gauche ou à droite (ou touche un bouton)</div>';
      h += net + '</div>';
    } else if (g === 'estim') {
      key = 'est' + S.tk + (mine ? 'a' : '') + (late ? 'late' : '');
      h = '<div class="ph">' + pTop(m) + '<div class="pmeta">Le Juste Chiffre</div>' + pBar() + '<div class="pq">' + esc(T.t) + '</div>';
      if (mine) h += '<div class="card"><h2>Réponse envoyée</h2><div class="pts">' + fmt(mine.d.v) + '</div><p class="sub">Regarde la télé !</p></div>';
      else if (late) h += '<div class="card"><h2>Trop tard !</h2></div>';
      else h += '<input class="num" id="eV" type="text" inputmode="decimal" autocomplete="off" placeholder="?">' + (T.u ? '<div class="pmeta" style="margin-bottom:12px">en ' + esc(T.u) + '</div>' : '') + '<button class="bigbtn alt" id="eGo">Valider</button>';
      h += net + '</div>';
    } else if (g === 'course') {
      if (!P.run || P.run.tk !== S.tk) P.run = { tk: S.tk, n: 0, next: 0, done: false, sent: 0 };
      if (late && !P.run.done) P.run.done = true;
      key = 'run' + S.tk + (P.run.done ? 'd' : '');
      h = '<div class="ph">' + pTop(m) + '<div class="pmeta">La Course des Cafards</div>';
      if (P.run.done) h += '<div class="ph-mid"><div class="card"><h2>' + (P.run.n >= T.goal ? 'Arrivé !' : 'Course terminée') + '</h2><div class="pts">' + P.run.n + ' / ' + T.goal + ' pas</div><p class="sub">Regarde la télé !</p></div></div>';
      else h += '<div class="pq" id="rmsg">Prêt ?</div><div class="myprog"><i id="rbar"></i></div><div class="pads"><button class="pad next" id="pd0">GAUCHE</button><button class="pad" id="pd1">DROITE</button></div>';
      h += net + '</div>';
    } else {
      if (!P.rx || P.rx.tk !== S.tk) P.rx = { tk: S.tk, litAt: 0, sent: null };
      var lit = !!P.rx.litAt, sent = P.rx.sent;
      key = 'rx' + S.tk + (lit ? 'L' : '') + (sent ? 's' + sent.ms : '');
      h = '<div class="ph">' + pTop(m) + '<div class="pmeta">Lumière ! — manche ' + T.rd + '</div>' +
        (sent ? '<div class="rx done">' + (sent.ms < 0 ? 'Grillé !<br>Trop tôt…' : (sent.ms / 1000).toFixed(3).replace('.', ',') + ' s') + '</div>'
              : '<div class="rx' + (lit ? ' lit' : '') + '" id="rx">' + (lit ? 'TAPE !' : 'Chut…<br>Attends la lumière<br>puis tape ici') + '</div>') + net + '</div>';
    }
  }
  else if (S.ph === 'reveal' || S.ph === 'scores') {
    var spect = pSpect() && S.stg && S.stg.g === 'final';
    key = 'res' + S.ph + S.tk + (m ? m.d + '_' + m.r + '_' + m.s : '') + spk + P.hit + (S.fin ? S.fin.sa + '-' + S.fin.sb : '');
    h = '<div class="ph">' + pTop(m) + '<div class="ph-mid">' + pHit() + '<div class="card">';
    if (S.ph === 'scores') h += '<h2>Fin de l\'étape ' + (S.si + 1) + '</h2>' + (m ? '<div class="big ok" style="color:#ffd166">' + ord(m.r) + '</div><div class="pts">' + fmt(m.s) + ' points</div>' : '');
    else if (spect) { var da = pFind(S.fin.a), db = pFind(S.fin.b); h += '<h2>Le duel</h2><div class="pts">' + esc(da.n) + ' ' + S.fin.sa + ' – ' + S.fin.sb + ' ' + esc(db.n) + '</div>' + (S.res ? '<p class="sub" style="margin-top:12px">' + esc(S.res.h) + ' :<br><b style="color:#fff">' + esc(S.res.v) + '</b></p>' : ''); }
    else if (!m) h += '<h2>Tu joueras à la prochaine épreuve</h2>';
    else {
      h += (m.ok ? '<div class="big ok">✓</div>' : (m.d ? '' : '<div class="big ko">✗</div>')) + (m.d ? '<div class="pts">+' + fmt(m.d) + '</div>' : '') +
        (m.note ? '<div class="note">' + esc(m.note) + '</div>' : '') +
        (S.res ? '<p class="sub" style="margin-top:12px">' + esc(S.res.h) + ' :<br><b style="color:#fff">' + esc(S.res.v) + '</b></p>' : '') +
        (S.fin ? '' : '<div class="rk">Tu es <b>' + ord(m.r) + '</b> avec <b>' + fmt(m.s) + '</b> points</div>');
    }
    h += '</div>' + pSpellPanel(S, m) + '</div>' + net + '</div>';
  }
  else {
    key = 'final' + (m ? m.r + '_' + m.s : '');
    h = '<div class="ph">' + pTop(m) + '<div class="ph-mid"><div class="card"><h2>Tournoi terminé !</h2>' +
      (m ? '<div class="big ok" style="color:#ffd166">' + ord(m.r) + '</div><div class="pts">' + fmt(m.s) + ' points</div>' + (m.note ? '<div class="note">' + esc(m.note) + '</div>' : '') : '') +
      '<p class="sub" style="margin-top:12px">' + (m && m.r === 1 ? 'Gégé s\'incline devant toi.' : 'Gégé dit : la revanche, c\'est maintenant.') + '</p></div>' +
      '<button class="bigbtn alt" id="pAgain">Rejouer</button></div>' + net + '</div>';
  }
  if (key === P.key) return;
  P.key = key;
  pCleanup();
  $app.innerHTML = h;
  pWire(S, m);
}
function pWire(S, m){
  var b, T = S && S.task, g = T && T.g;
  if ((b = $('pBack'))) b.onclick = function(){ P.me.room = ''; save('cafard_me', P.me); location.href = location.pathname; };
  if ((b = $('pGo'))) b.onclick = function(){ pSend('go'); };
  if ((b = $('pAgain'))) b.onclick = function(){ pSend('again'); };
  each('.seg button', function(x){ x.onclick = function(){ var o = {}; o[x.parentNode.getAttribute('data-k')] = +x.getAttribute('data-v'); pSend('set', o); }; });
  each('[data-to]', function(x){ x.onclick = function(){ P.sel = x.getAttribute('data-to'); P.msg = ''; P.key = ''; pRender(); }; });
  each('[data-bet]', function(x){ x.onclick = function(){ P.bet = x.getAttribute('data-bet'); pSend('bet', { to: P.bet }); P.key = ''; pRender(); }; });
  each('[data-sp]', function(x){ x.onclick = function(){
    var sp = x.getAttribute('data-sp'); if (P.cast) return;
    if (sp !== 'bouclier' && !P.sel) return;
    P.cast = { z: 1 + rnd(1e9), to: sp === 'bouclier' ? P.me.id : P.sel, sp: sp }; P.msg = 'Incantation…';
    pSend('spell', { z: P.cast.z, to: P.cast.to, sp: sp }); P.key = ''; pRender();
  }; });
  if (!S || S.ph !== 'play' || !T) return;
  var bar = $('pbar');
  if (bar) { var left = Math.max(0, S.dur - pElapsed()); bar.style.width = (100 * left / S.dur) + '%'; void bar.offsetWidth; bar.style.transition = 'width ' + left + 'ms linear'; bar.style.width = '0%'; }
  if (g === 'qcm') {
    var mine = P.my && P.my.tk === S.tk, ans = $('ans');
    if (ans && !mine && pElapsed() <= S.dur && P.fx) {
      fxPassive(P.fx.pass);
      if (P.fx.block.length) fxMount(P.fx.block[0], ans, function(){ P.fx.block.shift(); P.key = ''; pRender(); });
    }
    each('button.abtn', function(x){ x.onclick = function(){
      if ((P.my && P.my.tk === S.tk) || (P.fx && P.fx.block.length)) return;
      var ms = pElapsed(); if (ms > S.dur) return;
      buzz(30); pAnswer({ ch: +x.getAttribute('data-ch'), ms: ms }); P.key = ''; pRender();
    }; });
  }
  else if (g === 'tri' && $('tcard')) {
    var card = $('tcard'), cnt = $('tcount'), R = P.tri, busy = false, x0 = 0, dx = 0;
    var show = function(){ card.className = 'tricard'; card.style.transform = ''; card.textContent = T.items[R.i][0]; cnt.textContent = (R.i + 1) + ' / ' + T.items.length; };
    var choose = function(side){
      if (busy || R.done) return; busy = true;
      var ok = T.items[R.i][1] === side;
      if (ok) R.ok++; else R.ko++;
      buzz(ok ? 25 : [60, 40, 60]);
      card.className = 'tricard ' + (ok ? 'good' : 'bad'); card.style.transform = 'translateX(' + (side ? 60 : -60) + 'px) rotate(' + (side ? 6 : -6) + 'deg)';
      R.i++;
      var fin = R.i >= T.items.length;
      pAnswer({ ok: R.ok, ko: R.ko, done: fin ? 1 : 0, ms: pElapsed() }, R.ok + R.ko, fin);
      setTimeout(function(){ busy = false; if (fin) { R.done = true; P.key = ''; pRender(); } else if (card.parentNode) show(); }, 230);
    };
    show();
    $('tL').onclick = function(){ choose(0); }; $('tR').onclick = function(){ choose(1); };
    track(card, function(type, x){
      if (busy) return;
      if (type === 'down') { x0 = x; dx = 0; }
      else if (type === 'move') { dx = x - x0; card.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 14) + 'deg)'; }
      else { if (Math.abs(dx) > 45) choose(dx > 0 ? 1 : 0); else card.style.transform = ''; dx = 0; }
    });
  }
  else if (g === 'estim' && $('eGo')) {
    $('eGo').onclick = function(){
      var v = parseFloat(String($('eV').value).replace(/\s/g, '').replace(',', '.'));
      if (!isFinite(v)) { $('eV').focus(); return; }
      var ms = pElapsed(); if (ms > S.dur) return;
      buzz(30); pAnswer({ v: v, ms: ms }); P.key = ''; pRender();
    };
  }
  else if (g === 'course' && $('pd0')) {
    var RN = P.run, msg = $('rmsg'), rb = $('rbar'), pads = [$('pd0'), $('pd1')];
    var goAt = P.shown.at + (T.cd - P.shown.base);
    var tapPad = function(i){
      if (RN.done || Date.now() < goAt || i !== RN.next) return;
      RN.n++; RN.next = 1 - RN.next;
      pads[0].className = 'pad' + (RN.next === 0 ? ' next' : ''); pads[1].className = 'pad' + (RN.next === 1 ? ' next' : '');
      rb.style.width = (100 * RN.n / T.goal) + '%';
      if (RN.n >= T.goal) { RN.done = true; buzz([60, 40, 120]); pAnswer({ n: RN.n, ms: pElapsed() }, RN.n, true); P.key = ''; pRender(); }
    };
    onTap(pads[0], function(){ tapPad(0); }); onTap(pads[1], function(){ tapPad(1); });
    P.timers.push(setInterval(function(){
      var left = goAt - Date.now();
      if (msg) msg.textContent = left > 0 ? (left > 3000 ? 'Prêt ?' : String(Math.ceil(left / 1000))) : 'GAUCHE, DROITE, GAUCHE, DROITE !';
      if (RN.n !== RN.sent && !RN.done) { RN.sent = RN.n; pAnswer({ n: RN.n, ms: pElapsed() }, RN.n, false); }
    }, 250));
  }
  else if (g === 'reflex' && $('rx')) {
    onTap($('rx'), function(){
      var X = P.rx; if (!X || X.sent) return;
      X.sent = { ms: X.litAt ? Date.now() - X.litAt : -1 };
      buzz(X.sent.ms < 0 ? 300 : 40);
      pAnswer({ ms: X.sent.ms }); P.key = ''; pRender();
    });
  }
}

/* ---------- Accueil ---------- */
function home(){
  if (param('tv')) { hostStart(); return; }
  if (param('r')) { playerStart(); return; }
  $app.innerHTML = '<div class="home"><div class="hroach mood-happy">' + roachSVG() + '</div><h1>Le Grand Quiz du Cafard</h1><p>Présenté par Gégé, en direct de derrière le frigo</p>' +
    '<button class="bigbtn alt" id="hP">Je joue<small>sur mon téléphone</small></button>' +
    '<button class="bigbtn" id="hT">Écran TV<small>l\'écran que tout le monde regarde (un seul)</small></button></div>';
  $('hP').onclick = playerStart;
  $('hT').onclick = hostStart;
  var big = window.innerWidth >= 1000 && !('ontouchstart' in window);
  try { $(big ? 'hT' : 'hP').focus(); } catch (e) {}
}
window.__cafard = { host: function(){ return H; }, player: function(){ return P; }, music: function(){ return mus; } };
home();
})();
