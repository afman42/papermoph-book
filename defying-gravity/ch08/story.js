/* story.js — Defying Gravity, chapter 6 "The Second Edison": one scene per step, drawn from P alone. */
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
function waves(x, y, a, t, n) {
  for (let i = 0; i < n; i++) ring(x, y, fs(2 + i * 2.6) * t + fs(.8), GLOW, 2, a * t * (1 - i * .16));
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(cw * r(), chh * r() * .55, fs(.35 + r() * .5), PALE, a * (.4 + .6 * r()));
}

function sWireless(P) {
  const a = win(P, at('wireless', 0), at('wireless', .2), at('headline', 0), at('headline', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .52, cw * .44, chh * .14); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .52, fs(3), '#e8e2d0', a);
  const t = ramp(P, at('wireless', .25), at('wireless', .85));
  waves(cw * .5, chh * .34, a, t, 4);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .34); ctx.lineTo(cw * .5, chh * .52); ctx.stroke(); ctx.globalAlpha = 1;
  text('1917 · FIRST WIRELESS SET', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A CLASSROOM DEMONSTRATION', fs(3), fs(4.5), { size: 3, a });
}
function sHeadline(P) {
  const a = win(P, at('headline', 0), at('headline', .25), at('ear', 0), at('ear', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .12, chh * .2, cw * .76, chh * .52); ctx.globalAlpha = 1;
  text('TOWNSEND BROWN HAS A', cw / 2, chh * .32, { size: 3.1, align: 'center', fill: '#2b2520', a });
  text('COMPLETE WIRELESS PLANT', cw / 2, chh * .41, { size: 3.1, align: 'center', fill: '#2b2520', a });
  ctx.globalAlpha = a; ctx.fillStyle = '#8a94a0';
  for (let i = 0; i < 4; i++) ctx.fillRect(cw * .2, chh * (.5 + i * .05), cw * (.6 - (i % 2) * .12), chh * .022);
  ctx.globalAlpha = 1;
  text('HE COULD BARELY READ THE CODE', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('HEADLINE FODDER', fs(3), fs(4.5), { size: 3, a });
}
function sEar(P) {
  const a = win(P, at('ear', 0), at('ear', .25), at('germany', 0), at('germany', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .08, chh * .44, cw * .2, chh * .3);
  ctx.beginPath(); ctx.moveTo(cw * .06, chh * .44); ctx.lineTo(cw * .18, chh * .34); ctx.lineTo(cw * .3, chh * .44); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .66, chh * .78, fs(3.4), '#e8e2d0', a);
  dot(cw * .66 + fs(1.6), chh * .78 - fs(5.2), fs(1), AMBER, a);
  const t = ramp(P, at('ear', .3), at('ear', .85));
  waves(cw * .18, chh * .44, a, t, 3);
  text('CALLED FROM THE HOUSE', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GREY, a });
  chip('“ZANESVILLE’S SECOND EDISON”', fs(3), fs(4.5), { size: 3, a });
}
function sGermany(P) {
  const a = win(P, at('germany', 0), at('germany', .25), at('schools', 0), at('schools', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .42, cw * .4, chh * .32);
  ctx.beginPath(); ctx.moveTo(cw * .27, chh * .42); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .73, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const down = ramp(P, at('germany', .4), at('germany', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * (.5 + .18 * down), chh * (.12 + .16 * down)); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .18, chh * .76, fs(3), RED, a);
  text('SIGNALS FROM GERMANY', cw / 2, chh * .88, { size: 3, align: 'center', fill: RED, a });
  chip('DISMANTLE THE ANTENNA', fs(3), fs(4.5), { size: 3, a });
}
function sSchools(P) {
  const a = win(P, at('schools', 0), at('schools', .25), at('observatory', 0), at('observatory', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.beginPath();
  ctx.moveTo(0, chh * .8); ctx.lineTo(cw * .4, chh * .52); ctx.lineTo(cw * .7, chh * .66); ctx.lineTo(cw, chh * .58); ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .56, chh * .34, cw * .22, chh * .16); ctx.globalAlpha = 1;
  text('DENISON', cw * .67, chh * .44, { size: 2.6, align: 'center', fill: '#cfe8f2', a });
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .16, chh * .56, cw * .22, chh * .14); ctx.globalAlpha = 1;
  text('DOANE', cw * .27, chh * .65, { size: 2.6, align: 'center', fill: AMBER, a });
  text('GRANVILLE, OHIO', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GREY, a });
  chip('A LOT OF PLACES', fs(3), fs(4.5), { size: 3, a });
}
function sObservatory(P) {
  const a = win(P, at('observatory', 0), at('observatory', .25), at('grades', 0), at('grades', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 23, 34);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .3, chh * .48, cw * .4, chh * .3); ctx.globalAlpha = 1;
  const turn = ramp(P, at('observatory', .2), at('observatory', .85));
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.arc(cw * .5, chh * .48, fs(6), Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.fillRect(cw * (.5 + .08 * turn), chh * .3, fs(1.6), fs(6)); ctx.globalAlpha = 1;
  text('SWAZEY OBSERVATORY', cw / 2, chh * .88, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('DR PAUL BIEFELD · 1911–1934', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('A NAME JOINED LATER', fs(3), fs(4.5), { size: 3, a });
}
function sGrades(P) {
  const a = win(P, at('grades', 0), at('grades', .25), at('station', 0), at('station', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .18, chh * .18, cw * .64, chh * .56); ctx.globalAlpha = 1;
  const rows = [['PHYSICS', 'A'], ['HISTORY', 'A'], ['LATIN', 'B'], ['ALGEBRA', 'C'], ['CHEMISTRY', 'B']];
  rows.forEach((r, i) => {
    const t = ramp(P, at('grades', .2 + i * .12), at('grades', .35 + i * .12));
    text(r[0], cw * .26, chh * (.3 + i * .09), { size: 2.8, fill: '#2b2520', a: a * t });
    text(r[1], cw * .72, chh * (.3 + i * .09), { size: 3, align: 'center', fill: r[1] === 'A' ? '#3a6ea5' : '#6a6258', a: a * t });
  });
  text('DOANE ACADEMY · 1921–1923', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: GREY, a });
  chip('UNREMARKABLE', fs(3), fs(4.5), { size: 3, a });
}
function sStation(P) {
  const a = win(P, at('station', 0), at('station', .25), at('physics', 0), at('physics', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 31, 24);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .78); ctx.lineTo(cw * .5, chh * .3); ctx.moveTo(cw * .38, chh * .38); ctx.lineTo(cw * .62, chh * .38); ctx.stroke(); ctx.globalAlpha = 1;
  const t = ramp(P, at('station', .25), at('station', .85));
  waves(cw * .5, chh * .3, a, t, 4);
  dot(cw * .5, chh * .62, fs(1.6), AMBER, a);
  text('8YM · 10 WATTS', cw / 2, chh * .88, { size: 3, align: 'center', fill: AMBER, a });
  text('HEARD IN CALIFORNIA', cw / 2, chh * .16, { size: 3, align: 'center', fill: GLOW, a });
  chip('MUSIC PAST LIGHTS-OUT', fs(3), fs(4.5), { size: 3, a });
}
function sPhysics(P) {
  const a = ramp(P, at('physics', 0), at('physics', .3)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .24, cw * .72, chh * .36); ctx.globalAlpha = 1;
  text('F = ma', cw * .32, chh * .4, { size: 3, align: 'center', fill: GREY, a });
  text('E = mc²', cw * .66, chh * .4, { size: 3, align: 'center', fill: GLOW, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .72, cw * .6, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .72, fs(2.8), '#e8e2d0', a);
  text('“I SLEPT IN THE PHYSICS ROOM”', cw / 2, chh * .88, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('IDEAS BEGINNING TO FORM', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sWireless(P); sHeadline(P); sEar(P); sGermany(P); sSchools(P);
  sObservatory(P); sGrades(P); sStation(P); sPhysics(P);
  paperTop(.6);
});
