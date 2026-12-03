/* story.js — Defying Gravity, Chapter 26 "A Seagoing Sailor At Last": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function sub(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.4, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function anchor(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.arc(x, y - s * 1.1, s * .35, 0, 7); ctx.moveTo(x, y - s * .75); ctx.lineTo(x, y + s);
  ctx.moveTo(x - s * .6, y - s * .35); ctx.lineTo(x + s * .6, y - s * .35);
  ctx.moveTo(x - s * .8, y + s * .5); ctx.quadraticCurveTo(x, y + s * 1.15, x + s * .8, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sHappy(P) {
  const a = win(P, at('happy', 0), at('happy', .25), at('origins', 0), at('origins', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 3);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('THE NAVY + SCIENTIFIC RESEARCH', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A HAPPY EVENT FOR ME', fs(3), fs(4.5), { size: 3, a });
}

function sOrigins(P) {
  const a = win(P, at('origins', 0), at('origins', .25), at('division', 0), at('division', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('COMMISSIONED JULY 2, 1923', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EDISON LABORATORY, 1923', fs(3), fs(4.5), { size: 3, a });
}

function sDivision(P) {
  const a = win(P, at('division', 0), at('division', .25), at('euphoric', 0), at('euphoric', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('division', .2), at('division', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('COSMIC RADIATION', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HEAT & LIGHT DIVISION', fs(3), fs(4.5), { size: 3, a });
}

function sEuphoric(P) {
  const a = win(P, at('euphoric', 0), at('euphoric', .25), at('choice', 0), at('choice', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('euphoric', .2), at('euphoric', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('MY OWN ROOM, MY NAME ON THE DOOR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WHITE LAB COAT, NAME ON THE DOOR', fs(3), fs(4.5), { size: 3, a });
}

function sChoice(P) {
  const a = win(P, at('choice', 0), at('choice', .25), at('meinesz', 0), at('meinesz', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('choice', .2), at('choice', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('I DISLIKE THE COLD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IT SOUNDED WARM', fs(3), fs(4.5), { size: 3, a });
}

function sMeinesz(P) {
  const a = win(P, at('meinesz', 0), at('meinesz', .25), at('pendulum', 0), at('pendulum', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('meinesz', .3), at('meinesz', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('MEINESZ BELTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DR. F. A. VENING MEINESZ', fs(3), fs(4.5), { size: 3, a });
}

function sPendulum(P) {
  const a = win(P, at('pendulum', 0), at('pendulum', .25), at('earthquake', 0), at('earthquake', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('BELOW THE WAVES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THREE PENDULUMS, 100–400 FEET', fs(3), fs(4.5), { size: 3, a });
}

function sEarthquake(P) {
  const a = win(P, at('earthquake', 0), at('earthquake', .25), at('voyage', 0), at('voyage', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('1:17 AM, NEARLY A MINUTE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SANTIAGO, FEBRUARY 3, 1932', fs(3), fs(4.5), { size: 3, a });
}

function sVoyage(P) {
  const a = win(P, at('voyage', 0), at('voyage', .25), at('dining', 0), at('dining', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('voyage', .2), at('voyage', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('WE WERE MEASURING GRAVITY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SIX WEEKS, EVERY SIXTY MILES', fs(3), fs(4.5), { size: 3, a });
}

function sDining(P) {
  const a = win(P, at('dining', 0), at('dining', .25), at('crush', 0), at('crush', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('dining', .2), at('dining', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('SEAWATER OVER HIS FEET', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NEITHER SAILOR NOR OFFICER', fs(3), fs(4.5), { size: 3, a });
}

function sCrush(P) {
  const a = win(P, at('crush', 0), at('crush', .25), at('wounded', 0), at('wounded', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('crush', .2), at('crush', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('LIKE A CORK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BEYOND CRUSH-DEPTH', fs(3), fs(4.5), { size: 3, a });
}

function sWounded(P) {
  const a = ramp(P, at('wounded', 0), at('wounded', .3)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('wounded', .3), at('wounded', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('A YEAR OF DIVES IN SIX WEEKS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LIKE A WOUNDED WHALE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHappy(P); sOrigins(P); sDivision(P); sEuphoric(P); sChoice(P); sMeinesz(P); sPendulum(P); sEarthquake(P); sVoyage(P); sDining(P); sCrush(P); sWounded(P);
  paperTop(.6);
});
