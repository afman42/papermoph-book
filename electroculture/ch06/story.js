/* story.js — Electroculture, unit 6 "Scientific Chat" (George Blanchard): one scene per step, drawn from P alone. */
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
function boltShape(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + s * .45, y); ctx.lineTo(x + s * .18, y + s * .5); ctx.lineTo(x + s * .5, y + s * .5);
  ctx.lineTo(x - s * .1, y + s * 1.1); ctx.lineTo(x + s * .08, y + s * .58); ctx.lineTo(x - s * .22, y + s * .58); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function micelleDot(x, y, r, a, swap) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = swap ? RED : GLOW; ctx.beginPath(); ctx.arc(x, y, r * .55, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text(swap ? '−' : '+', x, y + fs(.8), { size: 2.6, align: 'center', fill: DEEP, a });
  text(swap ? '+' : '−', x + r * .72, y - r * .55, { size: 2.2, align: 'center', fill: swap ? GLOW : RED, a });
}
function letterShape(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = GREY;
  for (let i = 0; i < 4; i++) ctx.fillRect(x + w * .12, y + h * (.18 + i * .17), w * .76, h * .07);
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

function sAll(P) {
  const a = win(P, at('all', 0), at('all', .25), at('voltage', 0), at('voltage', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .78, a);
  grainEar(cw * .3, chh * .78, fs(8), a, GREEN); grainEar(cw * .42, chh * .78, fs(9), a, GREEN); grainEar(cw * .54, chh * .78, fs(8), a, GREEN);
  const strike = ramp(P, at('all', .3), at('all', .8));
  text('“ALL”', cw * .76, chh * .3, { size: 4.2, align: 'center', fill: PALE, a });
  ctx.globalAlpha = a * strike; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .68, chh * .34); ctx.lineTo(cw * .84, chh * .22); ctx.stroke(); ctx.globalAlpha = 1;
  text('ONE WORD TOO MANY', cw * .76, chh * .42, { size: 2.7, align: 'center', fill: RED, a });
  text('CRYPTOGAMIC DISEASE — YES', cw * .42, chh * .92, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('A CORRECTION, FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sVoltage(P) {
  const a = win(P, at('voltage', 0), at('voltage', .25), at('methods', 0), at('methods', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  const dial = ramp(P, at('voltage', .15), at('voltage', .7));
  ring(cw * .5, chh * .4, fs(6), PALE, 2.5, a);
  const ang = -2.2 + dial * 2.6;
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .4); ctx.lineTo(cw * .5 + Math.sin(ang) * fs(5), chh * .4 - Math.cos(ang) * fs(5)); ctx.stroke(); ctx.globalAlpha = 1;
  text('110 V', cw * .36, chh * .58, { size: 2.8, align: 'center', fill: GREY, a });
  text('220 V', cw * .64, chh * .58, { size: 2.8, align: 'center', fill: RED, a });
  grainEar(cw * .24, chh * .8, fs(6 * (1 - .5 * dial)), a, GREEN);
  grainEar(cw * .76, chh * .8, fs(6), a, AMBER);
  text('A FEW HOURS — HELPS', cw * .24, chh * .92, { size: 2.5, align: 'center', fill: GREY, a });
  text('CONTINUOUS — ERADICATES', cw * .76, chh * .92, { size: 2.5, align: 'center', fill: RED, a });
  chip('BRETON · KOVESSI 1912', fs(3), fs(4.5), { size: 3, a });
}
function sMethods(P) {
  const a = win(P, at('methods', 0), at('methods', .25), at('formula', 0), at('formula', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = ['INDUCTION', 'HIGH-TENSION LIGHT', 'ULTRA-VIOLET'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('methods', .15 + i * .15), at('methods', .35 + i * .15)); if (t <= 0) continue;
    const y = chh * (.3 + i * .16);
    text(items[i], cw * .5, y, { size: 3.1, align: 'center', fill: GREY, a: a * t });
    ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(cw * .3, y - fs(.6)); ctx.lineTo(cw * .7, y - fs(.6)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('RHEIMS CONGRESS, 1912', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('OTHER METHODS, SET ASIDE', fs(3), fs(4.5), { size: 3, a });
}
function sFormula(P) {
  const a = win(P, at('formula', 0), at('formula', .25), at('micelles', 0), at('micelles', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  apparatusPost(cw * .5, chh * .8, fs(12), a, 0);
  const flow = ramp(P, at('formula', .15), at('formula', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .24); ctx.lineTo(cw * .5, chh * .24 + (chh * .8 - chh * .24) * flow); ctx.stroke(); ctx.globalAlpha = 1;
  text('CONTINUOUS FLOW', cw / 2, chh * .14, { size: 3.4, align: 'center', fill: GLOW, a });
  text('LOW INTENSITY', cw / 2, chh * .92, { size: 3, align: 'center', fill: PALE, a });
  chip('THE ONLY RATIONAL METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sMicelles(P) {
  const a = win(P, at('micelles', 0), at('micelles', .25), at('vital', 0), at('vital', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  const drift = ramp(P, at('micelles', .15), at('micelles', .85));
  const spots = [[.22, .3], [.42, .5], [.6, .32], [.76, .55], [.32, .68], [.58, .7]];
  for (let i = 0; i < spots.length; i++) {
    const t = ramp(P, at('micelles', .1 + i * .08), at('micelles', .3 + i * .08)); if (t <= 0) continue;
    micelleDot(cw * (spots[i][0] + .04 * Math.sin(drift * 6.28 + i)), chh * spots[i][1], fs(2.6), a * t, i % 2 === 0);
  }
  text('MICELLES — ELECTRICAL GRANULES', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: PALE, a });
  chip('LUMIÈRE’S GRAINS OF LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sVital(P) {
  const a = win(P, at('vital', 0), at('vital', .25), at('shocks', 0), at('shocks', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  const rise = ramp(P, at('vital', .15), at('vital', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .84); ctx.quadraticCurveTo(cw * .3, chh * .5, cw * .34, chh * .84 - (chh * .6) * rise); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .34, chh * .84 - chh * .6 * rise, fs(1.2), GLOW, a);
  figure(cw * .68, chh * .92, fs(4), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .68, chh * .92 - fs(4.4)); ctx.lineTo(cw * .68, chh * .92 - fs(4.4) - chh * .25 * rise); ctx.stroke(); ctx.globalAlpha = 1;
  text('SAP', cw * .34, chh * .94, { size: 2.8, align: 'center', fill: GREEN, a });
  text('BLOOD', cw * .68, chh * .94, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE TRUE VITAL FLUID', fs(3), fs(4.5), { size: 3, a });
}
function sShocks(P) {
  const a = win(P, at('shocks', 0), at('shocks', .25), at('analogy', 0), at('analogy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  boltShape(cw * .24, chh * .24, fs(6), a);
  grainEar(cw * .7, chh * .82, fs(9), a, GREEN);
  const no = ramp(P, at('shocks', .3), at('shocks', .8));
  ctx.globalAlpha = a * no; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .22); ctx.lineTo(cw * .36, chh * .48); ctx.moveTo(cw * .36, chh * .22); ctx.lineTo(cw * .2, chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  text('POWERFUL CURRENTS — “RIDICULOUS”', cw / 2, chh * .62, { size: 2.8, align: 'center', fill: PALE, a });
  text('NO SUGGESTION TO A PLANT', cw / 2, chh * .7, { size: 2.7, align: 'center', fill: GREY, a });
  chip('NOT CURRENTS THAT SHOCK', fs(3), fs(4.5), { size: 3, a });
}
function sAnalogy(P) {
  const a = win(P, at('analogy', 0), at('analogy', .25), at('nitrogen', 0), at('nitrogen', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  figure(cw * .26, chh * .84, fs(3), PALE, a);
  dot(cw * .3, chh * .84 - fs(1), fs(1), AMBER, a);
  grainEar(cw * .72, chh * .84, fs(9), a, GREEN);
  const link = ramp(P, at('analogy', .25), at('analogy', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .5); ctx.quadraticCurveTo(cw * .5, chh * .36, cw * .34 + (cw * .64 - cw * .34) * link, chh * .5 - (chh * .5 - chh * .42) * link); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('INFANT CARE', cw * .26, chh * .94, { size: 2.6, align: 'center', fill: GREY, a });
  text('CROP CULTURE', cw * .72, chh * .94, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('THE SAME FEEBLE CURRENT', fs(3), fs(4.5), { size: 3, a });
}
function sNitrogen(P) {
  const a = win(P, at('nitrogen', 0), at('nitrogen', .25), at('darkness', 0), at('darkness', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .76, a);
  cloudShape(cw * .5, chh * .2, fs(6), a);
  rainStreaks(cw * .3, chh * .28, cw * .4, chh * .3, a, 7);
  const names = ['NOLLET', 'BERTHOLON', 'BECQUEREL', 'BERTHELOT'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('nitrogen', .15 + i * .12), at('nitrogen', .35 + i * .12)); if (t <= 0) continue;
    text(names[i], cw * (.18 + i * .21), chh * .6, { size: 2.5, align: 'center', fill: AMBER, a: a * t });
  }
  text('NITRATES · CYANAMIDE', cw / 2, chh * .9, { size: 3, align: 'center', fill: GREEN, a });
  chip('FIXATION OF NITROGEN', fs(3), fs(4.5), { size: 3, a });
}
function sDarkness(P) {
  const a = win(P, at('darkness', 0), at('darkness', .25), at('humidity', 0), at('humidity', .25)); if (a <= 0) return;
  bg('#0a0d08', DEEP);
  groundBand(chh * .84, a);
  const cur = ramp(P, at('darkness', .25), at('darkness', .8));
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(cw * .46, chh * .78, cw * .08, chh * .06); ctx.globalAlpha = 1;
  grainEar(cw * .5, chh * .78, fs(3 + 6 * cur), a, GREEN);
  dot(cw * .5, chh * .78 - fs(3 + 6 * cur), fs(.8 + cur), AMBER, a);
  ctx.globalAlpha = a * cur; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .5); ctx.lineTo(cw * .46, chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
  boltShape(cw * .16, chh * .34, fs(4), a * cur);
  text('IN DARKNESS IT PERISHES', cw / 2, chh * .16, { size: 3, align: 'center', fill: GREY, a });
  text('A FEEBLE CURRENT — PERFECT FRUIT', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('BASTY: SOLAR ELECTRICITY REPLACED', fs(3), fs(4.5), { size: 3, a });
}
function sHumidity(P) {
  const a = win(P, at('humidity', 0), at('humidity', .25), at('beetroot', 0), at('beetroot', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .7, a);
  const wet = ramp(P, at('humidity', .2), at('humidity', .8));
  ctx.globalAlpha = a * .45 * wet; ctx.fillStyle = GLOW; ctx.fillRect(cw * .08, chh * .72, cw * .36, chh * .26); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .45; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .56, chh * .72, cw * .36, chh * .26); ctx.globalAlpha = 1;
  rainStreaks(cw * .1, chh * .74, cw * .32, chh * .2, a * wet, 11);
  text('ELECTRIFIED — DOUBLE HUMIDITY', cw * .26, chh * .42, { size: 2.6, align: 'center', fill: GLOW, a });
  text('COMPARISON PLOT', cw * .74, chh * .42, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SUPERIOR IN DROUGHT', fs(3), fs(4.5), { size: 3, a });
}
function sBeetroot(P) {
  const a = win(P, at('beetroot', 0), at('beetroot', .25), at('rye', 0), at('rye', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .74, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('beetroot', .15 + i * .18), at('beetroot', .4 + i * .18)); if (t <= 0) continue;
    const x = cw * (.26 + i * .22);
    dot(x, chh * .8, fs(1.6), RED, a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x, chh * .78); ctx.lineTo(x - fs(.8), chh * .68); ctx.moveTo(x, chh * .78); ctx.lineTo(x + fs(.8), chh * .68); ctx.stroke(); ctx.globalAlpha = 1;
    text('YEAR ' + (i + 1), x, chh * .92, { size: 2.6, align: 'center', fill: i < 2 ? GREEN : GREY, a: a * t });
  }
  text('TWO CROPS IN SUCCESSION', cw / 2, chh * .3, { size: 3.1, align: 'center', fill: PALE, a });
  text('NORMALLY EVERY THIRD YEAR', cw / 2, chh * .4, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE BEETROOT FIELD', fs(3), fs(4.5), { size: 3, a });
}
function sRye(P) {
  const a = win(P, at('rye', 0), at('rye', .25), at('oats', 0), at('oats', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  const regrow = ramp(P, at('rye', .3), at('rye', .85));
  grainEar(cw * .3, chh * .82, fs(4 + 5 * regrow), a, AMBER);
  grainEar(cw * .42, chh * .82, fs(4 + 5.5 * regrow), a, AMBER);
  grainEar(cw * .68, chh * .82, fs(6.5), a, GREY);
  text('CUT AT 22 IN — REGROWN 4 FT 6 IN', cw * .36, chh * .2, { size: 2.7, align: 'center', fill: AMBER, a });
  text('NEVER CUT', cw * .68, chh * .2, { size: 2.7, align: 'center', fill: GREY, a });
  letterShape(cw * .78, chh * .55, cw * .16, chh * .2, a);
  text('FRISON, CAMBRAI', cw * .86, chh * .8, { size: 2.4, align: 'center', fill: GREY, a });
  chip('TWO CROPS OF RYE', fs(3), fs(4.5), { size: 3, a });
}
function sOats(P) {
  const a = ramp(P, at('oats', 0), at('oats', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  grainEar(cw * .3, chh * .82, fs(11), a, AMBER); grainEar(cw * .4, chh * .82, fs(12), a, AMBER); grainEar(cw * .5, chh * .82, fs(11), a, AMBER);
  grainEar(cw * .72, chh * .82, fs(6), a, GREY); grainEar(cw * .82, chh * .82, fs(6.5), a, GREY);
  text('4 FT · 54 GRAINS', cw * .4, chh * .16, { size: 3.2, align: 'center', fill: AMBER, a });
  text('32 IN · 29 GRAINS', cw * .77, chh * .16, { size: 3, align: 'center', fill: GREY, a });
  text('CROIX DE MISSION', cw * .4, chh * .93, { size: 2.7, align: 'center', fill: GREEN, a });
  text('UNTREATED', cw * .77, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HOMAGE TO FACTS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAll(P); sVoltage(P); sMethods(P); sFormula(P); sMicelles(P); sVital(P);
  sShocks(P); sAnalogy(P); sNitrogen(P); sDarkness(P); sHumidity(P);
  sBeetroot(P); sRye(P); sOats(P);
  paperTop(.6);
});
