/* story.js — The Punishment of Gaza, column 31 "An Open Response to A. B. Yehoshua": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b', AMBER = '#e8b34b';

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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('respect', 0), at('respect', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const px = cw * .24, py = chh * .24, pw = cw * .52, ph = chh * .52;
  pgBox(px, py, pw, ph, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph); ctx.globalAlpha = 1;
  text('Dear Bulli,', px + fs(3), py + fs(6), { size: 3.2, fill: '#3a3a32', a, italic: true });
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('letter', .2 + i * .1), at('letter', .35 + i * .1)); if (t <= 0) continue;
    pgBox(px + fs(3), py + fs(10) + i * fs(3.2), (pw - fs(6)) * (.9 - (i % 3) * .12), fs(1.2), STONE, a * t * .7);
  }
  pgLine(cw * .8, chh * .7, cw * .86, chh * .58, TERRA, a, 4);
  text('AN OPEN LETTER', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('JANUARY 18, 2009', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('TO A. B. YEHOSHUA', fs(3), fs(4.5), { size: 3, a });
}
function sRespect(P) {
  const a = win(P, at('respect', 0), at('respect', .25), at('backbone', 0), at('backbone', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .14, chh * .72, cw * .72, fs(1.6), '#8a6f4d', a);
  const cols = [TERRA, OLIVE, SKYBLUE, STONE, AMBER, OLIVE, TERRA];
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('respect', .15 + i * .08), at('respect', .3 + i * .08)); if (t <= 0) continue;
    pgBox(cw * (.18 + i * .09), chh * (.72 - .26 * t), cw * .065, chh * .26 * t, cols[i], a * t);
  }
  const draw = ramp(P, at('respect', .45), at('respect', .9));
  pgLine(cw * .16, chh * .84, cw * (.16 + .68 * draw), chh * .84, RED, a, 3);
  text('I RESPECT YOUR BOOKS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT YOUR POLITICS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A LINE DRAWN', fs(3), fs(4.5), { size: 3, a });
}
function sBackbone(P) {
  const a = win(P, at('backbone', 0), at('backbone', .25), at('alibi', 0), at('alibi', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  const burn = ramp(P, at('backbone', .2), at('backbone', .9));
  for (let i = 0; i < 7; i++) {
    const y = chh * (.3 + i * .08);
    const t = clamp(burn * 7 - (6 - i), 0, 1);
    dot(cw * .5, y, fs(1.7), t > .5 ? '#5a544a' : PALE, a);
    if (t > 0 && t < 1) dot(cw * .5, y - fs(1.4), fs(1.2) * t, AMBER, a * t);
  }
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('backbone', .35 + i * .1), at('backbone', .5 + i * .1)); if (t <= 0) continue;
    dot(cw * (.3 + i * .1), chh * (.88 - .05 * t), fs(.8), AMBER, a * t * .8);
  }
  text('A GREAT AND TERRIBLE CONFLAGRATION', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: PALE, a });
  text('IT CONSUMED THE MORAL BACKBONE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE MIGHTY SUCCUMBED', fs(3), fs(4.5), { size: 3, a });
}
function sAlibi(P) {
  const a = win(P, at('alibi', 0), at('alibi', .25), at('judged', 0), at('judged', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  pgBox(0, chh * .78, cw, chh * .22, SKYBLUE, a * .7);
  pgBox(cw * .3, chh * .34, cw * .4, chh * .34, SAND, a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a544a'; ctx.lineWidth = 3; ctx.setLineDash([fs(1.4), fs(1)]); ctx.strokeRect(cw * .3, chh * .34, cw * .4, chh * .34); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('GAZA', cw * .5, chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  const stamp = ramp(P, at('alibi', .35), at('alibi', .7));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(cw * .34, chh * .4, cw * .32, chh * .1); ctx.globalAlpha = 1;
  text('"THE OCCUPATION IS OVER"', cw / 2, chh * .475, { size: 2.2, align: 'center', fill: RED, a: a * stamp });
  text('THE ALIBI', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A FRAUD, LEVY WRITES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('"THE OCCUPATION IS OVER"', fs(3), fs(4.5), { size: 3, a });
}
function sJudged(P) {
  const a = win(P, at('judged', 0), at('judged', .25), at('prison', 0), at('prison', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const cx = cw * .5, top = chh * .3;
  pgLine(cx, top, cx, chh * .78, '#5a544a', a, 4);
  const tilt = ramp(P, at('judged', .25), at('judged', .85));
  const ly = top + chh * .12 + chh * .1 * tilt, ry = top + chh * .12 - chh * .06 * tilt;
  pgLine(cx - cw * .3, ly, cx + cw * .3, ry, '#5a544a', a, 3);
  pgLine(cx - cw * .3, ly, cx - cw * .3, ly + chh * .1, '#5a544a', a, 2);
  pgLine(cx + cw * .3, ry, cx + cw * .3, ry + chh * .1, '#5a544a', a, 2);
  pgBox(cx - cw * .36, ly + chh * .1, cw * .12, fs(1.4), STONE, a);
  pgBox(cx + cw * .24, ry + chh * .1, cw * .12, fs(1.4), STONE, a);
  pgFigure(cx - cw * .3, ly + chh * .1, fs(1.8), TERRA, a);
  pgBox(cx + cw * .26, ry + chh * .02, cw * .08, chh * .08, OLIVE, a);
  text('A HELPLESS PEOPLE', cw * .2, chh * .9, { size: 2.4, align: 'center', fill: TERRA, a });
  text('A REGIONAL POWER', cw * .8, chh * .9, { size: 2.4, align: 'center', fill: OLIVE, a });
  text('NOT THE SAME SCALE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('JUDGED ALIKE', fs(3), fs(4.5), { size: 3, a });
}
function sPrison(P) {
  const a = win(P, at('prison', 0), at('prison', .25), at('children', 0), at('children', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', '#b8b0a0');
  const fx = cw * .24, fy = chh * .3, fw = cw * .52, fh = chh * .44;
  pgHouse(fx + fw * .15, fy + fh * .35, cw * .1, chh * .14, PALE, a);
  pgHouse(fx + fw * .45, fy + fh * .35, cw * .1, chh * .14, PALE, a);
  pgHouse(fx + fw * .72, fy + fh * .35, cw * .09, chh * .12, PALE, a);
  for (let i = 0; i <= 10; i++) pgLine(fx + i * fw / 10, fy, fx + i * fw / 10, fy + fh, '#5a544a', a, 2.5);
  pgLine(fx, fy, fx + fw, fy, '#5a544a', a, 3);
  pgLine(fx, fy + fh, fx + fw, fy + fh, '#5a544a', a, 3);
  pgFigure(fx - cw * .08, fy + fh * .95, fs(2.2), OLIVE, a);
  pgFigure(fx + fw + cw * .08, fy + fh * .95, fs(2.2), OLIVE, a);
  text('NO PORT · NO CURRENCY · NO ARMY', cw / 2, chh * .17, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('THE JAILERS STAND OUTSIDE NOW', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A FENCE INSTEAD OF SETTLEMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sChildren(P) {
  const a = win(P, at('children', 0), at('children', .25), at('uprising', 0), at('uprising', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    pgBox(cw * (.14 + i * .15), chh * (.52 + j * .13), cw * .11, chh * .1, '#3a4149', a);
    dot(cw * (.175 + i * .15), chh * (.56 + j * .13), fs(.7), AMBER, a * .8);
  }
  const fall = ramp(P, at('children', .2), at('children', .8));
  for (let i = 0; i < 3; i++) {
    const t = clamp(fall * 3 - i, 0, 1); if (t <= 0) continue;
    pgLine(cw * (.3 + i * .2), chh * .2, cw * (.3 + i * .2), chh * (.2 + .3 * t), AMBER, a * t, 3);
    dot(cw * (.3 + i * .2), chh * (.2 + .3 * t), fs(1.1), AMBER, a * t);
  }
  pgFigure(cw * .5, chh * .94, fs(1.4), PALE, a);
  text('TANKS · ARTILLERY · PLANES', cw / 2, chh * .13, { size: 2.8, align: 'center', fill: PALE, a });
  text('OUTCOMES, NOT INTENTIONS, COUNT', cw / 2, chh * .98, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('A DENSELY POPULATED PLACE', fs(3), fs(4.5), { size: 3, a });
}
function sUprising(P) {
  const a = win(P, at('uprising', 0), at('uprising', .25), at('reputation', 0), at('reputation', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  const rise = ramp(P, at('uprising', .15), at('uprising', .9));
  pgBox(0, chh * (.82 - .34 * rise), cw, chh * (.18 + .34 * rise), SKYBLUE, a * .85);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('uprising', .2 + i * .08), at('uprising', .35 + i * .08)); if (t <= 0) continue;
    pgFigure(cw * (.14 + i * .145), chh * (.8 - .34 * rise) + fs(3), fs(2), PALE, a * t);
  }
  pgFigure(cw * .86, chh * .86, fs(2.2), OLIVE, a);
  pgLine(cw * .86, chh * .72, cw * .8, chh * .6, OLIVE, a, 3);
  text('NATIONAL UPRISINGS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CANNOT BE PUT DOWN BY FORCE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('HISTORY\'S TIDE', fs(3), fs(4.5), { size: 3, a });
}
function sReputation(P) {
  const a = win(P, at('reputation', 0), at('reputation', .25), at('listening', 0), at('listening', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const shadow = ramp(P, at('reputation', .2), at('reputation', .85));
  pgLine(cw * .5, chh * .26, cw * .5, chh * .78, '#5a544a', a, 4);
  pgBox(cw * .5, chh * .26, cw * .2, chh * .12, PALE, a);
  pgBox(cw * .5, chh * .29, cw * .2, fs(1.6), SKYBLUE, a);
  pgBox(cw * .5, chh * .35, cw * .2, fs(1.6), SKYBLUE, a);
  ctx.globalAlpha = a * .35 * shadow; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .78); ctx.lineTo(cw * (.5 + .38 * shadow), chh * .78); ctx.lineTo(cw * (.5 + .38 * shadow), chh * .84); ctx.lineTo(cw * .5, chh * .84); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const launch = ramp(P, at('reputation', .4), at('reputation', .9));
  pgLine(cw * .16, chh * .8, cw * (.16 + .14 * launch), chh * (.8 - .3 * launch), RED, a, 3);
  dot(cw * (.16 + .14 * launch), chh * (.8 - .3 * launch), fs(1), RED, a);
  text('QASSAMS STILL LAUNCHING', cw * .24, chh * .92, { size: 2.4, align: 'center', fill: RED, a });
  text('A COUNTRY WITHOUT SCRUPLES?', cw / 2, chh * .15, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  chip('THE WORLD\'S VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sListening(P) {
  const a = ramp(P, at('listening', 0), at('listening', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  const open = ramp(P, at('listening', .2), at('listening', .85));
  pgFigure(cw * .5, chh * .82, fs(3), TERRA, a);
  ring(cw * .5, chh * .44, fs(2 + 3 * open), TERRA, 2, a * .6);
  ring(cw * .5, chh * .44, fs(3.5 + 5 * open), TERRA, 2, a * .35);
  pgHouse(cw * .12, chh * .62, cw * .14, chh * .16, PALE, a);
  pgHouse(cw * .74, chh * .62, cw * .14, chh * .16, PALE, a);
  pgTree(cw * .3, chh * .88, fs(3.6), OLIVE, a); pgTree(cw * .7, chh * .88, fs(3.6), OLIVE, a);
  text('ARMED ONLY WITH THE WILL TO LISTEN', cw / 2, chh * .17, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('"IN FRIENDSHIP, DESPITE EVERYTHING"', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a, italic: true });
}

scrollStory(P => {
  sLetter(P); sRespect(P); sBackbone(P); sAlibi(P); sJudged(P); sPrison(P);
  sChildren(P); sUprising(P); sReputation(P); sListening(P);
  paperTop(.6);
});
