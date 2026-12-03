/* story.js — Electroculture, unit 12 "Points to Remember": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136', PINK = '#e08ab0';

function bgGrad(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function figureGrower(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function soilBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
}
function letterSheet(x, y, w, h, a, lines) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i < lines; i++) { const ly = y + h * (.22 + i * .13); ctx.moveTo(x + w * .12, ly); ctx.lineTo(x + w * (.88 - (i % 2) * .18), ly); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function postApparatus(x, yBase, h, a, spark) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - fs(.5), yBase - h, fs(1), h);
  ctx.fillStyle = '#9aa5ad'; ctx.fillRect(x - fs(1.4), yBase - h - fs(2.6), fs(2.8), fs(2.6));
  ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, yBase - h - fs(2.6)); ctx.lineTo(x, yBase - h - fs(6));
  ctx.moveTo(x, yBase - h - fs(1.4)); ctx.lineTo(x - fs(3.4), yBase - h - fs(1.4)); ctx.stroke(); ctx.globalAlpha = 1;
  if (spark > 0) dot(x, yBase - h - fs(6), fs(.7), GLOW, a * spark);
}
function wireLine(x1, y1, x2, y2, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function cropRow(x, y, s, a, tall) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * tall); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .28, y - s * tall * .6, s * .3, s * .14, -.6, 0, 7);
  ctx.ellipse(x + s * .28, y - s * tall * .8, s * .3, s * .14, .6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function flowerBloom(x, y, s, a, open) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.4); ctx.stroke();
  ctx.fillStyle = PINK; ctx.beginPath();
  for (let i = 0; i < 6; i++) { const ang = i * 1.047; ctx.ellipse(x + Math.cos(ang) * s * .45 * open, y - s * 1.5 + Math.sin(ang) * s * .45 * open, s * .34 * open, s * .2 * open, ang, 0, 7); }
  ctx.fill(); ctx.fillStyle = AMBER; ctx.beginPath(); ctx.arc(x, y - s * 1.5, s * .22, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}

function sAgent(P) {
  const a = win(P, at('agent', 0), at('agent', .25), at('sooner', 0), at('sooner', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  figureGrower(cw * .24, chh * .82, fs(3), PALE, a);
  figureGrower(cw * .76, chh * .82, fs(3), AMBER, a);
  const send = ramp(P, at('agent', .25), at('agent', .8));
  letterSheet(cw * (.3 + .3 * send), chh * .4, cw * .16, chh * .16, a, 3);
  text('?', cw * .24, chh * .3, { size: 5, align: 'center', fill: PALE, a });
  text('DOUBTFUL? ASK', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('YOUR LOCAL AGENT REPLIES', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('POINTS TO REMEMBER', fs(3), fs(4.5), { size: 3, a });
}
function sSooner(P) {
  const a = win(P, at('sooner', 0), at('sooner', .25), at('sweeten', 0), at('sweeten', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const rise = ramp(P, at('sooner', .2), at('sooner', .8));
  postApparatus(cw * .5, chh * .8, fs(4 + 5 * rise), a, rise);
  wireLine(cw * .5, chh * .8 - fs(5 + 5 * rise), cw * .78, chh * .84, a, GLOW);
  dot(cw * .82, chh * .2, fs(3.4), AMBER, a * .95); ring(cw * .82, chh * .2, fs(4.4), AMBER, 2, a * .6);
  text('AT ANY TIME', cw * .3, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  text('THE SOONER THE BETTER', cw * .3, chh * .38, { size: 3, align: 'center', fill: GREEN, a });
  chip('INSTALL NOW', fs(3), fs(4.5), { size: 3, a });
}
function sSweeten(P) {
  const a = win(P, at('sweeten', 0), at('sweeten', .25), at('wait', 0), at('wait', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  const sweet = ramp(P, at('sweeten', .25), at('sweeten', .85));
  ctx.globalAlpha = a; ctx.fillStyle = sweet > .5 ? SOIL : '#5a4a3a'; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  const r = rng(7);
  for (let i = 0; i < 14; i++) { const bx = r() * cw, by = chh * (.72 + r() * .2); ring(bx, by, fs(.5), PALE, 1.6, a * sweet * .8); }
  postApparatus(cw * .22, chh * .68, fs(7), a, 1);
  for (let i = 0; i < 4; i++) cropRow(cw * (.45 + i * .13), chh * .68, fs(2.8), a, .6 + .9 * sweet);
  text('SOUR LAND, SWEETENED', cw * .6, chh * .28, { size: 3, align: 'center', fill: PALE, a });
  text('SOIL KEPT AERATED', cw * .6, chh * .36, { size: 2.6, align: 'center', fill: GREEN, a: a * sweet });
  chip('REJUVENATED', fs(3), fs(4.5), { size: 3, a });
}
function sWait(P) {
  const a = win(P, at('wait', 0), at('wait', .25), at('maximum', 0), at('maximum', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  postApparatus(cw * .24, chh * .8, fs(8), a, 1);
  const store = ramp(P, at('wait', .2), at('wait', .9));
  for (let i = 0; i < 6; i++) { const t = ramp(P, at('wait', .2 + i * .1), at('wait', .35 + i * .1)); dot(cw * (.42 + i * .08), chh * .86, fs(.8), GLOW, a * t); }
  for (let i = 0; i < 3; i++) dot(cw * (.66 + i * .09), chh * .78, fs(.5), AMBER, a * (1 - store * .5));
  text('DO NOT WAIT FOR SOWING', cw * .6, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  text('THE LONGER ERECTED, THE MORE STORED', cw * .6, chh * .38, { size: 2.4, align: 'center', fill: GLOW, a });
  chip('CURRENT ACCUMULATES', fs(3), fs(4.5), { size: 3, a });
}
function sMaximum(P) {
  const a = win(P, at('maximum', 0), at('maximum', .25), at('strip', 0), at('strip', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  const heights = [.5, .8, 1.05, 1.3, 1.5, 1.5];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('maximum', .12 + i * .12), at('maximum', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.12 + i * .15);
    cropRow(x, chh * .82, fs(3), a * t, heights[i]);
    text('Y' + (i + 1), x, chh * .92, { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  }
  postApparatus(cw * .92, chh * .82, fs(6), a, 1);
  text('MAXIMUM, YEARS 5–6', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE APPARATUS MUST NOT BE REMOVED', cw / 2, chh * .3, { size: 2.5, align: 'center', fill: RED, a });
  chip('AND IT STAYS THERE', fs(3), fs(4.5), { size: 3, a });
}
function sStrip(P) {
  const a = win(P, at('strip', 0), at('strip', .25), at('splice', 0), at('splice', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .7, a);
  const spread = ramp(P, at('strip', .2), at('strip', .85));
  ctx.globalAlpha = a * .35; ctx.fillStyle = GLOW; ctx.fillRect(cw * (.5 - .17 * spread), chh * .7, cw * .34 * spread, chh * .3); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) cropRow(cw * (.38 + i * .06), chh * .7, fs(2.4), a, .8 + .7 * spread);
  postApparatus(cw * .5, chh * .7, fs(7), a, 1);
  text('NOT ALL IN YEAR ONE', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('IT SPREADS YEAR BY YEAR', cw / 2, chh * .32, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('THE 14-FOOT STRIP', fs(3), fs(4.5), { size: 3, a });
}
function sSplice(P) {
  const a = win(P, at('splice', 0), at('splice', .25), at('flowers', 0), at('flowers', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  wireLine(cw * .08, chh * .5, cw * .42, chh * .5, a, '#c8d2d8');
  wireLine(cw * .58, chh * .5, cw * .92, chh * .5, a, '#c8d2d8');
  const join = ramp(P, at('splice', .25), at('splice', .75));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 6; i++) { const x = cw * (.42 + i * .027); ctx.moveTo(x, chh * .5 - fs(1)); ctx.lineTo(x + cw * .014, chh * .5 + fs(1)); }
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .5, fs(.9), GLOW, a * join);
  text('SPLICE 16 INCHES, TIGHTLY', cw / 2, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  text('SOLDER THE END POINTS', cw / 2, chh * .38, { size: 2.6, align: 'center', fill: GREY, a });
  chip('JOINING THE WIRES', fs(3), fs(4.5), { size: 3, a });
}
function sFlowers(P) {
  const a = win(P, at('flowers', 0), at('flowers', .25), at('era', 0), at('era', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const open = ramp(P, at('flowers', .2), at('flowers', .85));
  for (let i = 0; i < 4; i++) flowerBloom(cw * (.18 + i * .21), chh * .8, fs(3.4), a, .4 + .6 * open);
  text('BIGGER BLOOMS', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PINK, a });
  text('STRONGER PERFUME · RICHER VERDURE', cw / 2, chh * .32, { size: 2.5, align: 'center', fill: GREEN, a });
  chip('A MARVELLOUS EFFECT', fs(3), fs(4.5), { size: 3, a });
}
function sEra(P) {
  const a = ramp(P, at('era', 0), at('era', .3)); if (a <= 0) return;
  bgGrad('#1c2a1a', DEEP);
  const rise = ramp(P, at('era', .15), at('era', .65));
  dot(cw / 2, chh * (.74 - .36 * rise), fs(5), AMBER, a * .95);
  ring(cw / 2, chh * (.74 - .36 * rise), fs(6.4), AMBER, 2, a * .6);
  soilBand(chh * .8, a);
  for (let i = 0; i < 5; i++) cropRow(cw * (.14 + i * .18), chh * .8, fs(2.8), a, 1.3);
  figureGrower(cw * .5, chh * .84, fs(2.4), PALE, a);
  text('THE VEIL OF DOUBT LIFTS', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: PALE, a });
  text('A NEW ERA IN AGRICULTURE', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('DAWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAgent(P); sSooner(P); sSweeten(P); sWait(P); sMaximum(P);
  sStrip(P); sSplice(P); sFlowers(P); sEra(P);
  paperTop(.6);
});
