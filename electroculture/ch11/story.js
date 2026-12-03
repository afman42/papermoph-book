/* story.js — Electroculture, unit 11 "Miscellaneous Notes": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136';

function bgGrad(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function soilBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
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
function cropRow(x, y, s, a, tall, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || GREEN; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * tall); ctx.stroke();
  ctx.fillStyle = col || GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .28, y - s * tall * .6, s * .3, s * .14, -.6, 0, 7);
  ctx.ellipse(x + s * .28, y - s * tall * .8, s * .3, s * .14, .6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function wheatEar(x, y, s, a, full) {
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = Math.max(2, s * .08); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.6); ctx.stroke();
  ctx.fillStyle = AMBER; ctx.beginPath();
  for (let i = 0; i < 4; i++) { const gy = y - s * (1.1 + i * .22); ctx.ellipse(x - s * .16, gy, s * .14 * full, s * .2, -.4, 0, 7); ctx.ellipse(x + s * .16, gy, s * .14 * full, s * .2, .4, 0, 7); }
  ctx.fill(); ctx.globalAlpha = 1;
}
function rainStreaks(x, y, w, n, a, fall, len) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const rx = x + (w / n) * i, ry = y + (i % 3) * fs(1.2) + fall * fs(2);
    ctx.moveTo(rx, ry); ctx.lineTo(rx - fs(.5), ry + fs(len || 1.8));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function cloudShape(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col || '#5a6a72'; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.6, s * .7, 0, 0, 7); ctx.ellipse(x - s, y + s * .25, s, s * .55, 0, 0, 7);
  ctx.ellipse(x + s, y + s * .25, s, s * .55, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function sackPile(x, y, s, a, n) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a7a5a';
  for (let i = 0; i < n; i++) { const sx = x + (i % 3) * s * 1.1, sy = y - Math.floor(i / 3) * s * .8; ctx.beginPath(); ctx.ellipse(sx, sy, s * .55, s * .42, 0, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}

function sFallow(P) {
  const a = win(P, at('fallow', 0), at('fallow', .25), at('mystery', 0), at('mystery', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .78, a);
  postApparatus(cw * .24, chh * .78, fs(8), a, 1);
  const flow = ramp(P, at('fallow', .2), at('fallow', .85));
  wireLine(cw * .24, chh * .78 - fs(9.4), cw * .24 + cw * .55 * flow, chh * .84, a, GLOW);
  for (let i = 0; i < 5; i++) dot(cw * (.4 + i * .1), chh * .86, fs(.6), GLOW, a * flow);
  text('THE SOIL RESTS', cw * .62, chh * .3, { size: 3, align: 'center', fill: GREY, a });
  text('THE APPARATUS NEVER DOES', cw * .62, chh * .38, { size: 3, align: 'center', fill: GREEN, a });
  chip('FALLOW YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sMystery(P) {
  const a = win(P, at('mystery', 0), at('mystery', .25), at('effects', 0), at('effects', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  soilBand(chh * .8, a);
  cropRow(cw * .5, chh * .8, fs(4), a, 1.5);
  const q = ramp(P, at('mystery', .25), at('mystery', .6));
  text('?', cw * .5, chh * .34, { size: 9, align: 'center', fill: AMBER, a: a * q });
  text('WHY DOES IT GROW?', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NO MAN LIVING CAN EXPLAIN', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE GREAT MYSTERY OF LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sEffects(P) {
  const a = win(P, at('effects', 0), at('effects', .25), at('insects', 0), at('insects', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const grow = ramp(P, at('effects', .2), at('effects', .85));
  for (let i = 0; i < 4; i++) wheatEar(cw * (.18 + i * .16), chh * .8, fs(3), a, .6 + .5 * grow);
  cropRow(cw * .85, chh * .8, fs(3.4), a, 1 + grow);
  text('STRONGER · GREENER · BIGGER', cw / 2, chh * .24, { size: 3, align: 'center', fill: GREEN, a });
  text('EARLIER · MORE NUMEROUS', cw / 2, chh * .32, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('ONLY THE EFFECTS ARE KNOWN', fs(3), fs(4.5), { size: 3, a });
}
function sInsects(P) {
  const a = win(P, at('insects', 0), at('insects', .25), at('offer', 0), at('offer', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .78, a);
  cropRow(cw * .5, chh * .78, fs(4), a, 1.6);
  const vib = ramp(P, at('insects', .2), at('insects', .8));
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .45, fs(3 + i * 2.4) * (.6 + .4 * vib), GLOW, 2, a * (1 - i * .3));
  const r = rng(42);
  for (let i = 0; i < 6; i++) { const ix = cw * (.2 + r() * .6), iy = chh * (.3 + r() * .3); dot(ix, iy, fs(.45), RED, a * (1 - vib * .8)); }
  text('VIBRATIONS INSECTS CANNOT RESIST', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('AIR ⇄ EARTH', fs(3), fs(4.5), { size: 3, a });
}
function sOffer(P) {
  const a = win(P, at('offer', 0), at('offer', .25), at('splice', 0), at('splice', .25)); if (a <= 0) return;
  bgGrad('#241d10', DEEP);
  const t = ramp(P, at('offer', .2), at('offer', .6));
  for (let i = 0; i < 4; i++) { dot(cw * (.3 + i * .13), chh * .55, fs(2.2), AMBER, a * t); text('F', cw * (.3 + i * .13), chh * .55 + fs(.8), { size: 2.4, align: 'center', fill: DEEP, a: a * t }); }
  text('12,000,000 FRANCS', cw / 2, chh * .3, { size: 3.6, align: 'center', fill: AMBER, a });
  text('OFFERED BY GERMANY — IN VAIN', cw / 2, chh * .38, { size: 2.6, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .24, chh * .48); ctx.lineTo(cw * .76, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  chip('THE WORLD RIGHTS, REFUSED', fs(3), fs(4.5), { size: 3, a });
}
function sSplice(P) {
  const a = win(P, at('splice', 0), at('splice', .25), at('compass', 0), at('compass', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  wireLine(cw * .08, chh * .5, cw * .42, chh * .5, a, '#c8d2d8');
  wireLine(cw * .58, chh * .5, cw * .92, chh * .5, a, '#c8d2d8');
  const join = ramp(P, at('splice', .25), at('splice', .75));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 6; i++) { const x = cw * (.42 + i * .027); ctx.moveTo(x, chh * .5 - fs(1)); ctx.lineTo(x + cw * .014, chh * .5 + fs(1)); }
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .5, fs(.9), GLOW, a * join);
  text('SPLICE 15–16 INCHES', cw / 2, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  text('SOLDER THE ENDS · NO LEAKAGE', cw / 2, chh * .38, { size: 2.6, align: 'center', fill: GREY, a });
  chip('JOINING THE WIRE', fs(3), fs(4.5), { size: 3, a });
}
function sCompass(P) {
  const a = win(P, at('compass', 0), at('compass', .25), at('strip', 0), at('strip', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .72, a);
  ring(cw * .24, chh * .4, fs(5), PALE, 2.5, a);
  const needle = ramp(P, at('compass', .2), at('compass', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .24, chh * .4); ctx.lineTo(cw * .24 + Math.sin(needle * 3.14) * fs(3.6), chh * .4 - Math.cos(needle * 3.14) * fs(3.6)); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', cw * .24, chh * .4 - fs(6), { size: 3, align: 'center', fill: GLOW, a });
  text('S', cw * .24, chh * .4 + fs(7.4), { size: 3, align: 'center', fill: AMBER, a });
  postApparatus(cw * .58, chh * .72, fs(7), a, 1);
  wireLine(cw * .58, chh * .72 - fs(8.4), cw * .85, chh * .8, a, GLOW);
  text('POINTER SOUTH · WIRE NORTH', cw * .62, chh * .22, { size: 2.8, align: 'center', fill: PALE, a });
  chip('BY COMPASS', fs(3), fs(4.5), { size: 3, a });
}
function sStrip(P) {
  const a = win(P, at('strip', 0), at('strip', .25), at('shower', 0), at('shower', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .7, a);
  const spread = ramp(P, at('strip', .2), at('strip', .85));
  ctx.globalAlpha = a * .35; ctx.fillStyle = GLOW; ctx.fillRect(cw * (.5 - .17 * spread), chh * .7, cw * .34 * spread, chh * .3); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) cropRow(cw * (.38 + i * .06), chh * .7, fs(2.4), a, .8 + .7 * spread);
  postApparatus(cw * .5, chh * .7, fs(7), a, 1);
  text('14 FT WIDE', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: GLOW, a });
  text('UNLIMITED SOUTH TO NORTH', cw / 2, chh * .32, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE ELECTRIFIED STRIP', fs(3), fs(4.5), { size: 3, a });
}
function sShower(P) {
  const a = win(P, at('shower', 0), at('shower', .25), at('industrial', 0), at('industrial', .25)); if (a <= 0) return;
  bgGrad('#16202a', DEEP);
  soilBand(chh * .8, a);
  cloudShape(cw * .5, chh * .26, fs(4), a, '#5a6a72');
  const fall = ramp(P, at('shower', .2), at('shower', .9));
  rainStreaks(cw * .24, chh * .36, cw * .52, 14, a, fall, 1.6);
  for (let i = 0; i < 5; i++) cropRow(cw * (.24 + i * .13), chh * .8, fs(2.8), a, 1 + .5 * fall);
  text('A SLIGHT SHOWER, LONG', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('FEEBLE BUT CONTINUOUS', fs(3), fs(4.5), { size: 3, a });
}
function sIndustrial(P) {
  const a = win(P, at('industrial', 0), at('industrial', .25), at('maximum', 0), at('maximum', .25)); if (a <= 0) return;
  bgGrad('#241a10', DEEP);
  soilBand(chh * .8, a);
  cloudShape(cw * .5, chh * .24, fs(4), a, '#6a5a4a');
  const burst = ramp(P, at('industrial', .2), at('industrial', .55));
  rainStreaks(cw * .26, chh * .34, cw * .48, 16, a, burst, 3.2);
  const burn = ramp(P, at('industrial', .55), at('industrial', .9));
  for (let i = 0; i < 5; i++) cropRow(cw * (.24 + i * .13), chh * .8, fs(2.8), a, 1.2 - .6 * burn, burn > .5 ? '#6a5a3a' : GREEN);
  text('110 VOLTS · 4 HOURS', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: AMBER, a });
  text('LONGER — IT BURNS', cw / 2, chh * .97, { size: 2.4, align: 'center', fill: RED, a: a * burn });
  chip('A HEAVY SHOWER, SHORT', fs(3), fs(4.5), { size: 3, a });
}
function sMaximum(P) {
  const a = win(P, at('maximum', 0), at('maximum', .25), at('manure', 0), at('manure', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  const heights = [.5, .8, 1.05, 1.3, 1.5, 1.5];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('maximum', .12 + i * .12), at('maximum', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.12 + i * .15);
    cropRow(x, chh * .82, fs(3), a * t, heights[i]);
    text('Y' + (i + 1), x, chh * .92, { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  }
  text('MAXIMUM BETWEEN YEAR 5 AND 6', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  chip('AND IT STAYS THERE', fs(3), fs(4.5), { size: 3, a });
}
function sManure(P) {
  const a = win(P, at('manure', 0), at('manure', .25), at('layers', 0), at('layers', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const fade = ramp(P, at('manure', .25), at('manure', .85));
  sackPile(cw * .14, chh * .76, fs(2.2), a * (1 - fade * .7), 6);
  for (let i = 0; i < 4; i++) cropRow(cw * (.5 + i * .12), chh * .8, fs(3), a, .8 + .8 * fade, fade > .5 ? '#3f7a2e' : GREEN);
  text('YEAR 1: AS USUAL', cw * .26, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  text('AFTER YEAR 2: NONE', cw * .26, chh * .38, { size: 2.6, align: 'center', fill: GREEN, a: a * fade });
  text('DARKER GREEN LEAVES', cw * .68, chh * .24, { size: 2.6, align: 'center', fill: GREEN, a: a * fade });
  chip('MANURE, PHASED OUT', fs(3), fs(4.5), { size: 3, a });
}
function sLayers(P) {
  const a = win(P, at('layers', 0), at('layers', .25), at('paint', 0), at('paint', .25)); if (a <= 0) return;
  bgGrad('#16202a', DEEP);
  soilBand(chh * .82, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('layers', .15 + i * .14), at('layers', .35 + i * .14)); if (t <= 0) continue;
    ctx.globalAlpha = a * t * (.25 + i * .18); ctx.fillStyle = GLOW; ctx.fillRect(cw * .06, chh * (.16 + i * .13), cw * .88, fs(1.4)); ctx.globalAlpha = 1;
    text('+' + (i + 1), cw * .9, chh * (.19 + i * .13), { size: 2.2, align: 'center', fill: GLOW, a: a * t });
  }
  postApparatus(cw * .5, chh * .82, fs(11), a, 1);
  text('HIGHER LAYER, GREATER VOLTAGE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: PALE, a });
  chip('ELECTRICITY IN STRATA', fs(3), fs(4.5), { size: 3, a });
}
function sPaint(P) {
  const a = ramp(P, at('paint', 0), at('paint', .3)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const coat = ramp(P, at('paint', .2), at('paint', .8));
  ctx.globalAlpha = a; ctx.fillStyle = coat > .5 ? '#3f6a8a' : WOOD; ctx.fillRect(cw * .5 - fs(.7), chh * .8 - fs(10), fs(1.4), fs(10));
  ctx.fillStyle = '#9aa5ad'; ctx.fillRect(cw * .5 - fs(1.4), chh * .8 - fs(12.6), fs(2.8), fs(2.6));
  ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .8 - fs(12.6)); ctx.lineTo(cw * .5, chh * .8 - fs(16)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .8 - fs(16), fs(.7), GLOW, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#3f6a8a'; ctx.fillRect(cw * .72, chh * .68, fs(3), fs(3.4)); ctx.globalAlpha = 1;
  text('PAINT THE POST', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('NEVER THE APPARATUS OR WIRE', cw / 2, chh * .28, { size: 2.6, align: 'center', fill: RED, a });
  chip('PRESERVE THE WOOD', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFallow(P); sMystery(P); sEffects(P); sInsects(P); sOffer(P); sSplice(P);
  sCompass(P); sStrip(P); sShower(P); sIndustrial(P); sMaximum(P); sManure(P);
  sLayers(P); sPaint(P);
  paperTop(.6);
});
