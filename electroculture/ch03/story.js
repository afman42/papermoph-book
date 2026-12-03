/* story.js — Electroculture, unit 3 "Notes by M. Justin Christofleau": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136', GRAPE = '#8a6fc9';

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
function seedSprout(x, y, s, a, grow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#c9b48a'; ctx.beginPath(); ctx.ellipse(x, y, s * .5, s * .35, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y - s * .2); ctx.lineTo(x, y - s * (.3 + 1.1 * grow)); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .4, y - s * (.5 + 1.1 * grow), s * .42, s * .18, -.5, 0, 7);
  ctx.ellipse(x + s * .4, y - s * (.7 + 1.1 * grow), s * .42, s * .18, .5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function growBar(x, y, w, h, frac, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, y, w * clamp(frac), h); ctx.globalAlpha = 1;
}
function grapeBunch(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * 1.6); ctx.lineTo(x, y - s * .6); ctx.stroke(); ctx.globalAlpha = 1;
  const pts = [[0, -.3], [-.5, .1], [.5, .1], [0, .35], [-.3, .7], [.3, .7], [0, 1]];
  for (const p of pts) dot(x + p[0] * s, y + p[1] * s, s * .42, GRAPE, a);
}
function letterSheet(x, y, w, h, a, lines) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i < lines; i++) { const ly = y + h * (.22 + i * .13); ctx.moveTo(x + w * .12, ly); ctx.lineTo(x + w * (.88 - (i % 2) * .18), ly); }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sCurrent(P) {
  const a = win(P, at('current', 0), at('current', .25), at('nitrogen', 0), at('nitrogen', .25)); if (a <= 0) return;
  bgGrad('#12202a', DEEP);
  soilBand(chh * .7, a);
  postApparatus(cw * .16, chh * .72, chh * .28, a, .7);
  wireLine(cw * .16, chh * .8, cw * .92, chh * .8, a, GLOW);
  const wave = ramp(P, at('current', .2), at('current', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .88);
  for (let i = 1; i <= 12; i++) ctx.lineTo(cw * (.2 + i * .06), chh * .88 + Math.sin(i * 1.4 + wave * 6) * fs(.8));
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) cropRow(cw * (.36 + i * .12), chh * .72, fs(3.4), a, .9);
  text('FLUX AND REFLUX', cw / 2, chh * .22, { size: 3.1, align: 'center', fill: GLOW, a });
  text('INSECTS DESTROYED', cw / 2, chh * .31, { size: 2.8, align: 'center', fill: RED, a });
  chip('IN THE SOIL', fs(3), fs(4.5), { size: 3, a });
}
function sNitrogen(P) {
  const a = win(P, at('nitrogen', 0), at('nitrogen', .25), at('nollett', 0), at('nollett', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .68, a);
  wireLine(cw * .08, chh * .8, cw * .92, chh * .8, a, GLOW);
  const rise = ramp(P, at('nitrogen', .2), at('nitrogen', .85));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.14 + i * .14);
    dot(x, chh * (.78 - .18 * rise), fs(.7), AMBER, a);
    cropRow(x, chh * .7, fs(3.6), a, .7 + .7 * rise);
  }
  text('CHEMICAL TRANSFORMATION', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('NITROGENOUS NOURISHMENT', cw / 2, chh * .31, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('FEEDING THE PLANTS', fs(3), fs(4.5), { size: 3, a });
}
function sNollett(P) {
  const a = win(P, at('nollett', 0), at('nollett', .25), at('bertholon', 0), at('bertholon', .25)); if (a <= 0) return;
  bgGrad('#1c1a12', DEEP);
  soilBand(chh * .78, a);
  figureGrower(cw * .26, chh * .84, fs(3.6), PALE, a);
  const grow = ramp(P, at('nollett', .2), at('nollett', .85));
  for (let i = 0; i < 4; i++) seedSprout(cw * (.5 + i * .12), chh * .8, fs(2.6), a, grow);
  // rising sap arrows
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { const x = cw * (.56 + i * .12); ctx.moveTo(x, chh * .72); ctx.lineTo(x, chh * (.72 - .22 * grow)); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('1749', cw * .26, chh * .26, { size: 4.2, align: 'center', fill: AMBER, a });
  text('ABBÉ NOLLETT', cw * .26, chh * .35, { size: 2.8, align: 'center', fill: PALE, a });
  text('GERMINATION · FASTER SAP', cw * .68, chh * .3, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('THE FIRST OBSERVER', fs(3), fs(4.5), { size: 3, a });
}
function sBertholon(P) {
  const a = win(P, at('bertholon', 0), at('bertholon', .25), at('spechnoff', 0), at('spechnoff', .25)); if (a <= 0) return;
  bgGrad('#14202a', DEEP);
  soilBand(chh * .8, a);
  figureGrower(cw * .24, chh * .86, fs(3.4), PALE, a);
  // electro-vegetometre: post with pointer and dial
  postApparatus(cw * .56, chh * .82, chh * .3, a, .9);
  ring(cw * .56, chh * .42, fs(2.6), AMBER, 2.5, a);
  const needle = ramp(P, at('bertholon', .25), at('bertholon', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .56, chh * .42); ctx.lineTo(cw * .56 + Math.cos(-2 + needle * 2.4) * fs(2), chh * .42 + Math.sin(-2 + needle * 2.4) * fs(2)); ctx.stroke(); ctx.globalAlpha = 1;
  text('1783', cw * .24, chh * .26, { size: 4.2, align: 'center', fill: AMBER, a });
  text('ABBÉ BERTHOLON', cw * .24, chh * .35, { size: 2.8, align: 'center', fill: PALE, a });
  text('ELECTRO-VEGETOMETRE', cw * .68, chh * .3, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('PUT INTO PRACTICE', fs(3), fs(4.5), { size: 3, a });
}
function sSpechnoff(P) {
  const a = win(P, at('spechnoff', 0), at('spechnoff', .25), at('paulin', 0), at('paulin', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  const rows = [['OATS', .62, GREEN], ['WHEAT', .56, AMBER], ['LINSEED', .34, GLOW]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('spechnoff', .15 + i * .15), at('spechnoff', .4 + i * .15)); if (t <= 0) continue;
    const y = chh * (.38 + i * .15);
    text(rows[i][0], cw * .16, y + fs(1.2), { size: 2.7, align: 'left', fill: PALE, a: a * t });
    growBar(cw * .36, y, cw * .4, fs(2), rows[i][1] * t, rows[i][2], a * t);
    text('+' + Math.round(rows[i][1] * 100) + '%', cw * .84, y + fs(1.2), { size: 2.9, align: 'center', fill: rows[i][2], a: a * t });
  }
  text('SPECHNOFF, MEASURED', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('SOIL COMPOSITION CHANGED', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREY, a });
  chip('OVER-PRODUCTION', fs(3), fs(4.5), { size: 3, a });
}
function sPaulin(P) {
  const a = win(P, at('paulin', 0), at('paulin', .25), at('yields', 0), at('yields', .25)); if (a <= 0) return;
  bgGrad('#1a1420', DEEP);
  soilBand(chh * .84, a);
  // vine trellis
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .84); ctx.lineTo(cw * .12, chh * .34); ctx.moveTo(cw * .88, chh * .84); ctx.lineTo(cw * .88, chh * .34);
  ctx.moveTo(cw * .12, chh * .36); ctx.lineTo(cw * .88, chh * .36); ctx.stroke(); ctx.globalAlpha = 1;
  const ripe = ramp(P, at('paulin', .2), at('paulin', .85));
  for (let i = 0; i < 4; i++) grapeBunch(cw * (.24 + i * .18), chh * (.44 + .04 * ripe), fs(2.2), a);
  text('BROTHER PAULIN · BEAUVAIS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('GEOMAGNETIFERE', cw / 2, chh * .28, { size: 3, align: 'center', fill: GRAPE, a });
  text('SUGAR · ALCOHOL · EARLIER RIPENING', cw / 2, chh * .74, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE VINEYARD APPARATUS', fs(3), fs(4.5), { size: 3, a });
}
function sYields(P) {
  const a = win(P, at('yields', 0), at('yields', .25), at('disease', 0), at('disease', .25)); if (a <= 0) return;
  bgGrad('#1a2c12', DEEP);
  soilBand(chh * .8, a);
  const mult = ramp(P, at('yields', .15), at('yields', .85));
  const heights = [.5, .75, 1.1, 1.5];
  const labs = ['+⅓', '×2', '×3', '×3'];
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .22);
    cropRow(x, chh * .82, fs(4.6), a, heights[i] * (.4 + .6 * mult));
    text(labs[i], x, chh * .92, { size: 2.8, align: 'center', fill: GREEN, a });
  }
  text('A THIRD MORE · DOUBLE · TREBLE', cw / 2, chh * .26, { size: 3, align: 'center', fill: PALE, a });
  chip('ELECTRIFIED LAND', fs(3), fs(4.5), { size: 3, a });
}
function sDisease(P) {
  const a = win(P, at('disease', 0), at('disease', .25), at('living', 0), at('living', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .78, a);
  for (let i = 0; i < 6; i++) cropRow(cw * (.14 + i * .14), chh * .8, fs(3.8), a, 1.1);
  const fade = 1 - ramp(P, at('disease', .25), at('disease', .85));
  const r = rng(11);
  for (let i = 0; i < 8; i++) dot(cw * (.12 + r() * .76), chh * (.4 + r() * .3), fs(.7), RED, a * fade);
  // shield ring over field
  ctx.globalAlpha = a * (.4 + .6 * (1 - fade)); ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .55, cw * .42, chh * .3, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  text('PRESERVED FROM DISEASE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('MICROBES DESTROYED BY ELECTRICITY', cw / 2, chh * .28, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('CROPS PROTECTED', fs(3), fs(4.5), { size: 3, a });
}
function sLiving(P) {
  const a = win(P, at('living', 0), at('living', .25), at('certified', 0), at('certified', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('living', .15 + i * .13), at('living', .35 + i * .13)); if (t <= 0) continue;
    figureGrower(cw * (.18 + i * .21), chh * .86, fs(3.2), [PALE, AMBER, GREEN, GLOW][i], a * t);
  }
  text('NOT LONG-DEAD SCIENTISTS', cw / 2, chh * .26, { size: 2.9, align: 'center', fill: GREY, a });
  text('LIVING WITNESSES', cw / 2, chh * .35, { size: 3.2, align: 'center', fill: PALE, a });
  text('WHO CAN BE QUESTIONED', cw / 2, chh * .43, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('TESTIMONY', fs(3), fs(4.5), { size: 3, a });
}
function sCertified(P) {
  const a = ramp(P, at('certified', 0), at('certified', .3)); if (a <= 0) return;
  bgGrad('#1c2410', DEEP);
  letterSheet(cw * .3, chh * .3, cw * .4, chh * .4, a, 5);
  const stamp = ramp(P, at('certified', .3), at('certified', .7));
  ring(cw * .62, chh * .62, fs(3.2), RED, 3, a * stamp);
  text('CERTIFIED', cw * .62, chh * .63, { size: 2.2, align: 'center', fill: RED, a: a * stamp });
  text('BY A MUNICIPAL OFFICER', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('— J.C.', cw * .6, chh * .84, { size: 3, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sCurrent(P); sNitrogen(P); sNollett(P); sBertholon(P); sSpechnoff(P);
  sPaulin(P); sYields(P); sDisease(P); sLiving(P); sCertified(P);
  paperTop(.6);
});
