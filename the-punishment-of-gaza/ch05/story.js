/* story.js — The Punishment of Gaza, 4. The Wahbas’ Last Meal: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sLunch(P) {
  const a = win(P, at('lunch', 0), at('lunch', .25), at('boom', 0), at('boom', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('lunch', .2), at('lunch', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('KHAN YUNIS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A FAMILY LUNCH', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A FAMILY LUNCH', fs(3), fs(4.5), { size: 3, a });
}
function sBoom(P) {
  const a = win(P, at('boom', 0), at('boom', .25), at('deaths', 0), at('deaths', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('boom', .2), at('boom', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('boom', .2 + i * .1), at('boom', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('A BIG BOOM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A DIRECT HIT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A DIRECT HIT', fs(3), fs(4.5), { size: 3, a });
}
function sDeaths(P) {
  const a = win(P, at('deaths', 0), at('deaths', .25), at('taxi', 0), at('taxi', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('deaths', .2), at('deaths', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('THE LAST MEAL', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('FATMA AND HER BROTHER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('FATMA AND HER BROTHER', fs(3), fs(4.5), { size: 3, a });
}
function sTaxi(P) {
  const a = win(P, at('taxi', 0), at('taxi', .25), at('telaviv', 0), at('telaviv', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('taxi', .2), at('taxi', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('IN NEIGHBORING RAFAH', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('“COME QUICK TO GET ME!”', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('“COME QUICK TO GET ME!”', fs(3), fs(4.5), { size: 3, a });
}
function sTelaviv(P) {
  const a = win(P, at('telaviv', 0), at('telaviv', .25), at('bedside', 0), at('bedside', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('telaviv', .2), at('telaviv', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('NINE YEARS AT THE UNIVERSITY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('EINSTEIN STREET', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('EINSTEIN STREET', fs(3), fs(4.5), { size: 3, a });
}
function sBedside(P) {
  const a = win(P, at('bedside', 0), at('bedside', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('bedside', .2), at('bedside', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('bedside', .2 + i * .1), at('bedside', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('TEN DAYS AT THE BEDSIDE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WHO BEARS RESPONSIBILITY?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHO BEARS RESPONSIBILITY?', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('memories', 0), at('memories', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('return', .2), at('return', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('TO BE BROUGHT BACK', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('LACK OF FUNDS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('LACK OF FUNDS', fs(3), fs(4.5), { size: 3, a });
}
function sMemories(P) {
  const a = win(P, at('memories', 0), at('memories', .25), at('radio', 0), at('radio', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('memories', .2), at('memories', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('THE BEST TIME OF HIS LIFE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A DAY FULL OF MEMORIES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A DAY FULL OF MEMORIES', fs(3), fs(4.5), { size: 3, a });
}
function sRadio(P) {
  const a = win(P, at('radio', 0), at('radio', .25), at('transfer', 0), at('transfer', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('radio', .2), at('radio', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('THE LONGEST DAY OF THE YEAR', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('JUNE 21', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('JUNE 21', fs(3), fs(4.5), { size: 3, a });
}
function sTransfer(P) {
  const a = win(P, at('transfer', 0), at('transfer', .25), at('deviation', 0), at('deviation', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('transfer', .2), at('transfer', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('transfer', .2 + i * .1), at('transfer', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('NOT THE ARMY’S MONEY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A FRIEND’S INTERVENTION', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A FRIEND’S INTERVENTION', fs(3), fs(4.5), { size: 3, a });
}
function sDeviation(P) {
  const a = win(P, at('deviation', 0), at('deviation', .25), at('peoples', 0), at('peoples', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('deviation', .2), at('deviation', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('“ONE MISSILE DEVIATED”', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ACCIDENTS HAPPEN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ACCIDENTS HAPPEN', fs(3), fs(4.5), { size: 3, a });
}
function sPeoples(P) {
  const a = ramp(P, at('peoples', 0), at('peoples', .3)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('peoples', .2), at('peoples', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('ONLY THE TWO PEOPLES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('“HE HAS MOVED A LITTLE”', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('“HE HAS MOVED A LITTLE”', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => {
  sLunch(P); sBoom(P); sDeaths(P); sTaxi(P); sTelaviv(P); sBedside(P); sReturn(P); sMemories(P); sRadio(P); sTransfer(P); sDeviation(P); sPeoples(P);
  paperTop(.6);
});
