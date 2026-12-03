/* story.js — Electroculture, unit 10 "Opinion of the Press": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136';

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
function paperSheet(x, y, w, h, a, lines, head) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#2b2520'; ctx.fillRect(x + w * .1, y + h * .08, w * .8, h * .1);
  ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1.3; ctx.beginPath();
  for (let i = 0; i < lines; i++) { const ly = y + h * (.3 + i * .1); ctx.moveTo(x + w * .1, ly); ctx.lineTo(x + w * (.9 - (i % 2) * .15), ly); }
  ctx.stroke(); ctx.globalAlpha = 1;
  if (head) text(head, x + w / 2, y + h * .15, { size: 2.4, align: 'center', fill: PALE, a });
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
function vinePlant(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.4); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x - s * .7, y - s * 1.5); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x + s * .7, y - s * 1.5); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .6, y - s * 1.6, s * .4, s * .2, -.5, 0, 7); ctx.ellipse(x + s * .6, y - s * 1.6, s * .4, s * .2, .5, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a5aa0'; ctx.beginPath(); ctx.arc(x, y - s * 1.2, s * .22, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function sackPile(x, y, s, a, n) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a7a5a';
  for (let i = 0; i < n; i++) { const sx = x + (i % 3) * s * 1.1, sy = y - Math.floor(i / 3) * s * .8; ctx.beginPath(); ctx.ellipse(sx, sy, s * .55, s * .42, 0, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}

function sTouraine(P) {
  const a = win(P, at('touraine', 0), at('touraine', .25), at('cost', 0), at('cost', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  paperSheet(cw * .28, chh * .28, cw * .44, chh * .44, a, 6, 'TOURAINE');
  text('26 MAY 1921', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  chip('AN IMMENSE PROGRESS', fs(3), fs(4.5), { size: 3, a });
}
function sCost(P) {
  const a = win(P, at('cost', 0), at('cost', .25), at('solution', 0), at('solution', .25)); if (a <= 0) return;
  bgGrad('#241a10', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(cw * .2, chh * .68, cw * .6, fs(1)); ctx.fillRect(cw * .26, chh * .7, fs(1), chh * .18); ctx.fillRect(cw * .72, chh * .7, fs(1), chh * .18); ctx.globalAlpha = 1;
  const press = ramp(P, at('cost', .25), at('cost', .8));
  text('HIGH COST OF LIVING', cw / 2, chh * (.3 + .12 * press), { size: 3.4, align: 'center', fill: RED, a });
  figureGrower(cw * .5, chh * .88, fs(2.6), PALE, a);
  dot(cw * .42, chh * .62, fs(.8), AMBER, a); dot(cw * .58, chh * .62, fs(.8), AMBER, a * .6);
  chip('THE POST-WAR CALAMITY', fs(3), fs(4.5), { size: 3, a });
}
function sSolution(P) {
  const a = win(P, at('solution', 0), at('solution', .25), at('history', 0), at('history', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const grow = ramp(P, at('solution', .2), at('solution', .85));
  for (let i = 0; i < 6; i++) cropRow(cw * (.14 + i * .14), chh * .8, fs(3), a, .5 + 1.2 * grow);
  text('INTENSIFY PRODUCTION', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: GREEN, a });
  text('MORE FROM THE SAME SOIL', cw / 2, chh * .32, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE SOLUTION: ELECTROCULTURE', fs(3), fs(4.5), { size: 3, a });
}
function sHistory(P) {
  const a = win(P, at('history', 0), at('history', .25), at('inventor', 0), at('inventor', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  const cols = [GREY, AMBER, GLOW, GREEN];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('history', .15 + i * .15), at('history', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22);
    figureGrower(x, chh * .7, fs(2.4), cols[i], a * t);
    dot(x, chh * .38, fs(.6), GLOW, a * t);
  }
  wireLine(cw * .12, chh * .8, cw * .88, chh * .8, a, GREY);
  text('CENTURIES OF SCIENTISTS', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('NO PRACTICAL MEANS — YET', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('AN OLD SCIENCE', fs(3), fs(4.5), { size: 3, a });
}
function sInventor(P) {
  const a = win(P, at('inventor', 0), at('inventor', .25), at('wireless', 0), at('wireless', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  figureGrower(cw * .36, chh * .82, fs(3.2), PALE, a);
  postApparatus(cw * .62, chh * .8, fs(8), a, ramp(P, at('inventor', .3), at('inventor', .7)));
  wireLine(cw * .62, chh * .8 - fs(9.4), cw * .85, chh * .8, a, GLOW);
  text('JUSTIN CHRISTOFLEAU', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('A PATENTED SYSTEM', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('THE INDEFATIGABLE SEARCHER', fs(3), fs(4.5), { size: 3, a });
}
function sWireless(P) {
  const a = win(P, at('wireless', 0), at('wireless', .25), at('manure', 0), at('manure', .25)); if (a <= 0) return;
  bgGrad('#16202a', DEEP);
  // Chappe semaphore tower
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(cw * .2 - fs(.6), chh * .4, fs(1.2), chh * .42);
  ctx.strokeStyle = WOOD; ctx.lineWidth = fs(.7); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .42); ctx.lineTo(cw * .2 - fs(3), chh * .36); ctx.moveTo(cw * .2, chh * .42); ctx.lineTo(cw * .2 + fs(3), chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  // wireless arcs
  const wave = ramp(P, at('wireless', .25), at('wireless', .85));
  for (let i = 0; i < 3; i++) ring(cw * .72, chh * .42, fs(2 + i * 2.2) * (.5 + .5 * wave), GLOW, 2, a * (1 - i * .25));
  dot(cw * .72, chh * .42, fs(.8), GLOW, a);
  text('CHAPPE', cw * .2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  text('WIRELESS', cw * .72, chh * .9, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('THE GREAT COMPARISON', fs(3), fs(4.5), { size: 3, a });
}
function sManure(P) {
  const a = win(P, at('manure', 0), at('manure', .25), at('famine', 0), at('famine', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const shrink = ramp(P, at('manure', .3), at('manure', .85));
  sackPile(cw * .16, chh * .76, fs(2.2) * (1 - .5 * shrink), a, 6);
  postApparatus(cw * .72, chh * .8, fs(8), a, 1);
  wireLine(cw * .72, chh * .8 - fs(9.4), cw * .9, chh * .8, a, GLOW);
  for (let i = 0; i < 3; i++) cropRow(cw * (.6 + i * .12), chh * .8, fs(2.6), a, 1.3);
  text('CHEMICAL MANURES', cw * .26, chh * .3, { size: 2.8, align: 'center', fill: GREY, a });
  text('GREATLY MINIMISED', cw * .26, chh * .38, { size: 2.8, align: 'center', fill: GREEN, a: a * shrink });
  chip('WIRE INTO THE SOIL', fs(3), fs(4.5), { size: 3, a });
}
function sFamine(P) {
  const a = win(P, at('famine', 0), at('famine', .25), at('yvelines', 0), at('yvelines', .25)); if (a <= 0) return;
  bgGrad('#241a10', DEEP);
  soilBand(chh * .78, a);
  const shrink = ramp(P, at('famine', .25), at('famine', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#8a7a3a'; ctx.fillRect(cw * .1, chh * .62, cw * (.55 - .25 * shrink), chh * .16); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) figureGrower(cw * (.68 + (i % 3) * .09), chh * (.82 + Math.floor(i / 3) * .08), fs(1.8), PALE, a);
  text('WORLD FAMINE?', cw / 2, chh * .24, { size: 3.4, align: 'center', fill: RED, a });
  text('+5,000,000 A YEAR · 12,000,000 ACRES', cw / 2, chh * .33, { size: 2.5, align: 'center', fill: AMBER, a });
  text('SIR DANIEL HALL · BRISBANE, 1926', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: GREY, a });
  chip('INTENSIFY EXISTING LAND', fs(3), fs(4.5), { size: 3, a });
}
function sYvelines(P) {
  const a = win(P, at('yvelines', 0), at('yvelines', .25), at('nitrogen', 0), at('nitrogen', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  // forest edge
  for (let i = 0; i < 4; i++) { const x = cw * (.08 + i * .1); ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.beginPath(); ctx.moveTo(x, chh * .8); ctx.lineTo(x + fs(1.6), chh * .42); ctx.lineTo(x + fs(3.2), chh * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
  figureGrower(cw * .62, chh * .82, fs(3), PALE, a);
  postApparatus(cw * .8, chh * .8, fs(7), a, 1);
  text('LA QUEUE-LES-YVELINES', cw * .62, chh * .24, { size: 2.8, align: 'center', fill: PALE, a });
  text('NEAR RAMBOUILLET FOREST', cw * .62, chh * .32, { size: 2.4, align: 'center', fill: GREY, a });
  chip('HOMME LIBRE, 1921', fs(3), fs(4.5), { size: 3, a });
}
function sNitrogen(P) {
  const a = win(P, at('nitrogen', 0), at('nitrogen', .25), at('vines', 0), at('vines', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .66, a);
  postApparatus(cw * .18, chh * .66, fs(8), a, 1);
  const flow = ramp(P, at('nitrogen', .2), at('nitrogen', .85));
  wireLine(cw * .18, chh * .66 - fs(9.4), cw * .18 + cw * .62 * flow, chh * .78, a, GLOW);
  for (let i = 0; i < 5; i++) { const t = ramp(P, at('nitrogen', .3 + i * .1), at('nitrogen', .5 + i * .1)); dot(cw * (.35 + i * .11), chh * .8, fs(.9), AMBER, a * t); }
  for (let i = 0; i < 4; i++) cropRow(cw * (.4 + i * .13), chh * .66, fs(2.6), a, 1.2);
  text('NITROGENOUS PRODUCTS', cw * .58, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  text('EXTRAORDINARY VIGOUR', cw * .58, chh * .32, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('ELECTRICITY INTO THE SOIL', fs(3), fs(4.5), { size: 3, a });
}
function sVines(P) {
  const a = win(P, at('vines', 0), at('vines', .25), at('moreux', 0), at('moreux', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const net = ramp(P, at('vines', .2), at('vines', .8));
  for (let i = 0; i < 4; i++) vinePlant(cw * (.18 + i * .2), chh * .8, fs(3), a);
  ctx.globalAlpha = a * net * .5; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i < 5; i++) { ctx.moveTo(cw * (.08 + i * .2), chh * .3); ctx.lineTo(cw * (.18 + i * .2), chh * .78); }
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) dot(cw * (.3 + i * .18), chh * .72, fs(.6), RED, a * (1 - net));
  text('PHYLLOXERA · MILDEW', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: RED, a: a * (1 - net * .5) });
  text('IMMUNE, IT IS CLAIMED', cw / 2, chh * .28, { size: 2.8, align: 'center', fill: GREEN, a: a * net });
  chip('A MAGNETIC NETWORK', fs(3), fs(4.5), { size: 3, a });
}
function sMoreux(P) {
  const a = win(P, at('moreux', 0), at('moreux', .25), at('direction', 0), at('direction', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  const names = ['NOLLET', 'BERTHOLON 1783', 'PAULIN 1900', 'GRANDEAU'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('moreux', .15 + i * .16), at('moreux', .35 + i * .16)); if (t <= 0) continue;
    const x = cw * (.14 + i * .24);
    figureGrower(x, chh * .68, fs(2.2), [GREY, AMBER, GLOW, GREEN][i], a * t);
    text(names[i], x, chh * .82, { size: 2.2, align: 'center', fill: PALE, a: a * t });
  }
  wireLine(cw * .08, chh * .48, cw * .92, chh * .48, a, GLOW);
  text('ABBÉ MOREUX TRACES THE LINE', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  chip('LA REVUE DU CIEL', fs(3), fs(4.5), { size: 3, a });
}
function sDirection(P) {
  const a = win(P, at('direction', 0), at('direction', .25), at('newspapers', 0), at('newspapers', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .72, a);
  postApparatus(cw * .3, chh * .72, fs(8), a, 1);
  const run = ramp(P, at('direction', .25), at('direction', .85));
  wireLine(cw * .3, chh * .72 - fs(9.4), cw * .3 + cw * .5 * run, chh * .82, a, GLOW);
  text('S', cw * .16, chh * .5, { size: 4, align: 'center', fill: AMBER, a });
  text('N', cw * .86, chh * .5, { size: 4, align: 'center', fill: GLOW, a });
  text('POINTER SOUTH · WIRE NORTH', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('POSTS 10 FT APART', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SOUTH–NORTH, ALWAYS', fs(3), fs(4.5), { size: 3, a });
}
function sNewspapers(P) {
  const a = ramp(P, at('newspapers', 0), at('newspapers', .3)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  const heads = ['LA NATURE', 'LE PETIT PARISIEN', 'BERLIN TAGEBLATT', 'WEST AUSTRALIAN', 'OTAGO DAILY TIMES'];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('newspapers', .1 + i * .13), at('newspapers', .3 + i * .13)); if (t <= 0) continue;
    paperSheet(cw * (.08 + i * .18), chh * (.34 + (i % 2) * .14), cw * .15, chh * .26, a * t, 4, null);
    text(heads[i], cw * (.155 + i * .18), chh * (.68 + (i % 2) * .14), { size: 2, align: 'center', fill: PALE, a: a * t });
  }
  text('1921 — 1927', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('FAVOURABLY COMMENTED', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTouraine(P); sCost(P); sSolution(P); sHistory(P); sInventor(P); sWireless(P);
  sManure(P); sFamine(P); sYvelines(P); sNitrogen(P); sVines(P); sMoreux(P);
  sDirection(P); sNewspapers(P);
  paperTop(.6);
});
