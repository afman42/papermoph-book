/* story.js — Defying Gravity, Chapter 67 "Flying Saucers In The Bible": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', PINK = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.6, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - s * .35, s * .7, s * .4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function book(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.1, y - s * 1.4, s * 2.2, s * 2.8);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - s * .95, y - s * 1.25, s * 1.9, s * 2.5); ctx.globalAlpha = 1;
}
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * .8, y - s * 1.4, s * 1.6, s * 2.8);
  ctx.fillStyle = GLOW; ctx.fillRect(x - s * .55, y - s * 1, s * 1.1, s * 1.4); ctx.globalAlpha = 1;
}
function sub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(x, y, s * 2.4, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function coat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .9, y - s * 1.4, s * 1.8, s * 2.8);
  ctx.fillStyle = AMBER; ctx.fillRect(x + s * .2, y - s * .8, s * .5, s * .4); ctx.globalAlpha = 1;
}

function sSidebar(P) {
  const a = win(P, at('sidebar', 0), at('sidebar', .25), at('spaghetti', 0), at('spaghetti', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  waves(chh * .76, a);
  doc(cw * .32, chh * .26, cw * .36, chh * .36, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('I’M MAKING A LOT OF STUFF UP', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A SIDEBAR · OCTOBER 2004', fs(3), fs(4.5), { size: 3, a });
}

function sSpaghetti(P) {
  const a = win(P, at('spaghetti', 0), at('spaghetti', .25), at('genesis', 0), at('genesis', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  hotel(cw * .5, chh * .46, fs(3), a);
  figure(cw * .4, chh * .88, fs(2.2), AMBER, a);
  figure(cw * .6, chh * .88, fs(2.2), PINK, a);
  text('JO’S KILLER SPAGHETTI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE DRAKE PENTHOUSE · SUMMER 1966', fs(3), fs(4.5), { size: 3, a });
}

function sGenesis(P) {
  const a = win(P, at('genesis', 0), at('genesis', .25), at('shepherd', 0), at('shepherd', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  book(cw * .5, chh * .46, fs(3.2), a);
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('GENESIS IS A GOOD PLACE TO START', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A DUSTY, WELL-THUMBED BIBLE', fs(3), fs(4.5), { size: 3, a });
}

function sShepherd(P) {
  const a = win(P, at('shepherd', 0), at('shepherd', .25), at('exodus', 0), at('exodus', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .46, chh * .3, cw * .08, chh * .42); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('A SHEPHERD DESCRIBES A ROCKET', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PILLAR OF SMOKE AND FIRE', fs(3), fs(4.5), { size: 3, a });
}

function sExodus(P) {
  const a = win(P, at('exodus', 0), at('exodus', .25), at('basket', 0), at('basket', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .44, chh * .26, cw * .12, chh * .44); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .3, fs(1.8), AMBER, a);
  figure(cw * .5, chh * .88, fs(2), GREY, a);
  text('A PILLAR OF CLOUD · A PILLAR OF FIRE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EXODUS 13:21', fs(3), fs(4.5), { size: 3, a });
}

function sBasket(P) {
  const a = win(P, at('basket', 0), at('basket', .25), at('elijah', 0), at('elijah', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  saucer(cw * .5, chh * .42, fs(2.2), GLOW, a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('THEY DIDN’T CALL IT A BASKET', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE WHOLE CLASS OF STRANGE THINGS', fs(3), fs(4.5), { size: 3, a });
}

function sElijah(P) {
  const a = win(P, at('elijah', 0), at('elijah', .25), at('willing', 0), at('willing', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  dot(cw * .5, chh * .36, fs(2.8), RED, a);
  saucer(cw * .5, chh * .36, fs(1.8), AMBER, a);
  figure(cw * .42, chh * .86, fs(2.2), PALE, a);
  figure(cw * .6, chh * .86, fs(2.2), GREY, a);
  text('A CHARIOT OF FIRE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('2 KINGS 2:11', fs(3), fs(4.5), { size: 3, a });
}

function sWilling(P) {
  const a = win(P, at('willing', 0), at('willing', .25), at('ascension', 0), at('ascension', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  for (let i = 0; i < 5; i++) figure(cw * (.26 + i * .12), chh * .84, fs(1.8), GREY, a);
  dot(cw * .5, chh * .32, fs(2), AMBER, a);
  text('NOT EITHER/OR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FIFTY MEN SEARCHED THREE DAYS', fs(3), fs(4.5), { size: 3, a });
}

function sAscension(P) {
  const a = win(P, at('ascension', 0), at('ascension', .25), at('columbus', 0), at('columbus', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .4, fs(6), fs(2.6), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('A CLOUD CAUGHT HIM UP', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ACTS 1:9', fs(3), fs(4.5), { size: 3, a });
}

function sColumbus(P) {
  const a = win(P, at('columbus', 0), at('columbus', .25), at('horatio', 0), at('horatio', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  waves(chh * .66, a);
  dot(cw * .5, chh * .34, fs(2.4), AMBER, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('JUST ACROSS SOME UNSEEN HORIZON', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BEFORE COLUMBUS SHOWED UP', fs(3), fs(4.5), { size: 3, a });
}

function sHoratio(P) {
  const a = win(P, at('horatio', 0), at('horatio', .25), at('linda', 0), at('linda', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  saucer(cw * .34, chh * .38, fs(1.6), GLOW, a);
  saucer(cw * .66, chh * .3, fs(1.3), PALE, a * .8);
  figure(cw * .42, chh * .86, fs(2.2), AMBER, a);
  figure(cw * .6, chh * .86, fs(2.2), PINK, a);
  text('MORE THINGS IN HEAVEN AND EARTH', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('YOU GOT IT, HORATIO', fs(3), fs(4.5), { size: 3, a });
}

function sLinda(P) {
  const a = ramp(P, at('linda', 0), at('linda', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  book(cw * .5, chh * .44, fs(3), a);
  figure(cw * .5, chh * .88, fs(2.2), PINK, a);
  text('NOT REMOVED FROM THAT SHEPHERD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LINDA’S VERSION · CHAPTER 67-B', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSidebar(P); sSpaghetti(P); sGenesis(P); sShepherd(P); sExodus(P); sBasket(P); sElijah(P); sWilling(P); sAscension(P); sColumbus(P); sHoratio(P); sLinda(P);
  paperTop(.6);
});
