/* story.js — The Punishment of Gaza, 1. A Just Boycott: one scene per step, drawn from P alone. */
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

function sDouble(P) {
  const a = win(P, at('double', 0), at('double', .25), at('salaries', 0), at('salaries', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('double', .2), at('double', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('JUNE 4, 2006', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A MORAL DOUBLE STANDARD', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A MORAL DOUBLE STANDARD', fs(3), fs(4.5), { size: 3, a });
}
function sSalaries(P) {
  const a = win(P, at('salaries', 0), at('salaries', .25), at('unions', 0), at('unions', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('salaries', .2), at('salaries', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('salaries', .2 + i * .1), at('salaries', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('FOUR MONTHS UNPAID', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE WEAPON IS WIELDED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WEAPON IS WIELDED', fs(3), fs(4.5), { size: 3, a });
}
function sUnions(P) {
  const a = win(P, at('unions', 0), at('unions', .25), at('foreigners', 0), at('foreigners', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('unions', .2), at('unions', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('THEIR DOUBLE STANDARD', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IRAQ · AFGHANISTAN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('IRAQ · AFGHANISTAN', fs(3), fs(4.5), { size: 3, a });
}
function sForeigners(P) {
  const a = win(P, at('foreigners', 0), at('foreigners', .25), at('activists', 0), at('activists', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('foreigners', .2), at('foreigners', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('PAID WITH THEIR LIVES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE WORK ISRAELIS SHOULD DO', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WORK ISRAELIS SHOULD DO', fs(3), fs(4.5), { size: 3, a });
}
function sActivists(P) {
  const a = win(P, at('activists', 0), at('activists', .25), at('caterpillar', 0), at('caterpillar', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('activists', .2), at('activists', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('NO PROTEST AT HOME', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('HOPE FOR THE WORLD’S HELP', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('HOPE FOR THE WORLD’S HELP', fs(3), fs(4.5), { size: 3, a });
}
function sCaterpillar(P) {
  const a = win(P, at('caterpillar', 0), at('caterpillar', .25), at('tainted', 0), at('tainted', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('caterpillar', .2), at('caterpillar', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('caterpillar', .2 + i * .1), at('caterpillar', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('BOYCOTT THE BULLDOZERS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A PRICE TO PAY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A PRICE TO PAY', fs(3), fs(4.5), { size: 3, a });
}
function sTainted(P) {
  const a = win(P, at('tainted', 0), at('tainted', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('tainted', .2), at('tainted', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('EVERYTHING IS TAINTED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT ONLY THE ARMY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NOT ONLY THE ARMY', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('antisemitism', 0), at('antisemitism', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('silence', .2), at('silence', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('SHOULD THE WORLD BE SILENT?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A GREAT INJUSTICE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A GREAT INJUSTICE', fs(3), fs(4.5), { size: 3, a });
}
function sAntisemitism(P) {
  const a = win(P, at('antisemitism', 0), at('antisemitism', .25), at('thanks', 0), at('thanks', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('antisemitism', .2), at('antisemitism', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('THE EASY EXCUSE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT EVERY CRITIC', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NOT EVERY CRITIC', fs(3), fs(4.5), { size: 3, a });
}
function sThanks(P) {
  const a = ramp(P, at('thanks', 0), at('thanks', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('thanks', .2), at('thanks', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('thanks', .2 + i * .1), at('thanks', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('THANK THEM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('FROM THE BOTTOM OF OUR HEARTS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('FROM THE BOTTOM OF OUR HEARTS', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => {
  sDouble(P); sSalaries(P); sUnions(P); sForeigners(P); sActivists(P); sCaterpillar(P); sTainted(P); sSilence(P); sAntisemitism(P); sThanks(P);
  paperTop(.6);
});
