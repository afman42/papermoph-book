/* story.js — The Punishment of Gaza, Introduction: one scene per step, drawn from P alone. */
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

function sFarewell(P) {
  const a = win(P, at('farewell', 0), at('farewell', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('farewell', .2), at('farewell', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('EREZ · 1990S', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A WAVED FAREWELL', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A WAVED FAREWELL', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('prison', 0), at('prison', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('return', .2), at('return', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('return', .2 + i * .1), at('return', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('THE RETURN', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE OCCUPATION DID NOT END', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE OCCUPATION DID NOT END', fs(3), fs(4.5), { size: 3, a });
}
function sPrison(P) {
  const a = win(P, at('prison', 0), at('prison', .25), at('shame', 0), at('shame', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('prison', .2), at('prison', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('THE LARGEST PRISON', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('HELD CAPTIVE FROM WITHOUT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('HELD CAPTIVE FROM WITHOUT', fs(3), fs(4.5), { size: 3, a });
}
function sShame(P) {
  const a = win(P, at('shame', 0), at('shame', .25), at('kindergarten', 0), at('kindergarten', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('shame', .2), at('shame', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('ASHAMED TO BE ISRAELI', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('TOO EXTREME TO BROADCAST', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TOO EXTREME TO BROADCAST', fs(3), fs(4.5), { size: 3, a });
}
function sKindergarten(P) {
  const a = win(P, at('kindergarten', 0), at('kindergarten', .25), at('banned', 0), at('banned', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('kindergarten', .2), at('kindergarten', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('NOVEMBER 2006', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE LAST VISIT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LAST VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sBanned(P) {
  const a = win(P, at('banned', 0), at('banned', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('banned', .2), at('banned', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('banned', .2 + i * .1), at('banned', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('THE DOOR CLOSES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO JOURNALISTS ALLOWED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NO JOURNALISTS ALLOWED', fs(3), fs(4.5), { size: 3, a });
}
function sCastlead(P) {
  const a = win(P, at('castlead', 0), at('castlead', .25), at('numbers', 0), at('numbers', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('castlead', .2), at('castlead', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('OPERATION CAST LEAD', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A WAR THAT WAS NO WAR', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A WAR THAT WAS NO WAR', fs(3), fs(4.5), { size: 3, a });
}
function sNumbers(P) {
  const a = win(P, at('numbers', 0), at('numbers', .25), at('distance', 0), at('distance', .25)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('numbers', .2), at('numbers', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('THE NUMBERS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WHAT THEY CANNOT CONVEY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHAT THEY CANNOT CONVEY', fs(3), fs(4.5), { size: 3, a });
}
function sDistance(P) {
  const a = win(P, at('distance', 0), at('distance', .25), at('europe', 0), at('europe', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .11, STONE, a * .45);
  const t = ramp(P, at('distance', .2), at('distance', .8));
  pgHouse(cw * .36, chh * .6, cw * .26, chh * .2 * t, PALE, a * t);
  pgFigure(cw * .44, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .56, chh * .88, fs(2.2), OLIVE, a);
  text('FROM AFAR', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A WHISTLE IN THE DARK', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A WHISTLE IN THE DARK', fs(3), fs(4.5), { size: 3, a });
}
function sEurope(P) {
  const a = win(P, at('europe', 0), at('europe', .25), at('goldstone', 0), at('goldstone', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .85, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('europe', .2), at('europe', .85));
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('europe', .2 + i * .1), at('europe', .4 + i * .1)); if (u <= 0) continue;
    pgBox(cw * (.12 + i * .16), chh * .52, cw * .11, chh * .24 * u, i % 2 ? '#4a5058' : '#3a4149', a * u);
    dot(cw * (.12 + i * .16) + cw * .055, chh * .6, fs(.9), '#e8b34b', a * u * .8);
  }
  pgFigure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('EUROPE LOOKS AWAY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTTING THE OCCUPIED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BOYCOTTING THE OCCUPIED', fs(3), fs(4.5), { size: 3, a });
}
function sGoldstone(P) {
  const a = win(P, at('goldstone', 0), at('goldstone', .25), at('responsibility', 0), at('responsibility', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const t = ramp(P, at('goldstone', .2), at('goldstone', .8));
  pgBox(cw * .18, chh * .34, cw * .3, chh * .34, '#8a6f4d', a);
  pgBox(cw * .52, chh * .34, cw * .3, chh * .34 * t, TERRA, a * t * .7);
  ring(cw * .33, chh * .51, fs(3), STONE, 2.5, a); ring(cw * .67, chh * .51, fs(3), TERRA, 2.5, a * t);
  pgFigure(cw * .33, chh * .88, fs(2.2), OLIVE, a); pgFigure(cw * .67, chh * .88, fs(2.2), TERRA, a);
  text('THE GOLDSTONE REPORT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SHOOTING THE MESSENGER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SHOOTING THE MESSENGER', fs(3), fs(4.5), { size: 3, a });
}
function sResponsibility(P) {
  const a = ramp(P, at('responsibility', 0), at('responsibility', .3)); if (a <= 0) return;
  pgBg('#dfe9ee', SAND);
  const t = ramp(P, at('responsibility', .2), at('responsibility', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .7, cw * .34 * t, chh * .1 * t, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTree(cw * .14, chh * .86, fs(4), OLIVE, a); pgTree(cw * .86, chh * .86, fs(4), OLIVE, a);
  pgFigure(cw * .42, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .58, chh * .9, fs(2.2), OLIVE, a);
  text('FULL RESPONSIBILITY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A RAY OF LIGHT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A RAY OF LIGHT', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => {
  sFarewell(P); sReturn(P); sPrison(P); sShame(P); sKindergarten(P); sBanned(P); sCastlead(P); sNumbers(P); sDistance(P); sEurope(P); sGoldstone(P); sResponsibility(P);
  paperTop(.6);
});
