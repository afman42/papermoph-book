/* story.js — Palestine Speaks, chapter 7 "Ebtihaj Be'erat": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function psHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sBanner(P) {
  const a = win(P, at('banner', 0), at('banner', .25), at('village', 0), at('village', .25)); if (a <= 0) return;
  psBg('#f2e9d5', SAND);
  psHouse(cw * .3, chh * .42, cw * .4, chh * .34, '#ffffff', a);
  const hang = ramp(P, at('banner', .2), at('banner', .7));
  psBox(cw * .36, chh * .46, cw * .28, chh * .2 * hang, TERRA, a * hang);
  dot(cw * .5, chh * .46 + chh * .1 * hang, fs(1.8), PALE, a * hang);
  for (let i = 0; i < 7; i++) dot(cw * (.34 + i * .055), chh * .8, fs(.9), RED, a);
  psFigure(cw * .5, chh * .92, fs(2), OLIVE, a);
  text('KAFR MALEK · 2010', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A BANNER FOR ABDAL AZIZ', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE HOUSE WITH THE BANNER', fs(3), fs(4.5), { size: 3, a });
}
function sVillage(P) {
  const a = win(P, at('village', 0), at('village', .25), at('hill', 0), at('hill', .25)); if (a <= 0) return;
  psBg('#f7ecd2', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('village', .15 + i * .1), at('village', .3 + i * .1)); if (t <= 0) continue;
    psHouse(cw * (.08 + i * .23), chh * .5, cw * .16, chh * .2 * t, PALE, a * t);
  }
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('village', .3 + i * .08), at('village', .45 + i * .08)); if (t <= 0) continue;
    const x = cw * (.22 + i * .14);
    ctx.globalAlpha = a * t; ctx.fillStyle = i % 2 ? TERRA : OLIVE; ctx.beginPath();
    ctx.moveTo(x, chh * .78); ctx.lineTo(x - fs(1.6), chh * .92); ctx.lineTo(x + fs(1.6), chh * .92); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    dot(x, chh * .75, fs(.8), '#e8c39a', a * t);
  }
  text('EVERYONE KNOWS EVERYONE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE MOST BEAUTIFUL WEDDINGS', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('KAFR MALEK', fs(3), fs(4.5), { size: 3, a });
}
function sHill(P) {
  const a = win(P, at('hill', 0), at('hill', .25), at('marriage', 0), at('marriage', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  psHill(cw * .72, chh * .62, cw * .5, chh * .22, STONE, a * .7);
  psBox(cw * .66, chh * .36, cw * .12, chh * .08, DEEP, a);
  for (let i = 0; i < 3; i++) psTree(cw * (.14 + i * .14), chh * .84, fs(4.4), OLIVE, a);
  const shelter = ramp(P, at('hill', .25), at('hill', .8));
  psFigure(cw * .2, chh * .88, fs(1.8), TERRA, a * shelter); psFigure(cw * .3, chh * .9, fs(1.4), OLIVE, a * shelter); psFigure(cw * .38, chh * .88, fs(1.8), TERRA, a * shelter);
  text('1967 · THE SIX-DAY WAR', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('TWO WEEKS UNDER THE ALMOND TREES', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('AL-ASUR HILL', fs(3), fs(4.5), { size: 3, a });
}
function sMarriage(P) {
  const a = win(P, at('marriage', 0), at('marriage', .25), at('visa', 0), at('visa', .25)); if (a <= 0) return;
  psBg('#f7ecd2', SAND);
  psHouse(cw * .6, chh * .5, cw * .26, chh * .26, PALE, a);
  const join = ramp(P, at('marriage', .25), at('marriage', .8));
  psFigure(lerp(cw * .3, cw * .42, join), chh * .84, fs(2.4), TERRA, a);
  psFigure(lerp(cw * .56, cw * .5, join), chh * .84, fs(2.4), OLIVE, a);
  dot(cw * .46, chh * .62, fs(1.2), RED, a * join);
  text('MARRIED AT SEVENTEEN · 1979', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SHE WANTED TO FINISH HER STUDIES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A YOUNG BRIDE', fs(3), fs(4.5), { size: 3, a });
}
function sVisa(P) {
  const a = win(P, at('visa', 0), at('visa', .25), at('curfew', 0), at('curfew', .25)); if (a <= 0) return;
  psBg('#e3ecf2', SAND);
  const dx = cw * .14, dy = chh * .3, dw = cw * .3, dh = chh * .4;
  psBox(dx, dy, dw, dh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
  text('VISA', dx + dw * .5, dy + dh * .4, { size: 3.4, align: 'center', fill: SKYBLUE, a });
  const stamp = ramp(P, at('visa', .3), at('visa', .6));
  ring(dx + dw * .5, dy + dh * .68, fs(2.6), RED, 2.5, a * stamp);
  text('1986', dx + dw * .5, dy + dh * .72, { size: 2.2, align: 'center', fill: RED, a: a * stamp });
  const away = ramp(P, at('visa', .5), at('visa', .95));
  psFigure(cw * (.58 + .18 * away), chh * .8, fs(2), STONE, a * (1 - away * .6));
  psFigure(cw * .58, chh * .82, fs(2.2), TERRA, a); psFigure(cw * .66, chh * .84, fs(1.6), OLIVE, a); psFigure(cw * .73, chh * .84, fs(1.6), OLIVE, a);
  text('VISAS GRANTED — AND DECLINED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SHE CHOSE TO STAY', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('AMERICA, OR HOME?', fs(3), fs(4.5), { size: 3, a });
}
function sCurfew(P) {
  const a = win(P, at('curfew', 0), at('curfew', .25), at('kitchen', 0), at('kitchen', .25)); if (a <= 0) return;
  psBg('#232a33', DEEP);
  psHouse(cw * .32, chh * .44, cw * .36, chh * .32, '#3a4149', a);
  psBox(cw * .42, chh * .54, cw * .07, chh * .09, DEEP, a); psBox(cw * .54, chh * .54, cw * .07, chh * .09, DEEP, a);
  const candle = ramp(P, at('curfew', .3), at('curfew', .6));
  const snuff = ramp(P, at('curfew', .6), at('curfew', .9));
  dot(cw * .5, chh * .58, fs(1.4), '#e8b34b', a * candle * (1 - snuff));
  psLine(cw * .44, chh * .52, cw * .56, chh * .64, RED, a * snuff, 3);
  psLine(cw * .56, chh * .52, cw * .44, chh * .64, RED, a * snuff, 3);
  text('DECEMBER 1987 · FIRST INTIFADA', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('NOT EVEN CANDLES', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('A MONTH OF CURFEW', fs(3), fs(4.5), { size: 3, a });
}
function sKitchen(P) {
  const a = win(P, at('kitchen', 0), at('kitchen', .25), at('stone', 0), at('stone', .25)); if (a <= 0) return;
  psBg('#2a3138', DEEP);
  psBox(cw * .16, chh * .3, cw * .68, chh * .48, '#3f4750', a);
  psBox(cw * .2, chh * .36, cw * .14, chh * .36, '#c8ccd0', a);
  psLine(cw * .2, chh * .48, cw * .34, chh * .48, STONE, a, 2);
  psFigure(cw * .52, chh * .74, fs(2.2), TERRA, a);
  dot(cw * .52, chh * .58, fs(1), '#e8c39a', a);
  psFigure(cw * .66, chh * .76, fs(1.4), OLIVE, a); psFigure(cw * .74, chh * .76, fs(1.4), OLIVE, a);
  const lamp = ramp(P, at('kitchen', .5), at('kitchen', .9));
  psBox(cw * .78, chh * .36, cw * .05, chh * .08, '#e8b34b', a * lamp);
  dot(cw * .8, chh * .4, fs(2.6), '#e8b34b', a * lamp * .35);
  text('LOCKED IN THE KITCHEN', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('A LAMP IN THE WINDOW', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('TWO MONTHS OLD', fs(3), fs(4.5), { size: 3, a });
}
function sStone(P) {
  const a = win(P, at('stone', 0), at('stone', .25), at('nights', 0), at('nights', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  psFigure(cw * .3, chh * .82, fs(2.4), OLIVE, a);
  const throwT = ramp(P, at('stone', .3), at('stone', .75));
  const sx = lerp(cw * .34, cw * .68, throwT), sy = chh * .62 - Math.sin(throwT * Math.PI) * chh * .12;
  dot(sx, sy, fs(.9), STONE, a);
  psBox(cw * .68, chh * .6, cw * .22, chh * .14, DEEP, a);
  psBox(cw * .72, chh * .52, cw * .12, chh * .08, DEEP, a);
  dot(cw * .74, chh * .75, fs(1.4), DEEP, a); dot(cw * .86, chh * .75, fs(1.4), DEEP, a);
  text('A STONE VERSUS A TANK', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"I\'M PALESTINIAN"', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('WHAT HE FELT THROUGH THE STONE', fs(3), fs(4.5), { size: 3, a });
}
function sNights(P) {
  const a = win(P, at('nights', 0), at('nights', .25), at('chicago', 0), at('chicago', .25)); if (a <= 0) return;
  psBg('#1c232e', DEEP);
  dot(cw * .86, chh * .16, fs(2.2), PALE, a * .9);
  const wave = ramp(P, at('nights', .2), at('nights', .85));
  for (let i = 0; i < 3; i++) ring(cw * .24, chh * .4, fs(1.5 + i * 1.8) * (0.4 + wave * .6), SKYBLUE, 2, a * (1 - i * .25));
  psFigure(cw * .24, chh * .52, fs(1.8), SKYBLUE, a);
  const seek = ramp(P, at('nights', .35), at('nights', .9));
  psFigure(lerp(cw * .85, cw * .45, seek), chh * .84, fs(2.2), TERRA, a);
  dot(lerp(cw * .85, cw * .45, seek) + fs(2), chh * .7, fs(2.2), '#e8b34b', a * .3);
  psFigure(cw * .36, chh * .84, fs(2), OLIVE, a);
  text('2–3 A.M. · THE WHISTLING SIGNAL', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('A MOTHER SEARCHING THE STREETS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('EVERY NIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sChicago(P) {
  const a = win(P, at('chicago', 0), at('chicago', .25), at('goalkeeper', 0), at('goalkeeper', .25)); if (a <= 0) return;
  psBg('#dfe9f0', SAND);
  for (let i = 0; i < 5; i++) {
    const h = chh * (.24 + (i % 3) * .1);
    psBox(cw * (.08 + i * .12), chh * .72 - h, cw * .09, h, '#8fa5b5', a);
  }
  psFigure(cw * .78, chh * .84, fs(2.2), TERRA, a);
  dot(cw * .86, chh * .68, fs(1.1), '#7a4a8c', a); dot(cw * .89, chh * .71, fs(1.1), '#7a4a8c', a); dot(cw * .83, chh * .71, fs(1.1), '#7a4a8c', a);
  text('CHICAGO · 2002', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE GRAPES DIDN\'T TASTE THE SAME', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('HOMESICK IN AMERICA', fs(3), fs(4.5), { size: 3, a });
}
function sGoalkeeper(P) {
  const a = win(P, at('goalkeeper', 0), at('goalkeeper', .25), at('thatnight', 0), at('thatnight', .25)); if (a <= 0) return;
  psBg('#e4ecd8', SAND);
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a * .5);
  psLine(cw * .2, chh * .78, cw * .2, chh * .4, '#ffffff', a, 4);
  psLine(cw * .8, chh * .78, cw * .8, chh * .4, '#ffffff', a, 4);
  psLine(cw * .2, chh * .4, cw * .8, chh * .4, '#ffffff', a, 4);
  const dive = ramp(P, at('goalkeeper', .3), at('goalkeeper', .7));
  psFigure(lerp(cw * .5, cw * .32, dive), lerp(chh * .76, chh * .6, dive), fs(2.2), TERRA, a);
  const ball = ramp(P, at('goalkeeper', .25), at('goalkeeper', .6));
  dot(lerp(cw * .9, cw * .3, ball), lerp(chh * .5, chh * .55, ball), fs(1.5), '#ffffff', a);
  text('GOALKEEPER · COACH · 2008', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A PASSPORT FOR EUROPE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('TWENTY YEARS OLD', fs(3), fs(4.5), { size: 3, a });
}
function sThatnight(P) {
  const a = win(P, at('thatnight', 0), at('thatnight', .25), at('funeral', 0), at('funeral', .25)); if (a <= 0) return;
  psBg('#1c232e', DEEP);
  dot(cw * .84, chh * .15, fs(2.4), PALE, a * .9);
  psHouse(cw * .28, chh * .52, cw * .44, chh * .3, '#3a4149', a);
  psFigure(cw * .5, chh * .5, fs(2), OLIVE, a);
  psTree(cw * .18, chh * .88, fs(4), '#2e3a2a', a); psTree(cw * .84, chh * .88, fs(4), '#2e3a2a', a);
  const shot = ramp(P, at('thatnight', .5), at('thatnight', .75));
  psLine(cw * .2, chh * .8, cw * .48, chh * .52, '#e8b34b', a * shot, 2);
  text('OCTOBER 16, 2008 · 3 A.M.', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('"I WOULD RATHER DIE THAN HAND MYSELF OVER"', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: '#e8b34b', a });
  chip('THAT NIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sFuneral(P) {
  const a = win(P, at('funeral', 0), at('funeral', .25), at('grief', 0), at('grief', .25)); if (a <= 0) return;
  psBg('#efe6d0', SAND);
  const flow = ramp(P, at('funeral', .2), at('funeral', .9));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.06 + i * .16) - flow * cw * .05;
    psBox(x, chh * .52, cw * .11, chh * .07, DEEP, a);
    dot(x + cw * .025, chh * .6, fs(1), DEEP, a); dot(x + cw * .085, chh * .6, fs(1), DEEP, a);
  }
  for (let i = 0; i < 10; i++) psFigure(cw * (.1 + i * .085), chh * .82, fs(1.5), i % 2 ? OLIVE : TERRA, a);
  text('HUNDREDS OF CARS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THREE WEEKS OF CONDOLENCES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FUNERAL', fs(3), fs(4.5), { size: 3, a });
}
function sGrief(P) {
  const a = win(P, at('grief', 0), at('grief', .25), at('live', 0), at('live', .25)); if (a <= 0) return;
  psBg('#232a33', DEEP);
  ring(cw * .5, chh * .42, fs(7), PALE, 3, a);
  psLine(cw * .5, chh * .42, cw * .5, chh * .42 - fs(5), PALE, a, 3);
  psLine(cw * .5, chh * .42, cw * .5 + fs(4.4), chh * .42, '#e8b34b', a, 3);
  ring(cw * .2, chh * .78, fs(3.2), STONE, 2, a * .8);
  psFigure(cw * .78, chh * .84, fs(2.2), TERRA, a);
  text('AWAKE AT 2–3 A.M.', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('THIS WEIGHT STAYS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('A YEAR WITHOUT SLEEP', fs(3), fs(4.5), { size: 3, a });
}
function sLive(P) {
  const a = ramp(P, at('live', 0), at('live', .3)); if (a <= 0) return;
  const rise = ramp(P, at('live', .2), at('live', .9));
  psBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .4 * rise), fs(4.5), '#e8b34b', a);
  psHill(cw * .2, chh * .9, cw * .55, chh * .11, STONE, a * .55);
  psHill(cw * .82, chh * .9, cw * .5, chh * .1, STONE, a * .4);
  psFigure(cw * .38, chh * .86, fs(2), TERRA, a); psFigure(cw * .47, chh * .88, fs(1.6), OLIVE, a);
  psFigure(cw * .55, chh * .88, fs(1.6), OLIVE, a); psFigure(cw * .63, chh * .86, fs(2), OLIVE, a);
  text('I\'VE DECIDED TO LIVE', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('"ABDAL AZIZ IS ENOUGH"', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sBanner(P); sVillage(P); sHill(P); sMarriage(P); sVisa(P); sCurfew(P);
  sKitchen(P); sStone(P); sNights(P); sChicago(P); sGoalkeeper(P); sThatnight(P);
  sFuneral(P); sGrief(P); sLive(P);
  paperTop(.6);
});
