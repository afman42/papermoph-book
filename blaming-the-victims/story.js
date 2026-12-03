/* story.js — Blaming the Victims, Introduction (Edward W. Said): one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvHouse(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvBook(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  bvLine(x + w * .12, y + h * .2, x + w * .12, y + h * .8, PALE, a * .7, 2);
}

function sTerritory(P) {
  const a = win(P, at('territory', 0), at('territory', .25), at('support', 0), at('support', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvHill(cw * .3, chh * .82, cw * .55, chh * .16, STONE, a * .6);
  bvHill(cw * .72, chh * .82, cw * .5, chh * .13, STONE, a * .45);
  const grow = ramp(P, at('territory', .2), at('territory', .85));
  bvBox(cw * .42, chh * (.72 - .34 * grow), cw * .16, chh * .34 * grow, TERRA, a * .55);
  dot(cw * .5, chh * .3, fs(2.2), '#e8b34b', a);
  ring(cw * .5, chh * .3, fs(3.4), '#e8b34b', 2, a * .7);
  bvTree(cw * .2, chh * .86, fs(4), OLIVE, a); bvTree(cw * .82, chh * .86, fs(4), OLIVE, a);
  text('NOT AN ORDINARY PLACE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FOUGHT OVER ON THE GROUND — AND IN IDEAS', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE TERRITORY', fs(3), fs(4.5), { size: 3, a });
}
function sSupport(P) {
  const a = win(P, at('support', 0), at('support', .25), at('occupation', 0), at('occupation', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const flow = ramp(P, at('support', .2), at('support', .85));
  bvBox(cw * .1, chh * .42, cw * .2, chh * .26, SKYBLUE, a * .6);
  bvBox(cw * .7, chh * .42, cw * .2, chh * .26, TERRA, a * .6);
  bvLine(cw * .3, chh * .55, cw * (.3 + .4 * flow), chh * .55, '#e8b34b', a, 4);
  dot(cw * (.3 + .4 * flow), chh * .55, fs(1.2), '#e8b34b', a);
  text('WASHINGTON', cw * .2, chh * .38, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('ISRAEL', cw * .8, chh * .38, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('AID · DIPLOMACY · ELECTIONS', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SECOND ARENA', fs(3), fs(4.5), { size: 3, a });
}
function sOccupation(P) {
  const a = win(P, at('occupation', 0), at('occupation', .25), at('myth', 0), at('myth', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('occupation', .15 + i * .1), at('occupation', .35 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.12 + i * .17), chh * .62, cw * .11, chh * .16 * t, PALE, a * t);
  }
  bvBox(0, chh * .78, cw, chh * .22, '#3a3444', a);
  for (let i = 0; i < 4; i++) bvFigure(cw * (.22 + i * .18), chh * .9, fs(1.8), SKYBLUE, a);
  text('1967 — ALL OF HISTORIC PALESTINE HELD', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('SETTLEMENTS · DEMOLITIONS · ARRESTS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE OCCUPATION', fs(3), fs(4.5), { size: 3, a });
}
function sMyth(P) {
  const a = win(P, at('myth', 0), at('myth', .25), at('peres', 0), at('peres', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const words = ['EMPTY LAND', 'THEY LEFT', 'INEVITABLE', 'FANATICS'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('myth', .15 + i * .14), at('myth', .35 + i * .14)); if (t <= 0) continue;
    bvBox(cw * .18, chh * (.32 + i * .13), cw * .64, chh * .09, '#ffffff', a * t * .85);
    text(words[i], cw / 2, chh * (.385 + i * .13), { size: 2.6, align: 'center', fill: TERRA, a: a * t });
  }
  text('A SYSTEM OF MYTHS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EVIDENCE AVAILABLE — RARELY CONSULTED', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  chip('THE STORIES', fs(3), fs(4.5), { size: 3, a });
}
function sPeres(P) {
  const a = win(P, at('peres', 0), at('peres', .25), at('binary', 0), at('binary', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .22, chh * .3, cw * .56, chh * .42, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .22, chh * .3, cw * .56, chh * .42); ctx.globalAlpha = 1;
  text('DESOLATE', cw / 2, chh * .44, { size: 3.4, align: 'center', fill: TERRA, a });
  text('A SMALL POPULATION', cw / 2, chh * .56, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  const shrink = ramp(P, at('peres', .3), at('peres', .8));
  for (let i = 0; i < 8; i++) dot(cw * (.3 + i * .055), chh * .84, fs(1.1) * (1 - shrink * .5), OLIVE, a * (1 - shrink * .4));
  text('NEW YORK TIMES MAGAZINE · 1986', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('A MAJORITY MADE SMALL', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PORTRAIT', fs(3), fs(4.5), { size: 3, a });
}
function sBinary(P) {
  const a = win(P, at('binary', 0), at('binary', .25), at('nakba', 0), at('nakba', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvBox(0, chh * .3, cw * .5, chh * .48, '#e8b34b', a * .35);
  bvBox(cw * .5, chh * .3, cw * .5, chh * .48, '#4a5058', a * .35);
  bvFigure(cw * .25, chh * .68, fs(3), TERRA, a);
  for (let i = 0; i < 5; i++) bvFigure(cw * (.6 + i * .07), chh * .68, fs(1.7), '#3a3a32', a * .8);
  bvLine(cw * .5, chh * .3, cw * .5, chh * .78, DEEP, a, 3);
  text('GALLANT PIONEERS', cw * .25, chh * .4, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('AN UNDIFFERENTIATED MASS', cw * .75, chh * .4, { size: 2.3, align: 'center', fill: PALE, a });
  text('TWO IMAGES, NO IDENTIFICATION', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BINARY', fs(3), fs(4.5), { size: 3, a });
}
function sNakba(P) {
  const a = win(P, at('nakba', 0), at('nakba', .25), at('literature', 0), at('literature', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  const fall = ramp(P, at('nakba', .25), at('nakba', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.14 + i * .2), h = chh * .22 * (1 - fall * .55);
    bvBox(x, chh * .74 - h, cw * .13, h, '#5a6068', a);
  }
  bvBox(0, chh * .74, cw, chh * .26, '#333a43', a);
  bvFigure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('THE NAKBA', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('A SOCIETY DESTROYED · A PEOPLE BLAMED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE DISASTER', fs(3), fs(4.5), { size: 3, a });
}
function sLiterature(P) {
  const a = win(P, at('literature', 0), at('literature', .25), at('movement', 0), at('movement', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const cols = [TERRA, OLIVE, SKYBLUE, '#e8b34b'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('literature', .15 + i * .13), at('literature', .35 + i * .13)); if (t <= 0) continue;
    bvBook(cw * (.16 + i * .18), chh * .42, cw * .13, chh * .3 * t, cols[i], a * t);
  }
  bvBox(cw * .12, chh * .72, cw * .76, chh * .04, '#8a6f4d', a);
  text('DARWISH · TOUQAN · KANAFANI', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A PEOPLE INSISTS ON REMAINING ITSELF', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE LITERATURE', fs(3), fs(4.5), { size: 3, a });
}
function sMovement(P) {
  const a = win(P, at('movement', 0), at('movement', .25), at('lobby', 0), at('lobby', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  const rise = ramp(P, at('movement', .2), at('movement', .85));
  dot(cw * .5, chh * (.72 - .3 * rise), fs(3.6), '#e8b34b', a);
  bvHill(cw * .3, chh * .86, cw * .6, chh * .12, STONE, a * .6);
  bvHill(cw * .75, chh * .86, cw * .55, chh * .1, STONE, a * .45);
  for (let i = 0; i < 6; i++) bvFigure(cw * (.24 + i * .1), chh * .86, fs(1.7), OLIVE, a);
  text('1967 · 1974 · 1987', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RECOGNISED BY OVER A HUNDRED GOVERNMENTS', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE MOVEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sLobby(P) {
  const a = win(P, at('lobby', 0), at('lobby', .25), at('peters', 0), at('peters', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .3, chh * .34, cw * .4, chh * .34, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .34, cw * .4, chh * .34); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('lobby', .2 + i * .1), at('lobby', .38 + i * .1)); if (t <= 0) continue;
    bvLine(cw * .36, chh * (.42 + i * .045), cw * (.36 + .28 * t), chh * (.42 + i * .045), TERRA, a * t, 2.5);
  }
  bvFigure(cw * .18, chh * .82, fs(2.2), TERRA, a);
  bvFigure(cw * .82, chh * .82, fs(2.2), OLIVE, a);
  text('CONGRESS · CAMPUS · PRESS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PRESSURE — AND DISSENT GROWING WITH IT', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE LOBBY', fs(3), fs(4.5), { size: 3, a });
}
function sPeters(P) {
  const a = win(P, at('peters', 0), at('peters', .25), at('scholarship', 0), at('scholarship', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .34, chh * .3, cw * .32, chh * .44, TERRA, a);
  text('FROM TIME', cw / 2, chh * .46, { size: 2.7, align: 'center', fill: PALE, a });
  text('IMMEMORIAL', cw / 2, chh * .54, { size: 2.7, align: 'center', fill: PALE, a });
  dot(cw * .5, chh * .64, fs(1.8), '#e8b34b', a);
  for (let i = 0; i < 3; i++) text('★', cw * (.42 + i * .08), chh * .84, { size: 3, align: 'center', fill: '#e8b34b', a });
  text('PRAISED · PRIZED · HAILED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('DESPITE PLAGIARISM AND DISTORTION', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE EXTREME CASE', fs(3), fs(4.5), { size: 3, a });
}
function sScholarship(P) {
  const a = win(P, at('scholarship', 0), at('scholarship', .25), at('future', 0), at('future', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const items = ['JOURNALS', 'TRANSLATIONS', 'ARCHIVES', 'DEMOGRAPHY'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('scholarship', .15 + i * .13), at('scholarship', .35 + i * .13)); if (t <= 0) continue;
    bvBox(cw * (.12 + i * .2), chh * .44, cw * .17, chh * .2 * t, '#ffffff', a * t);
    text(items[i], cw * (.205 + i * .2), chh * .56, { size: 2, align: 'center', fill: TERRA, a: a * t });
  }
  text('TERRORISM', cw / 2, chh * .3, { size: 3, align: 'center', fill: RED, a: a * .5 });
  text('RESTORING A SUPPRESSED HISTORY', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('THE NEW SCHOLARSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sFuture(P) {
  const a = ramp(P, at('future', 0), at('future', .3)); if (a <= 0) return;
  const rise = ramp(P, at('future', .2), at('future', .9));
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  bvHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  bvHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  bvFigure(cw * .44, chh * .86, fs(1.6), TERRA, a); bvFigure(cw * .56, chh * .86, fs(1.6), OLIVE, a);
  text('NOTHING IS IRREVERSIBLE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A SHARED COMMUNITY FOR ARABS AND JEWS', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sTerritory(P); sSupport(P); sOccupation(P); sMyth(P); sPeres(P); sBinary(P);
  sNakba(P); sLiterature(P); sMovement(P); sLobby(P); sPeters(P); sScholarship(P);
  sFuture(P);
  paperTop(.6);
});
