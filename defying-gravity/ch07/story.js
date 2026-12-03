/* story.js — Defying Gravity, chapter 5 "Electric Earthworms": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function fence(x0, y, w, h, a, live) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x0, y, w, h * .12); ctx.fillRect(x0, y + h * .7, w, h * .12);
  const n = 9;
  for (let i = 0; i < n; i++) { const x = x0 + w * i / (n - 1); ctx.fillRect(x - fs(.25), y - h * .15, fs(.5), h * 1.1); }
  ctx.globalAlpha = 1;
  if (live > 0) { ctx.globalAlpha = a * live; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y + h * .3); ctx.lineTo(x0 + w, y + h * .3); ctx.stroke(); ctx.globalAlpha = 1; }
}
function worm(x, y, s, a, wig) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#c98a6a'; ctx.lineWidth = Math.max(2, s * .3); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x - s * .3, y - s * .7 * wig, x + s * .2, y); ctx.quadraticCurveTo(x + s * .7, y + s * .5 * wig, x + s * 1.2, y - s * .2);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(cw * r(), chh * r() * .5, fs(.35 + r() * .5), PALE, a * (.4 + .6 * r()));
}

function sWorms(P) {
  const a = win(P, at('worms', 0), at('worms', .2), at('fence', 0), at('fence', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  fence(cw * .08, chh * .4, cw * .84, chh * .3, a, .4);
  figure(cw * .3, chh * .72, fs(3), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .38, chh * .64, fs(3), fs(3.4)); ctx.globalAlpha = 1;
  const wig = .5 + .5 * ramp(P, at('worms', .2), at('worms', .8));
  worm(cw * .55, chh * .78, fs(2), a, wig); worm(cw * .7, chh * .82, fs(1.8), a, wig); worm(cw * .82, chh * .77, fs(1.6), a, wig);
  text('ZANESVILLE · SPRING 1915', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('COLLECTING WORMS', fs(3), fs(4.5), { size: 3, a });
}
function sFence(P) {
  const a = win(P, at('fence', 0), at('fence', .25), at('fishing', 0), at('fishing', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const live = ramp(P, at('fence', .2), at('fence', .6));
  fence(cw * .1, chh * .34, cw * .8, chh * .34, a, live);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .12, chh * .58, fs(6), fs(4)); ctx.globalAlpha = 1;
  text('BATTERY', cw * .12 + fs(3), chh * .58 + fs(2.6), { size: 2.2, align: 'center', fill: GLOW, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .76, cw, chh * .24); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) { const t = ramp(P, at('fence', .4 + i * .1), at('fence', .6 + i * .1)); worm(cw * (.3 + i * .16), chh * .84, fs(1.8), a * t, 1); }
  text('ELECTRICITY IN THE SOIL', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('“I’VE ELECTRIFIED THE FENCE”', fs(3), fs(4.5), { size: 3, a });
}
function sFishing(P) {
  const a = win(P, at('fishing', 0), at('fishing', .25), at('born', 0), at('born', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#1d3244'; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  figure(cw * .36, chh * .68, fs(3.2), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .55); ctx.lineTo(cw * .66, chh * .34); ctx.lineTo(cw * .66, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .2, chh * .6, fs(3), fs(3.4)); ctx.globalAlpha = 1;
  text('“I’M GOING FISHING”', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('ORDINARY BOY · EXTRAORDINARY METHOD', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THIS AFTERNOON', fs(3), fs(4.5), { size: 3, a });
}
function sBorn(P) {
  const a = win(P, at('born', 0), at('born', .25), at('heir', 0), at('heir', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 19, 36);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .1, chh * .3, cw * .34, chh * .4); ctx.fillRect(cw * .56, chh * .3, cw * .34, chh * .4); ctx.globalAlpha = 1;
  text('18 MARCH', cw * .27, chh * .46, { size: 3, align: 'center', fill: AMBER, a });
  text('1905', cw * .27, chh * .56, { size: 3.6, align: 'center', fill: AMBER, a });
  text('SPECIAL', cw * .73, chh * .46, { size: 3, align: 'center', fill: GLOW, a });
  text('RELATIVITY', cw * .73, chh * .56, { size: 3, align: 'center', fill: GLOW, a });
  text('PARALLEL PATHS', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: GREY, a });
  chip('BORN THE SAME YEAR', fs(3), fs(4.5), { size: 3, a });
}
function sHeir(P) {
  const a = win(P, at('heir', 0), at('heir', .25), at('tb', 0), at('tb', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .24); ctx.lineTo(cw * .5, chh * .4); ctx.moveTo(cw * .22, chh * .4); ctx.lineTo(cw * .78, chh * .4);
  ctx.moveTo(cw * .22, chh * .4); ctx.lineTo(cw * .22, chh * .52); ctx.moveTo(cw * .5, chh * .4); ctx.lineTo(cw * .5, chh * .52); ctx.moveTo(cw * .78, chh * .4); ctx.lineTo(cw * .78, chh * .52);
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .2, fs(1.8), AMBER, a);
  dot(cw * .22, chh * .56, fs(1.5), GREY, a); dot(cw * .5, chh * .56, fs(1.5), AMBER, a); dot(cw * .78, chh * .56, fs(1.5), GREY, a);
  const glow = ramp(P, at('heir', .4), at('heir', .8));
  ring(cw * .5, chh * .56, fs(3), AMBER, 2, a * glow);
  text('THE ONLY SON', cw / 2, chh * .76, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('EXPECTED TO COMMAND THE BUSINESS', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THREE FAMILIES, ONE HEIR', fs(3), fs(4.5), { size: 3, a });
}
function sTb(P) {
  const a = win(P, at('tb', 0), at('tb', .25), at('builder', 0), at('builder', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  figure(cw * .3, chh * .74, fs(3.4), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632';
  ctx.fillRect(cw * .55, chh * .6, cw * .16, chh * .08); ctx.fillRect(cw * .58, chh * .5, cw * .16, chh * .08); ctx.fillRect(cw * .55, chh * .4, cw * .16, chh * .08); ctx.globalAlpha = 1;
  text('NOT A DOLLAR', cw * .3, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  text('SIX MONTHS OF SCHOOL', cw * .66, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
  text('T. B. TOWNSEND', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('THE GRANDFATHER', fs(3), fs(4.5), { size: 3, a });
}
function sBuilder(P) {
  const a = win(P, at('builder', 0), at('builder', .25), at('shoes', 0), at('shoes', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.fillRect(cw * .12, chh * .36, cw * .2, chh * .34); ctx.beginPath(); ctx.moveTo(cw * .1, chh * .36); ctx.lineTo(cw * .22, chh * .26); ctx.lineTo(cw * .34, chh * .36); ctx.closePath(); ctx.fill();
  ctx.fillRect(cw * .42, chh * .48, cw * .22, chh * .14); ctx.globalAlpha = 1;
  dot(cw * .47, chh * .66, fs(1.4), GREY, a); dot(cw * .59, chh * .66, fs(1.4), GREY, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .62); ctx.quadraticCurveTo(cw * .8, chh * .44, cw * .88, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  text('COURTHOUSE · STREETCAR · BRIDGES', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HE BUILT ZANESVILLE', fs(3), fs(4.5), { size: 3, a });
}
function sShoes(P) {
  const a = win(P, at('shoes', 0), at('shoes', .25), at('name', 0), at('name', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438';
  ctx.beginPath(); ctx.ellipse(cw * .36, chh * .66, fs(5.5), fs(2.4), 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cw * .64, chh * .66, fs(5.5), fs(2.4), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .5, fs(2.2), '#e8e2d0', a);
  text('“DISTINCT AND FORCEFUL PERSONALITY”', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('BIG SHOES TO FILL', fs(3), fs(4.5), { size: 3, a });
}
function sName(P) {
  const a = win(P, at('name', 0), at('name', .25), at('destiny', 0), at('destiny', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  text('THOMAS', cw / 2, chh * .36, { size: 4, align: 'center', fill: GREY, a });
  const cross = ramp(P, at('name', .3), at('name', .6));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .33); ctx.lineTo(cw * .7, chh * .33); ctx.stroke(); ctx.globalAlpha = 1;
  const show = ramp(P, at('name', .5), at('name', .8));
  text('TOWNSEND', cw / 2, chh * .58, { size: 4.4, align: 'center', fill: AMBER, a: a * show });
  text('HIS MOTHER’S LINEAGE', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: GREY, a: a * show });
  chip('NEVER “THOMAS”', fs(3), fs(4.5), { size: 3, a });
}
function sDestiny(P) {
  const a = ramp(P, at('destiny', 0), at('destiny', .3)); if (a <= 0) return;
  bg('#1c2a33', '#0d1512');
  stars(a, 5, 26);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .98); ctx.lineTo(cw * .5, chh * .66); ctx.moveTo(cw * .5, chh * .66); ctx.lineTo(cw * .26, chh * .4);
  ctx.moveTo(cw * .5, chh * .66); ctx.lineTo(cw * .74, chh * .4); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .98, fs(2.4), '#e8e2d0', a);
  text('EVERY ADVANTAGE', cw * .26, chh * .32, { size: 2.7, align: 'center', fill: GREEN, a });
  text('EVERY CHALLENGE', cw * .74, chh * .32, { size: 2.7, align: 'center', fill: RED, a });
  chip('HIS OWN DESTINY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sWorms(P); sFence(P); sFishing(P); sBorn(P); sHeir(P);
  sTb(P); sBuilder(P); sShoes(P); sName(P); sDestiny(P);
  paperTop(.6);
});
