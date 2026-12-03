/* story.js — Electroculture, unit 7 "Application of Electricity to Plant Life" (G. Blanchard): one scene per step, drawn from P alone. */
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
function vineRow(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = Math.max(1.5, s * .06); ctx.beginPath();
  ctx.moveTo(x - s * .8, y - s * .75); ctx.lineTo(x + s * .8, y - s * .75);
  ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .6, y - s * .8); ctx.moveTo(x + s * .6, y); ctx.lineTo(x + s * .6, y - s * .8); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x - s * .35, y - s * .85, s * .3, 0, 7); ctx.arc(x, y - s * 1, s * .36, 0, 7); ctx.arc(x + s * .35, y - s * .85, s * .3, 0, 7); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * .7); ctx.stroke(); ctx.globalAlpha = 1;
}
function treeShape(x, y, s, a, fruit) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  if (fruit) { dot(x - s * .3, y - s * .95, s * .09, AMBER, a); dot(x + s * .25, y - s * 1.15, s * .09, AMBER, a); dot(x + s * .05, y - s * .7, s * .09, AMBER, a); }
}
function grainEar(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(x + (i % 2 ? s * .12 : -s * .12), y - s * (.62 + i * .09), s * .09, col, a);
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
function grapeBunch(x, y, s, a) {
  dot(x, y, s * .3, '#7a5ba6', a); dot(x - s * .3, y + s * .25, s * .28, '#7a5ba6', a); dot(x + s * .3, y + s * .25, s * .28, '#7a5ba6', a);
  dot(x, y + s * .5, s * .26, '#7a5ba6', a); dot(x - s * .15, y + s * .72, s * .22, '#7a5ba6', a); dot(x + s * .15, y + s * .72, s * .22, '#7a5ba6', a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - s * .5); ctx.lineTo(x, y - s * .15); ctx.stroke(); ctx.globalAlpha = 1;
}
function compassMark(x, y, r, a, ang) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ang) * r * .8, y - Math.cos(ang) * r * .8); ctx.stroke();
  ctx.strokeStyle = GREY; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.sin(ang) * r * .6, y + Math.cos(ang) * r * .6); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', x, y - r - fs(1.2), { size: 2.6, align: 'center', fill: PALE, a });
}
function growBar(x, y, w, h, t, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y - h * t, w, h * t); ctx.globalAlpha = 1;
}

function sForces(P) {
  const a = win(P, at('forces', 0), at('forces', .25), at('manure', 0), at('manure', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  sunDisc(cw * .2, chh * .22, fs(3.6), a, false);
  cloudShape(cw * .55, chh * .2, fs(5), a);
  rainStreaks(cw * .46, chh * .28, cw * .2, chh * .22, a, 3);
  boltShape(cw * .82, chh * .16, fs(4.5), a);
  grainEar(cw * .3, chh * .82, fs(9), a, GREEN); grainEar(cw * .5, chh * .82, fs(10), a, GREEN); grainEar(cw * .7, chh * .82, fs(9), a, GREEN);
  text('SUN · RAIN · AIR NITROGEN · ATMOSPHERIC ELECTRICITY', cw / 2, chh * .55, { size: 2.7, align: 'center', fill: PALE, a });
  chip('NATURE ALONE IS RICH ENOUGH', fs(3), fs(4.5), { size: 3, a });
}
function sManure(P) {
  const a = win(P, at('manure', 0), at('manure', .25), at('capture', 0), at('capture', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .62, a);
  const t = ramp(P, at('manure', .2), at('manure', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .74, cw * .2, chh * .07, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  boltShape(cw * .5 - fs(1), chh * .74 - fs(4) * t, fs(3), a * t);
  grainEar(cw * .5, chh * .62, fs(4 + 4 * t), a, GREEN);
  text('DECOMPOSING FERTILISER', cw / 2, chh * .28, { size: 3.1, align: 'center', fill: GREY, a });
  text('GIVES OFF AN ELECTRIC CURRENT', cw / 2, chh * .37, { size: 3.1, align: 'center', fill: GLOW, a });
  chip('THE CURRENT FEEDS THE PLANT', fs(3), fs(4.5), { size: 3, a });
}
function sCapture(P) {
  const a = win(P, at('capture', 0), at('capture', .25), at('crops', 0), at('crops', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  cloudShape(cw * .3, chh * .18, fs(5), a); cloudShape(cw * .68, chh * .14, fs(4.5), a);
  apparatusPost(cw * .5, chh * .82, fs(12), a, 0);
  const t = ramp(P, at('capture', .2), at('capture', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .24); ctx.quadraticCurveTo(cw * .42, chh * .3, cw * .5, chh * .24);
  ctx.moveTo(cw * .68, chh * .2); ctx.quadraticCurveTo(cw * .58, chh * .28, cw * .5, chh * .24); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .24, fs(1 + t), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .3 + (chh * .82 - chh * .3) * t); ctx.stroke(); ctx.globalAlpha = 1;
  text('CAPTURED · DRAINED · DIRECTED', cw / 2, chh * .93, { size: 3, align: 'center', fill: PALE, a });
  chip('A FORCE THAT COSTS NOTHING', fs(3), fs(4.5), { size: 3, a });
}
function sCrops(P) {
  const a = win(P, at('crops', 0), at('crops', .25), at('vines', 0), at('vines', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  const t = ramp(P, at('crops', .15), at('crops', .8));
  grainEar(cw * .18, chh * .82, fs(5 + 7 * t), a, AMBER);
  grainEar(cw * .32, chh * .82, fs(5 + 8 * t), a, AMBER);
  text('OATS 7 FT', cw * .25, chh * .12, { size: 2.8, align: 'center', fill: AMBER, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .52, chh * .82); ctx.lineTo(cw * .52, chh * .82 - fs(6 + 4 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .52, chh * .82 - fs(6 + 4 * t), fs(1.2), GREEN, a);
  text('TREFOIL 5 FT 3 IN', cw * .52, chh * .3, { size: 2.6, align: 'center', fill: GREEN, a });
  for (let i = 0; i < 4; i++) dot(cw * (.72 + i * .06), chh * .88, fs(1 + .5 * t), AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .8, chh * .82); ctx.lineTo(cw * .8, chh * .82 - fs(7 + 4 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('POTATOES 6 FT 3 IN · 30–35 TUBERS', cw * .8, chh * .12, { size: 2.5, align: 'center', fill: PALE, a });
  chip('NO MANURE, NO IRRIGATION', fs(3), fs(4.5), { size: 3, a });
}
function sVines(P) {
  const a = win(P, at('vines', 0), at('vines', .25), at('peartree', 0), at('peartree', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  const cure = ramp(P, at('vines', .2), at('vines', .8));
  vineRow(cw * .34, chh * .8, fs(7.5), a, cure > .5 ? GREEN : GREY);
  grapeBunch(cw * .26, chh * .8 - fs(4.5), fs(2.2), a * cure);
  grapeBunch(cw * .42, chh * .8 - fs(4.5), fs(2.2), a * cure);
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .66, chh * .78, fs(.8), fs(3.4)); ctx.globalAlpha = 1;
  dot(cw * .78, chh * .8, fs(1.8), RED, a);
  text('PHYLLOXERA VINES CURED', cw * .34, chh * .18, { size: 2.9, align: 'center', fill: GREEN, a });
  text('CARROTS 19 IN · BEETROOT 18 IN', cw * .72, chh * .3, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('SWEETER GRAPES, RICHER IN ALCOHOL', fs(3), fs(4.5), { size: 3, a });
}
function sPeartree(P) {
  const a = win(P, at('peartree', 0), at('peartree', .25), at('magnetic', 0), at('magnetic', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  const revive = ramp(P, at('peartree', .2), at('peartree', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .5 - fs(.7), chh * .82 - fs(5), fs(1.4), fs(5)); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * (.25 + .75 * revive); ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.arc(cw * .5, chh * .82 - fs(7.5), fs(3.4), 0, 7); ctx.arc(cw * .5 - fs(2.4), chh * .82 - fs(5.6), fs(2.3), 0, 7); ctx.arc(cw * .5 + fs(2.4), chh * .82 - fs(5.6), fs(2.3), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5 - fs(1.6), chh * .82 - fs(6.6), fs(.8), AMBER, a * revive);
  dot(cw * .5 + fs(1.4), chh * .82 - fs(7.4), fs(.8), AMBER, a * revive);
  dot(cw * .5, chh * .82 - fs(5.2), fs(.8), AMBER, a * revive);
  text('HARDLY ANY BARK LEFT', cw / 2, chh * .16, { size: 3, align: 'center', fill: GREY, a });
  text('AN ABUNDANCE OF PEARS', cw / 2, chh * .93, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE OLD PEAR TREE REVIVED', fs(3), fs(4.5), { size: 3, a });
}
function sMagnetic(P) {
  const a = win(P, at('magnetic', 0), at('magnetic', .25), at('weather', 0), at('weather', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  apparatusPost(cw * .5, chh * .84, fs(13), a, 0);
  const t = ramp(P, at('magnetic', .2), at('magnetic', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .22); ctx.lineTo(cw * .5, chh * .22 + (chh * .84 - chh * .22) * t); ctx.stroke(); ctx.globalAlpha = 1;
  text('POINT SOUTH', cw * .3, chh * .3, { size: 2.8, align: 'center', fill: AMBER, a });
  text('HEAD NORTH', cw * .72, chh * .3, { size: 2.8, align: 'center', fill: GLOW, a });
  text('AERIALS SKYWARD', cw * .5, chh * .1, { size: 2.8, align: 'center', fill: PALE, a });
  compassMark(cw * .82, chh * .62, fs(3), a, 0);
  chip('A MAGNETIC MASS ON A POST', fs(3), fs(4.5), { size: 3, a });
}
function sWeather(P) {
  const a = win(P, at('weather', 0), at('weather', .25), at('years', 0), at('years', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  apparatusPost(cw * .5, chh * .82, fs(12), a, 0);
  sunDisc(cw * .16, chh * .2, fs(3.2), a, false);
  cloudShape(cw * .84, chh * .18, fs(4.5), a);
  rainStreaks(cw * .76, chh * .26, cw * .16, chh * .2, a, 5);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .5); ctx.quadraticCurveTo(cw * .2, chh * .44, cw * .32, chh * .5);
  ctx.moveTo(cw * .1, chh * .58); ctx.quadraticCurveTo(cw * .2, chh * .53, cw * .3, chh * .58); ctx.stroke(); ctx.globalAlpha = 1;
  text('SUN · RAIN · WIND · FROST', cw / 2, chh * .93, { size: 3, align: 'center', fill: PALE, a });
  chip('EACH SUPPLIES ITS FORCE', fs(3), fs(4.5), { size: 3, a });
}
function sYears(P) {
  const a = win(P, at('years', 0), at('years', .25), at('trial', 0), at('trial', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  const heights = [.35, .5, .65, .8, .95, 1];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('years', .12 + i * .1), at('years', .32 + i * .1)); if (t <= 0) continue;
    growBar(cw * (.14 + i * .13), chh * .84, cw * .08, chh * .5 * heights[i], t, i < 4 ? GREEN : AMBER, a);
    text('YR ' + (i + 1), cw * (.18 + i * .13), chh * .93, { size: 2.4, align: 'center', fill: GREY, a: a * t });
  }
  text('RISING TO THE FIFTH OR SIXTH YEAR', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('THEN STEADY — STARCH · SUGAR · ALCOHOL', cw / 2, chh * .25, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE SOIL GROWS RICHER', fs(3), fs(4.5), { size: 3, a });
}
function sTrial(P) {
  const a = win(P, at('trial', 0), at('trial', .25), at('drought', 0), at('drought', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  apparatusPost(cw * .2, chh * .82, fs(11), a, 0); apparatusPost(cw * .38, chh * .82, fs(11), a, 0);
  grainEar(cw * .16, chh * .82, fs(10), a, GREEN); grainEar(cw * .3, chh * .82, fs(11), a, GREEN); grainEar(cw * .44, chh * .82, fs(10), a, GREEN);
  grainEar(cw * .68, chh * .82, fs(6), a, GREY); grainEar(cw * .8, chh * .82, fs(6.5), a, GREY);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .56, chh * .3); ctx.lineTo(cw * .56, chh * .82); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TWO TO SIX APPARATUS', cw * .29, chh * .14, { size: 2.9, align: 'center', fill: GREEN, a });
  text('COMPARE ALONGSIDE', cw * .74, chh * .14, { size: 2.9, align: 'center', fill: GREY, a });
  chip('THE SCEPTIC’S MODEST TRIAL', fs(3), fs(4.5), { size: 3, a });
}
function sDrought(P) {
  const a = win(P, at('drought', 0), at('drought', .25), at('industrial', 0), at('industrial', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .74, a);
  sunDisc(cw * .84, chh * .16, fs(3.6), a, false);
  apparatusPost(cw * .3, chh * .74, fs(11), a, 0);
  grainEar(cw * .52, chh * .74, fs(10), a, GREEN); grainEar(cw * .64, chh * .74, fs(11), a, GREEN);
  const hold = ramp(P, at('drought', .3), at('drought', .8));
  ring(cw * .58, chh * .84, fs(2 + 1.5 * hold), GLOW, 2, a);
  text('CHARGE HELD FIVE DAYS', cw * .58, chh * .94, { size: 2.7, align: 'center', fill: GLOW, a });
  text('ROT GERMS STOPPED · FROST RESISTED', cw / 2, chh * .3, { size: 2.7, align: 'center', fill: PALE, a });
  chip('THE CURRENT SUPPLEMENTS RAIN', fs(3), fs(4.5), { size: 3, a });
}
function sIndustrial(P) {
  const a = win(P, at('industrial', 0), at('industrial', .25), at('factors', 0), at('factors', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  const t = ramp(P, at('industrial', .15), at('industrial', .8));
  growBar(cw * .22, chh * .84, cw * .12, chh * .22, t, GREY, a);
  growBar(cw * .62, chh * .84, cw * .12, chh * .62, t, GREEN, a);
  text('110 V, LIMITED HOURS', cw * .28, chh * .5, { size: 2.7, align: 'center', fill: GREY, a });
  text('+25–30%', cw * .28, chh * .58, { size: 3.2, align: 'center', fill: GREY, a });
  text('CONTINUOUS PROCESS', cw * .68, chh * .2, { size: 2.7, align: 'center', fill: GREEN, a });
  text('+100–200%', cw * .68, chh * .28, { size: 3.4, align: 'center', fill: GREEN, a });
  chip('INDUSTRIAL CURRENTS COMPARED', fs(3), fs(4.5), { size: 3, a });
}
function sFactors(P) {
  const a = win(P, at('factors', 0), at('factors', .25), at('pioneers', 0), at('pioneers', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  apparatusPost(cw * .5, chh * .82, fs(11), a, 0);
  const items = [['1 · FEEBLE INTENSITY', GLOW], ['2 · CONTINUOUS APPLICATION', GREEN], ['3 · MAGNETIC ACTION', AMBER]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('factors', .15 + i * .15), at('factors', .4 + i * .15)); if (t <= 0) continue;
    text(items[i][0], cw * .5, chh * (.24 + i * .12), { size: 3.2, align: 'center', fill: items[i][1], a: a * t });
  }
  text('STEADY LIGHT RAIN, NOT SHORT SHOWERS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THREE ESSENTIAL FACTORS', fs(3), fs(4.5), { size: 3, a });
}
function sPioneers(P) {
  const a = win(P, at('pioneers', 0), at('pioneers', .25), at('compass', 0), at('compass', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const names = [['NOLLET', '1749'], ['BERTHOLON', '1783'], ['SPECHNOFF', '+100%']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('pioneers', .12 + i * .14), at('pioneers', .35 + i * .14)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    figure(x, chh * .62, fs(3), PALE, a * t);
    text(names[i][0], x, chh * .72, { size: 2.8, align: 'center', fill: AMBER, a: a * t });
    text(names[i][1], x, chh * .8, { size: 2.6, align: 'center', fill: GREY, a: a * t });
  }
  text('TOO COMPLICATED · TOO COSTLY · TOO FRAGILE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE PIONEERS', fs(3), fs(4.5), { size: 3, a });
}
function sCompass(P) {
  const a = ramp(P, at('compass', 0), at('compass', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  apparatusPost(cw * .5, chh * .82, fs(12), a, 0);
  treeShape(cw * .18, chh * .82, fs(7), a, false); treeShape(cw * .82, chh * .82, fs(7), a, false);
  compassMark(cw * .5, chh * .34, fs(4), a, 0);
  const t = ramp(P, at('compass', .2), at('compass', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .82); ctx.lineTo(cw * .5, chh * .82 - (chh * .82 - chh * .42) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('DUE NORTH BY THE COMPASS', cw / 2, chh * .12, { size: 3.2, align: 'center', fill: PALE, a });
  text('SOUTHERN TREES SLOW IT — NORTHERN, HARMLESS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE ABSOLUTE CONDITION', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sForces(P); sManure(P); sCapture(P); sCrops(P); sVines(P); sPeartree(P);
  sMagnetic(P); sWeather(P); sYears(P); sTrial(P); sDrought(P);
  sIndustrial(P); sFactors(P); sPioneers(P); sCompass(P);
  paperTop(.6);
});
