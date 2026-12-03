/* story.js — Electroculture, unit 8 "Opinion of Scientists" (Foreau de Courmelles, Electro Revue 1921): one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const SOIL = '#33261a', WOOD = '#9a7a52';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function groundBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y);
  ctx.fillStyle = GREEN; ctx.fillRect(0, y, cw, Math.max(2, fs(.35))); ctx.globalAlpha = 1;
}
function apparatusPost(x, y, s, a, lean) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .05, y - s, s * .1, s);
  ctx.strokeStyle = PALE; ctx.lineWidth = Math.max(1.5, s * .03); ctx.beginPath();
  ctx.moveTo(x - s * .22, y - s * .96 + lean * s * .18); ctx.lineTo(x + s * .3, y - s * .96 - lean * s * .05);
  ctx.moveTo(x - s * .12, y - s * 1.02); ctx.lineTo(x - s * .12, y - s * 1.2);
  ctx.moveTo(x + s * .1, y - s * 1.02); ctx.lineTo(x + s * .1, y - s * 1.2); ctx.stroke();
  ctx.globalAlpha = 1;
  dot(x, y - s * .98, s * .07, GLOW, a);
}
function grainEar(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(x + (i % 2 ? s * .12 : -s * .12), y - s * (.62 + i * .09), s * .09, col, a);
}
function letterShape(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.14 + i * .13), w * .76, h * .06);
  ctx.globalAlpha = 1;
}
function cloudShape(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4a52'; ctx.beginPath();
  ctx.arc(x, y, s * .5, 0, 7); ctx.arc(x + s * .45, y + s * .1, s * .38, 0, 7); ctx.arc(x - s * .45, y + s * .12, s * .34, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function rainStreaks(x, y, w, h, a, seed) {
  const r = rng(seed);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let i = 0; i < 14; i++) { const px = x + r() * w, py = y + r() * h; ctx.moveTo(px, py); ctx.lineTo(px - fs(.5), py + fs(1.6)); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function boltShape(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + s * .45, y); ctx.lineTo(x + s * .18, y + s * .5); ctx.lineTo(x + s * .5, y + s * .5);
  ctx.lineTo(x - s * .1, y + s * 1.1); ctx.lineTo(x + s * .08, y + s * .58); ctx.lineTo(x - s * .22, y + s * .58); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function compassMark(x, y, r, a, ang) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ang) * r * .8, y - Math.cos(ang) * r * .8); ctx.stroke();
  ctx.strokeStyle = GREY; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.sin(ang) * r * .6, y + Math.cos(ang) * r * .6); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', x, y - r - fs(1.2), { size: 2.6, align: 'center', fill: PALE, a });
}
function meterShape(x, y, w, h, a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ring(x + w / 2, y + h * .42, w * .3, PALE, 2, a);
  const ang = -2 + t * 2.4;
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x + w / 2, y + h * .42); ctx.lineTo(x + w / 2 + Math.sin(ang) * w * .24, y + h * .42 - Math.cos(ang) * w * .24); ctx.stroke(); ctx.globalAlpha = 1;
}

function sRevue(P) {
  const a = win(P, at('revue', 0), at('revue', .25), at('idea', 0), at('idea', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  letterShape(cw * .3, chh * .26, cw * .4, chh * .44, a);
  text('ELECTRO REVUE', cw * .5, chh * .22, { size: 3.2, align: 'center', fill: AMBER, a });
  text('JANUARY 1921', cw * .5, chh * .78, { size: 2.8, align: 'center', fill: GREY, a });
  figure(cw * .82, chh * .8, fs(3), PALE, a);
  text('Dr FOREAU DE COURMELLES', cw * .82, chh * .9, { size: 2.4, align: 'center', fill: PALE, a });
  chip('THE OPINION OF SCIENTISTS', fs(3), fs(4.5), { size: 3, a });
}
function sIdea(P) {
  const a = win(P, at('idea', 0), at('idea', .25), at('conference', 0), at('conference', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  const names = ['NOLLET', 'BERTHOLON', 'SANS'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('idea', .12 + i * .14), at('idea', .35 + i * .14)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    figure(x, chh * .84, fs(3), PALE, a * t);
    boltShape(x + fs(1.6), chh * .84 - fs(5), fs(2.4), a * t);
    text(names[i], x, chh * .94, { size: 2.7, align: 'center', fill: AMBER, a: a * t });
  }
  text('THE IDEA IS NOT NEW', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: PALE, a });
  text('EIGHTEENTH-CENTURY EXPERIMENTS', cw / 2, chh * .29, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE ABBÉS EXPERIMENTED FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sConference(P) {
  const a = win(P, at('conference', 0), at('conference', .25), at('fields', 0), at('fields', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .62, fs(4), PALE, a);
  const t = ramp(P, at('conference', .2), at('conference', .8));
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .2, cw * .72, chh * .14); ctx.globalAlpha = 1;
  text('“NEURASTHENIC” PLANT — ELECTRICITY BENEFITS IT', cw / 2, chh * .29, { size: 2.7, align: 'center', fill: '#cfe8f2', a: a * t });
  text('AMIENS · 28 FEBRUARY 1893', cw / 2, chh * .76, { size: 2.9, align: 'center', fill: AMBER, a });
  text('HORTICULTURAL SOCIETY OF PICARDIE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HIS OWN WORDS, QUOTED', fs(3), fs(4.5), { size: 3, a });
}
function sFields(P) {
  const a = win(P, at('fields', 0), at('fields', .25), at('remedy', 0), at('remedy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  const t = ramp(P, at('fields', .15), at('fields', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .62); ctx.lineTo(cw * .08 + (cw * .42 - cw * .08) * t, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  grainEar(cw * .16, chh * .8, fs(10), a, GREEN); grainEar(cw * .26, chh * .8, fs(11), a, GREEN); grainEar(cw * .36, chh * .8, fs(10), a, GREEN);
  grainEar(cw * .66, chh * .8, fs(6), a, GREY); grainEar(cw * .78, chh * .8, fs(6.5), a, GREY);
  text('METALLIC CHAINS — OXIDISED CURRENTS', cw * .25, chh * .24, { size: 2.6, align: 'center', fill: GLOW, a });
  text('TWO IDENTICAL FIELDS', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: PALE, a });
  chip('THE ELECTRIFIED FIELD GREW MORE', fs(3), fs(4.5), { size: 3, a });
}
function sRemedy(P) {
  const a = win(P, at('remedy', 0), at('remedy', .25), at('nollet', 0), at('nollet', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  grainEar(cw * .3, chh * .84, fs(7), a, GREY);
  const t = ramp(P, at('remedy', .2), at('remedy', .8));
  grainEar(cw * .62, chh * .84, fs(7 + 4 * t), a, GREEN);
  boltShape(cw * .58, chh * .84 - fs(13), fs(3.5), a * t);
  text('AILING PLANT', cw * .3, chh * .94, { size: 2.7, align: 'center', fill: GREY, a });
  text('ELECTRIFIED', cw * .62, chh * .94, { size: 2.7, align: 'center', fill: GREEN, a });
  text('BERTHOLON DEMONSTRATED IT LONG AGO', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  chip('ELECTRIFICATION AS REMEDY', fs(3), fs(4.5), { size: 3, a });
}
function sNollet(P) {
  const a = win(P, at('nollet', 0), at('nollet', .25), at('bertholon', 0), at('bertholon', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  figure(cw * .24, chh * .8, fs(3.4), PALE, a);
  text('NOLLET', cw * .24, chh * .92, { size: 2.8, align: 'center', fill: AMBER, a });
  text('TUTOR TO LOUIS XVI', cw * .24, chh * .98, { size: 2.3, align: 'center', fill: GREY, a });
  const t = ramp(P, at('nollet', .2), at('nollet', .8));
  grainEar(cw * .62, chh * .8, fs(5 + 5 * t), a, GREEN);
  dot(cw * .62, chh * .8 - fs(5 + 5 * t), fs(.9), AMBER, a);
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .8); ctx.lineTo(cw * .62, chh * .8 - fs(5 + 5 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('GERMINATION · SAP ASCENT', cw * .62, chh * .2, { size: 2.9, align: 'center', fill: GREEN, a });
  text('EVAPORATION OF THE SOIL', cw * .62, chh * .29, { size: 2.7, align: 'center', fill: GREY, a });
  chip('ANNOUNCED TO THE WORLD', fs(3), fs(4.5), { size: 3, a });
}
function sBertholon(P) {
  const a = win(P, at('bertholon', 0), at('bertholon', .25), at('paulin', 0), at('paulin', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  const t = ramp(P, at('bertholon', .2), at('bertholon', .8));
  meterShape(cw * .36, chh * .34, cw * .28, chh * .3, a, t);
  grainEar(cw * .5, chh * .84, fs(6 + 3 * t), a, GREEN);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .64); ctx.lineTo(cw * .5, chh * .8); ctx.stroke(); ctx.globalAlpha = 1;
  text('“ELECTRO-VÉGÉTOMÈTRE”', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: AMBER, a });
  text('TESTING ELECTRICITY ON PLANT LIFE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('BERTHOLON’S INSTRUMENT', fs(3), fs(4.5), { size: 3, a });
}
function sPaulin(P) {
  const a = win(P, at('paulin', 0), at('paulin', .25), at('grandeau', 0), at('grandeau', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  figure(cw * .3, chh * .82, fs(3.4), PALE, a);
  text('BROTHER PAULIN', cw * .3, chh * .93, { size: 2.7, align: 'center', fill: AMBER, a });
  grainEar(cw * .58, chh * .82, fs(10), a, GREEN); grainEar(cw * .7, chh * .82, fs(11), a, GREEN); grainEar(cw * .82, chh * .82, fs(10), a, GREEN);
  text('MONTBRISSON · 1900', cw * .7, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('AGRICULTURAL SOCIETY OF BEAUVAIS', cw * .7, chh * .29, { size: 2.5, align: 'center', fill: GREY, a });
  chip('VERY SUCCESSFUL EXPERIMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sGrandeau(P) {
  const a = win(P, at('grandeau', 0), at('grandeau', .25), at('apparatus', 0), at('apparatus', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .78, a);
  cloudShape(cw * .5, chh * .2, fs(6), a);
  rainStreaks(cw * .3, chh * .28, cw * .4, chh * .3, a, 9);
  boltShape(cw * .5 - fs(1), chh * .3, fs(4), a);
  grainEar(cw * .38, chh * .78, fs(9), a, GREEN); grainEar(cw * .62, chh * .78, fs(9), a, GREEN);
  text('NITRIFICATION OF THE SOIL', cw / 2, chh * .55, { size: 3.1, align: 'center', fill: PALE, a });
  text('DUE TO ATMOSPHERIC ELECTRICITY', cw / 2, chh * .63, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('GRANDEAU ESTABLISHED IT', fs(3), fs(4.5), { size: 3, a });
}
function sApparatus(P) {
  const a = win(P, at('apparatus', 0), at('apparatus', .25), at('double', 0), at('double', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  apparatusPost(cw * .5, chh * .84, fs(13), a, 0);
  compassMark(cw * .76, chh * .4, fs(3.4), a, 0);
  const t = ramp(P, at('apparatus', .2), at('apparatus', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .22); ctx.lineTo(cw * .5, chh * .22 + (chh * .84 - chh * .22) * t); ctx.stroke(); ctx.globalAlpha = 1;
  text('20 FT POST · ANTENNAE NORTH AND SOUTH', cw / 2, chh * .12, { size: 2.7, align: 'center', fill: PALE, a });
  text('TELLURIC CURRENTS CAPTURED', cw * .28, chh * .5, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('BY TERRESTRIAL MAGNETISM', fs(3), fs(4.5), { size: 3, a });
}
function sDouble(P) {
  const a = ramp(P, at('double', 0), at('double', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  sunDisc(cw * .82, chh * .16, fs(3.2), a, false);
  apparatusPost(cw * .4, chh * .82, fs(12), a, 0);
  grainEar(cw * .62, chh * .82, fs(10), a, GREEN); grainEar(cw * .74, chh * .82, fs(11), a, GREEN);
  boltShape(cw * .58, chh * .2, fs(4), a);
  const t = ramp(P, at('double', .2), at('double', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .4, chh * .24); ctx.lineTo(cw * .4, chh * .24 + (chh * .82 - chh * .24) * t); ctx.stroke(); ctx.globalAlpha = 1;
  text('TERRESTRIAL + AERIAL', cw / 2, chh * .12, { size: 3.2, align: 'center', fill: GLOW, a });
  text('DOUBLE PRODUCTION, NO MORE LABOUR', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('PROPAGATE THE INVENTION', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRevue(P); sIdea(P); sConference(P); sFields(P); sRemedy(P); sNollet(P);
  sBertholon(P); sPaulin(P); sGrandeau(P); sApparatus(P); sDouble(P);
  paperTop(.6);
});
