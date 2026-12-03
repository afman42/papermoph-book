/* story.js — The Punishment of Gaza, 3. “Quiet: We’re Shooting”: one scene per step, drawn from P alone. */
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

function sBlackflag(P) {
  const a = win(P, at('blackflag', 0), at('blackflag', .25), at('illegitimate', 0), at('illegitimate', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('blackflag', .2), at('blackflag', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('JULY 2, 2006', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A BLACK FLAG', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A BLACK FLAG', fs(3), fs(4.5), { size: 3, a });
}
function sIllegitimate(P) {
  const a = win(P, at('illegitimate', 0), at('illegitimate', .25), at('terror', 0), at('terror', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('illegitimate', .2), at('illegitimate', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('illegitimate', .2 + i * .1), at('illegitimate', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('NOT LEGITIMATE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('750,000 IN THE DARK', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('750,000 IN THE DARK', fs(3), fs(4.5), { size: 3, a });
}
function sTerror(P) {
  const a = win(P, at('terror', 0), at('terror', .25), at('vengeance', 0), at('vengeance', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('terror', .2), at('terror', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('NO LONGER DISTINGUISHABLE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A STATE OR A TERROR GROUP?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A STATE OR A TERROR GROUP?', fs(3), fs(4.5), { size: 3, a });
}
function sVengeance(P) {
  const a = win(P, at('vengeance', 0), at('vengeance', .25), at('father', 0), at('father', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('vengeance', .2), at('vengeance', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('NOT ABOUT FREEING HIM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WIDE-SCALE VENGEANCE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WIDE-SCALE VENGEANCE', fs(3), fs(4.5), { size: 3, a });
}
function sFather(P) {
  const a = win(P, at('father', 0), at('father', .25), at('kidnap', 0), at('kidnap', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('father', .2), at('father', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('THE FATHER’S VOICE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A CRY IN THE WILDERNESS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A CRY IN THE WILDERNESS', fs(3), fs(4.5), { size: 3, a });
}
function sKidnap(P) {
  const a = win(P, at('kidnap', 0), at('kidnap', .25), at('chips', 0), at('chips', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('kidnap', .2), at('kidnap', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('kidnap', .2 + i * .1), at('kidnap', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('THE DAY BEFORE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WE KIDNAPPED CIVILIANS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WE KIDNAPPED CIVILIANS', fs(3), fs(4.5), { size: 3, a });
}
function sChips(P) {
  const a = win(P, at('chips', 0), at('chips', .25), at('collective', 0), at('collective', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('chips', .2), at('chips', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('BARGAINING CHIPS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IMAGINE THE UPROAR', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('IMAGINE THE UPROAR', fs(3), fs(4.5), { size: 3, a });
}
function sCollective(P) {
  const a = win(P, at('collective', 0), at('collective', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('collective', .2), at('collective', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('COLLECTIVE PUNISHMENT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WHERE WILL THEY RUN?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHERE WILL THEY RUN?', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('questions', .2), at('questions', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('NOBODY HAS ANSWERS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE DAY AFTER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE DAY AFTER', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = ramp(P, at('silence', 0), at('silence', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('silence', .2), at('silence', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('silence', .2 + i * .1), at('silence', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('QUIET: WE’RE SHOOTING', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BY WHAT RIGHT?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BY WHAT RIGHT?', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => {
  sBlackflag(P); sIllegitimate(P); sTerror(P); sVengeance(P); sFather(P); sKidnap(P); sChips(P); sCollective(P); sQuestions(P); sSilence(P);
  paperTop(.6);
});
