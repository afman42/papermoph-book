/* story.js — Electroculture, unit 2 "Description of the Apparatus": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136', COPPER = '#c47a4a', ZINC = '#9aa5ad';

function figureGrower(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bgGrad(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDiscE(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function soilBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
}
function cropRow(x, y, s, a, tall) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * tall); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .28, y - s * tall * .6, s * .3, s * .14, -.6, 0, 7);
  ctx.ellipse(x + s * .28, y - s * tall * .8, s * .3, s * .14, .6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function postApparatus(x, yBase, h, a, spark) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - fs(.5), yBase - h, fs(1), h);
  ctx.fillStyle = ZINC; ctx.fillRect(x - fs(1.4), yBase - h - fs(2.6), fs(2.8), fs(2.6));
  ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, yBase - h - fs(2.6)); ctx.lineTo(x, yBase - h - fs(6));
  ctx.moveTo(x, yBase - h - fs(1.4)); ctx.lineTo(x - fs(3.4), yBase - h - fs(1.4)); ctx.stroke(); ctx.globalAlpha = 1;
  if (spark > 0) dot(x, yBase - h - fs(6), fs(.7), GLOW, a * spark);
}
function wireLine(x1, y1, x2, y2, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function cloudShape(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col || '#5a6a72'; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.6, s * .7, 0, 0, 7); ctx.ellipse(x - s, y + s * .25, s, s * .55, 0, 0, 7);
  ctx.ellipse(x + s, y + s * .25, s, s * .55, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function rainStreaks(x, y, w, n, a, fall) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const rx = x + (w / n) * i, ry = y + (i % 3) * fs(1.2) + fall * fs(2);
    ctx.moveTo(rx, ry); ctx.lineTo(rx - fs(.5), ry + fs(1.8));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function compassMark(x, y, r, a, northUp) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - r * .85); ctx.stroke();
  ctx.strokeStyle = GLOW; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + r * .85); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', x, y - r * 1.25, { size: 2.6, align: 'center', fill: RED, a });
  text('S', x, y + r * 1.55, { size: 2.6, align: 'center', fill: GLOW, a });
}

function sMethod(P) {
  const a = win(P, at('method', 0), at('method', .25), at('world', 0), at('world', .25)); if (a <= 0) return;
  bgGrad('#12202a', DEEP);
  soilBand(chh * .78, a);
  postApparatus(cw * .42, chh * .8, chh * .36, a, .7);
  wireLine(cw * .42, chh * .44, cw * .42, chh * .78, a);
  wireLine(cw * .42, chh * .86, cw * .88, chh * .86, a, GLOW);
  cloudShape(cw * .42, chh * .16, fs(2.6), a);
  for (let i = 0; i < 4; i++) cropRow(cw * (.58 + i * .1), chh * .8, fs(3.4), a, .9);
  text('ATMOSPHERIC ELECTRICITY', cw / 2, chh * .32, { size: 3, align: 'center', fill: GLOW, a });
  text('APPLIED TO PLANT LIFE', cw / 2, chh * .4, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sWorld(P) {
  const a = win(P, at('world', 0), at('world', .25), at('inventor', 0), at('inventor', .25)); if (a <= 0) return;
  bgGrad('#101a20', DEEP);
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#24343c'; ctx.beginPath();
  ctx.ellipse(cw * .34, chh * .42, cw * .24, chh * .2, -.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cw * .72, chh * .58, cw * .18, chh * .16, .3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const spots = [[.2, .34], [.34, .46], [.46, .36], [.62, .52], [.74, .62], [.28, .56]];
  for (let i = 0; i < spots.length; i++) {
    const t = ramp(P, at('world', .15 + i * .1), at('world', .3 + i * .1)); if (t <= 0) continue;
    dot(cw * spots[i][0], chh * spots[i][1], fs(.8), AMBER, a * t);
  }
  text('FRANCE · ENGLAND · CANADA · GERMANY', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: PALE, a });
  text('SWITZERLAND · ITALY · BELGIUM · DENMARK · SWEDEN', cw / 2, chh * .27, { size: 2.4, align: 'center', fill: GREY, a });
  text('1,000,000+ APPARATUS', cw / 2, chh * .86, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('PRACTISED WORLDWIDE', fs(3), fs(4.5), { size: 3, a });
}
function sInventor(P) {
  const a = win(P, at('inventor', 0), at('inventor', .25), at('post', 0), at('post', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  figureGrower(cw * .3, chh * .86, fs(4), PALE, a);
  postApparatus(cw * .68, chh * .84, chh * .3, a, .5);
  const seal = ramp(P, at('inventor', .3), at('inventor', .75));
  ring(cw * .3, chh * .3, fs(3.4), AMBER, 2.5, a * seal);
  text('PATENTED', cw * .3, chh * .32, { size: 2.4, align: 'center', fill: AMBER, a: a * seal });
  text('YEARS OF RESEARCH', cw * .68, chh * .3, { size: 2.8, align: 'center', fill: PALE, a });
  chip('JUSTIN CHRISTOFLEAU', fs(3), fs(4.5), { size: 3, a });
}
function sPost(P) {
  const a = win(P, at('post', 0), at('post', .25), at('sky', 0), at('sky', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .82, a);
  const rise = ramp(P, at('post', .15), at('post', .7));
  postApparatus(cw * .44, chh * .84, chh * (.16 + .34 * rise), a, .6);
  figureGrower(cw * .62, chh * .88, fs(2.6), GREY, a);
  text('20 FEET UP', cw * .66, chh * .34, { size: 3, align: 'center', fill: AMBER, a });
  text('POINTER SOUTH · POINTER TO SKY', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  chip('POSITION FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sSky(P) {
  const a = win(P, at('sky', 0), at('sky', .25), at('south', 0), at('south', .25)); if (a <= 0) return;
  bgGrad('#12242e', DEEP);
  soilBand(chh * .8, a);
  cloudShape(cw * .4, chh * .16, fs(3), a);
  postApparatus(cw * .4, chh * .82, chh * .36, a, 1);
  const flow = ramp(P, at('sky', .2), at('sky', .85));
  for (let i = 0; i < 3; i++) dot(cw * .4, chh * (.26 + i * .16 * flow + i * .05), fs(.8), GLOW, a);
  wireLine(cw * .4, chh * .46, cw * .4, chh * .8, a, GLOW);
  text('POSITIVE AIR → NEGATIVE EARTH', cw / 2, chh * .66, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('THE UPRIGHT POINTER', fs(3), fs(4.5), { size: 3, a });
}
function sSouth(P) {
  const a = win(P, at('south', 0), at('south', .25), at('sun', 0), at('sun', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .78, a);
  postApparatus(cw * .34, chh * .8, chh * .34, a, .4);
  compassMark(cw * .72, chh * .4, fs(4.4), a, true);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .88); ctx.lineTo(cw * .94, chh * .88); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TERRESTRIAL MAGNETISM', cw / 2, chh * .64, { size: 2.8, align: 'center', fill: AMBER, a });
  text('TELLURIC CURRENTS', cw / 2, chh * .72, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE SOUTH POINTER', fs(3), fs(4.5), { size: 3, a });
}
function sSun(P) {
  const a = win(P, at('sun', 0), at('sun', .25), at('thermo', 0), at('thermo', .25)); if (a <= 0) return;
  bgGrad('#241c0c', DEEP);
  soilBand(chh * .82, a);
  const arc = ramp(P, at('sun', .15), at('sun', .85));
  sunDiscE(cw * (.14 + .72 * arc), chh * (.3 - .16 * Math.sin(arc * 3.14)), fs(3.4), a, false);
  // casing with flanges
  const cx = cw * .5, cy = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = ZINC; ctx.fillRect(cx - fs(4), cy - fs(3), fs(8), fs(6));
  ctx.fillStyle = '#7d8891';
  for (let i = 0; i < 4; i++) ctx.fillRect(cx - fs(4) + i * fs(2), cy - fs(3.8), fs(.7), fs(7.6));
  ctx.globalAlpha = 1;
  dot(cx, cy, fs(1.1), AMBER, a * (.3 + .7 * arc));
  text('EAST AT DAWN · WEST BY AFTERNOON', cw / 2, chh * .74, { size: 2.7, align: 'center', fill: PALE, a });
  text('AN ELECTRIC DEPOT, ALL DAY', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: AMBER, a });
  chip("THE SUN'S ACTION", fs(3), fs(4.5), { size: 3, a });
}
function sThermo(P) {
  const a = win(P, at('thermo', 0), at('thermo', .25), at('frost', 0), at('frost', .25)); if (a <= 0) return;
  bgGrad('#1c1a12', DEEP);
  sunDiscE(cw * .2, chh * .22, fs(3), a, false);
  // tube: copper top in sun, zinc below in shade
  const x = cw * .48, y = chh * .3;
  ctx.globalAlpha = a; ctx.fillStyle = COPPER; ctx.fillRect(x - fs(1.2), y, fs(2.4), fs(5));
  ctx.fillStyle = ZINC; ctx.fillRect(x - fs(1.2), y + fs(5), fs(2.4), fs(5));
  ctx.fillStyle = PALE; ctx.fillRect(x - fs(1.5), y + fs(4.7), fs(3), fs(.6)); ctx.globalAlpha = 1;
  text('COPPER', x + fs(6), y + fs(2.6), { size: 2.6, align: 'center', fill: COPPER, a });
  text('ZINC', x + fs(6), y + fs(7.6), { size: 2.6, align: 'center', fill: ZINC, a });
  const cur = ramp(P, at('thermo', .25), at('thermo', .8));
  dot(x, y + fs(2 + 6 * cur), fs(.8), GLOW, a);
  text('ONE JOINT IN SUN · ONE IN SHADE', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: PALE, a });
  chip('THERMOELECTRIC MAGAZINE', fs(3), fs(4.5), { size: 3, a });
}
function sFrost(P) {
  const a = win(P, at('frost', 0), at('frost', .25), at('wind', 0), at('wind', .25)); if (a <= 0) return;
  bgGrad('#16222c', DEEP);
  soilBand(chh * .8, a);
  postApparatus(cw * .5, chh * .82, chh * .36, a, .8);
  const r = rng(7);
  for (let i = 0; i < 14; i++) dot(cw * r(), chh * r() * .6, fs(.45), '#cfe8f2', a * .8);
  text('✻ ✻ ✻', cw / 2, chh * .24, { size: 3.4, align: 'center', fill: '#cfe8f2', a });
  text('COLD MAKES CURRENT TOO', cw / 2, chh * .66, { size: 2.8, align: 'center', fill: PALE, a });
  chip('COLD AND FROST', fs(3), fs(4.5), { size: 3, a });
}
function sWind(P) {
  const a = win(P, at('wind', 0), at('wind', .25), at('rain', 0), at('rain', .25)); if (a <= 0) return;
  bgGrad('#14202a', DEEP);
  soilBand(chh * .82, a);
  postApparatus(cw * .3, chh * .84, chh * .34, a, .6);
  const vib = ramp(P, at('wind', .2), at('wind', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let wv = 0; wv < 3; wv++) {
    const wy = chh * (.2 + wv * .08);
    ctx.moveTo(cw * .3, wy);
    for (let i = 1; i <= 6; i++) ctx.lineTo(cw * (.3 + i * .09), wy + Math.sin(i * 1.6 + vib * 6) * fs(.7));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('WIRES VIBRATE · AIR GIVES UP ITS CHARGE', cw / 2, chh * .6, { size: 2.7, align: 'center', fill: PALE, a });
  chip('EFFECT OF WIND', fs(3), fs(4.5), { size: 3, a });
}
function sRain(P) {
  const a = win(P, at('rain', 0), at('rain', .25), at('wire', 0), at('wire', .25)); if (a <= 0) return;
  bgGrad('#12202a', DEEP);
  soilBand(chh * .82, a);
  cloudShape(cw * .5, chh * .18, fs(3.2), a);
  rainStreaks(cw * .36, chh * .28, cw * .28, 7, a, ramp(P, at('rain', .2), at('rain', .9)));
  // saucer: zinc bowl, copper plate
  const sx = cw * .5, sy = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = ZINC; ctx.beginPath(); ctx.ellipse(sx, sy, fs(5), fs(1.6), 0, 0, 7); ctx.fill();
  ctx.fillStyle = COPPER; ctx.beginPath(); ctx.ellipse(sx, sy - fs(.5), fs(3.4), fs(1), 0, 0, 7); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(sx, sy - fs(.9), fs(2.2), fs(.6), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  postApparatus(sx, chh * .84, chh * .22, a, .3);
  text('ZINC + COPPER + RAIN', cw / 2, chh * .68, { size: 2.9, align: 'center', fill: PALE, a });
  text('A VOLTAIC BATTERY', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('EFFECT OF RAIN', fs(3), fs(4.5), { size: 3, a });
}
function sWire(P) {
  const a = win(P, at('wire', 0), at('wire', .25), at('soil', 0), at('soil', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .72, a);
  postApparatus(cw * .2, chh * .74, chh * .3, a, .7);
  wireLine(cw * .2, chh * .44, cw * .2, chh * .72, a);
  const run = ramp(P, at('wire', .2), at('wire', .85));
  wireLine(cw * .2, chh * .82, cw * (.2 + .68 * run), chh * .82, a, GLOW);
  compassMark(cw * .84, chh * .3, fs(3.6), a, true);
  text('STRAIGHT TO MAGNETIC NORTH', cw / 2, chh * .58, { size: 2.9, align: 'center', fill: PALE, a });
  text('FLUX AND REFLUX IN THE SOIL', cw / 2, chh * .66, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('THE GALVANISED WIRE', fs(3), fs(4.5), { size: 3, a });
}
function sSoil(P) {
  const a = ramp(P, at('soil', 0), at('soil', .3)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .66, a);
  wireLine(cw * .08, chh * .78, cw * .92, chh * .78, a, GLOW);
  const pulse = ramp(P, at('soil', .2), at('soil', .9));
  for (let i = 0; i < 5; i++) dot(cw * (.16 + i * .17), chh * .78, fs(.8), GLOW, a * (.35 + .65 * pulse));
  for (let i = 0; i < 7; i++) cropRow(cw * (.12 + i * .12), chh * .68, fs(3.8), a, 1.2);
  text('INSECTS AND PARASITES DESTROYED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: RED, a });
  text('NITROGEN FOR THE PLANTS', cw / 2, chh * .29, { size: 3, align: 'center', fill: GREEN, a });
}

scrollStory(P => {
  sMethod(P); sWorld(P); sInventor(P); sPost(P); sSky(P); sSouth(P); sSun(P);
  sThermo(P); sFrost(P); sWind(P); sRain(P); sWire(P); sSoil(P);
  paperTop(.6);
});
