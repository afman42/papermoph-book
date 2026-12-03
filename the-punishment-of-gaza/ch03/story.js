/* story.js — The Punishment of Gaza, 2. Collateral Damage: one scene per step, drawn from P alone. */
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

function sFamily(P) {
  const a = win(P, at('family', 0), at('family', .25), at('spin', 0), at('spin', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('family', .2), at('family', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('THE AMAN FAMILY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('EIGHT PEOPLE, ONE CAR', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('EIGHT PEOPLE, ONE CAR', fs(3), fs(4.5), { size: 3, a });
}
function sSpin(P) {
  const a = win(P, at('spin', 0), at('spin', .25), at('blast', 0), at('blast', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('spin', .2), at('spin', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('spin', .2 + i * .1), at('spin', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('A MAIDEN SPIN', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ELEVEN DAYS AGO', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ELEVEN DAYS AGO', fs(3), fs(4.5), { size: 3, a });
}
function sBlast(P) {
  const a = win(P, at('blast', 0), at('blast', .25), at('losses', 0), at('losses', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('blast', .2), at('blast', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('A MASSIVE BLAST', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE VAN IN FLAMES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE VAN IN FLAMES', fs(3), fs(4.5), { size: 3, a });
}
function sLosses(P) {
  const a = win(P, at('losses', 0), at('losses', .25), at('mariya', 0), at('mariya', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('losses', .2), at('losses', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('THE DEAD', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THREE NAMES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THREE NAMES', fs(3), fs(4.5), { size: 3, a });
}
function sMariya(P) {
  const a = win(P, at('mariya', 0), at('mariya', .25), at('uncle', 0), at('uncle', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('mariya', .2), at('mariya', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('MARIYA, THREE AND A HALF', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT ALLOWED TO BE WITH HER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NOT ALLOWED TO BE WITH HER', fs(3), fs(4.5), { size: 3, a });
}
function sUncle(P) {
  const a = win(P, at('uncle', 0), at('uncle', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('uncle', .2), at('uncle', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('uncle', .2 + i * .1), at('uncle', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('NAHED, THIRTY-THREE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('COMPLETELY PARALYZED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('COMPLETELY PARALYZED', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = win(P, at('check', 0), at('check', .25), at('wait', 0), at('wait', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('check', .2), at('check', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('“WE STILL HAVE TO CHECK”', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE NEXT DAY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE NEXT DAY', fs(3), fs(4.5), { size: 3, a });
}
function sWait(P) {
  const a = ramp(P, at('wait', 0), at('wait', .3)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('wait', .2), at('wait', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('COLLATERAL DAMAGE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WRITTEN ONE NAME AT A TIME', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WRITTEN ONE NAME AT A TIME', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => {
  sFamily(P); sSpin(P); sBlast(P); sLosses(P); sMariya(P); sUncle(P); sCheck(P); sWait(P);
  paperTop(.6);
});
