/* story.js — Electroculture, unit 1 "The Appeal": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136';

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
function letterSheet(x, y, w, h, a, lines) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i < lines; i++) { const ly = y + h * (.22 + i * .13); ctx.moveTo(x + w * .12, ly); ctx.lineTo(x + w * (.88 - (i % 2) * .18), ly); }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sAppeal(P) {
  const a = win(P, at('appeal', 0), at('appeal', .25), at('growers', 0), at('growers', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  const rise = ramp(P, at('appeal', .15), at('appeal', .7));
  letterSheet(cw * .32, chh * (.52 - .18 * rise), cw * .36, chh * .34, a, 5);
  text('TO THE GROWERS', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('OF THE WORLD', cw / 2, chh * .32, { size: 3.2, align: 'center', fill: GREEN, a });
  chip('THE APPEAL', fs(3), fs(4.5), { size: 3, a });
}
function sGrowers(P) {
  const a = win(P, at('growers', 0), at('growers', .25), at('harvest', 0), at('harvest', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  soilBand(chh * .8, a);
  const cols = [PALE, AMBER, GREEN], labs = ['FARMER', 'VINE-GROWER', 'GARDENER'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('growers', .15 + i * .15), at('growers', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.22 + i * .28);
    figureGrower(x, chh * .82, fs(3), cols[i], a * t);
    text(labs[i], x, chh * .92, { size: 2.5, align: 'center', fill: cols[i], a: a * t });
  }
  text('HIS OWN PEOPLE', cw / 2, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  chip('LABORIOUS PHALANX', fs(3), fs(4.5), { size: 3, a });
}
function sHarvest(P) {
  const a = win(P, at('harvest', 0), at('harvest', .25), at('labour', 0), at('labour', .25)); if (a <= 0) return;
  bgGrad('#1a2c12', DEEP);
  soilBand(chh * .78, a);
  const grow = ramp(P, at('harvest', .15), at('harvest', .85));
  for (let i = 0; i < 9; i++) cropRow(cw * (.08 + i * .105), chh * .8, fs(4.2), a, .4 + 1.5 * grow);
  sunDiscE(cw * .84, chh * .2, fs(3.4), a, false);
  text('MORE FROM THE SAME GROUND', cw / 2, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  chip('INTENSIFY PRODUCTION', fs(3), fs(4.5), { size: 3, a });
}
function sLabour(P) {
  const a = win(P, at('labour', 0), at('labour', .25), at('fertilizer', 0), at('fertilizer', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const rest = ramp(P, at('labour', .2), at('labour', .8));
  figureGrower(cw * .34, chh * .84, fs(3.4), PALE, a);
  // hoe lowered to rest
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 3; ctx.beginPath();
  const hx = cw * .42, hy = chh * (.52 + .26 * rest);
  ctx.moveTo(hx, hy); ctx.lineTo(hx + fs(4), hy + fs(6)); ctx.stroke();
  ctx.fillStyle = '#9aa5ad'; ctx.fillRect(hx + fs(3.4), hy + fs(5.6), fs(2.2), fs(.8)); ctx.globalAlpha = 1;
  text('LESS MANUAL LABOUR', cw / 2, chh * .26, { size: 3, align: 'center', fill: PALE, a });
  text('THE CURRENT WORKS QUIETLY', cw / 2, chh * .34, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('WORK, MINIMISED', fs(3), fs(4.5), { size: 3, a });
}
function sFertilizer(P) {
  const a = win(P, at('fertilizer', 0), at('fertilizer', .25), at('forces', 0), at('forces', .25)); if (a <= 0) return;
  bgGrad('#1c2410', DEEP);
  soilBand(chh * .8, a);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.2 + i * .24);
    ctx.globalAlpha = a; ctx.fillStyle = '#7a6a4a'; ctx.fillRect(x, chh * .52, cw * .16, chh * .26); ctx.globalAlpha = 1;
    text('FERTILIZER', x + cw * .08, chh * .68, { size: 2.2, align: 'center', fill: PALE, a });
  }
  const cross = ramp(P, at('fertilizer', .3), at('fertilizer', .75));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .16, chh * .48); ctx.lineTo(cw * .16 + cw * .68 * cross, chh * .82); ctx.stroke(); ctx.globalAlpha = 1;
  text('IMMENSE SUMS, SAVED', cw / 2, chh * .3, { size: 3, align: 'center', fill: AMBER, a });
  chip('REPLACED BY ONE APPARATUS', fs(3), fs(4.5), { size: 3, a });
}
function sForces(P) {
  const a = win(P, at('forces', 0), at('forces', .25), at('apparatus', 0), at('apparatus', .25)); if (a <= 0) return;
  bgGrad('#12202a', DEEP);
  soilBand(chh * .82, a);
  sunDiscE(cw * .16, chh * .2, fs(3.2), a, false);
  cloudShape(cw * .55, chh * .2, fs(2.6), a);
  rainStreaks(cw * .44, chh * .3, cw * .22, 6, a, ramp(P, at('forces', .2), at('forces', .9)));
  // wind arcs
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { ctx.moveTo(cw * .72, chh * (.16 + i * .07)); ctx.quadraticCurveTo(cw * .84, chh * (.12 + i * .07), cw * .92, chh * (.18 + i * .07)); }
  ctx.stroke(); ctx.globalAlpha = 1;
  // frost star + earth current
  text('✻', cw * .86, chh * .44, { size: 4, align: 'center', fill: '#cfe8f2', a });
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .9); ctx.lineTo(cw * .94, chh * .9); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('SUN · WIND · RAIN · FROST · EARTH', cw / 2, chh * .62, { size: 2.8, align: 'center', fill: PALE, a });
  chip('ALL THE FORCES OF NATURE', fs(3), fs(4.5), { size: 3, a });
}
function sApparatus(P) {
  const a = win(P, at('apparatus', 0), at('apparatus', .25), at('feeble', 0), at('feeble', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .76, a);
  sunDiscE(cw * .82, chh * .18, fs(3), a, false);
  cloudShape(cw * .2, chh * .18, fs(2.4), a);
  postApparatus(cw * .3, chh * .78, chh * .34, a, ramp(P, at('apparatus', .3), at('apparatus', .8)));
  const run = ramp(P, at('apparatus', .35), at('apparatus', .85));
  wireLine(cw * .3, chh * .44, cw * .3, chh * .76, a);
  wireLine(cw * .3, chh * .84, cw * (.3 + .6 * run), chh * .84, a, GLOW);
  for (let i = 0; i < 5; i++) cropRow(cw * (.48 + i * .11), chh * .78, fs(3.4), a, .8);
  text('CAPTURED · TRANSFORMED · CARRIED DOWN', cw / 2, chh * .64, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('ONE POST, ONE WIRE', fs(3), fs(4.5), { size: 3, a });
}
function sFeeble(P) {
  const a = ramp(P, at('feeble', 0), at('feeble', .3)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .7, a);
  postApparatus(cw * .18, chh * .72, chh * .3, a, .8);
  wireLine(cw * .18, chh * .8, cw * .9, chh * .8, a, GLOW);
  const pulse = ramp(P, at('feeble', .2), at('feeble', .9));
  for (let i = 0; i < 4; i++) dot(cw * (.28 + i * .17), chh * .8, fs(.8), GLOW, a * (.35 + .65 * pulse));
  for (let i = 0; i < 6; i++) cropRow(cw * (.34 + i * .1), chh * .72, fs(3.6), a, 1.1);
  text('FEEBLE AND CONTINUOUS', cw / 2, chh * .22, { size: 3.3, align: 'center', fill: PALE, a });
  text('SOIL FREE OF MICROBES', cw / 2, chh * .31, { size: 2.8, align: 'center', fill: GREEN, a });
  text('— J. CHRISTOFLEAU', cw * .72, chh * .94, { size: 2.6, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sAppeal(P); sGrowers(P); sHarvest(P); sLabour(P);
  sFertilizer(P); sForces(P); sApparatus(P); sFeeble(P);
  paperTop(.6);
});
