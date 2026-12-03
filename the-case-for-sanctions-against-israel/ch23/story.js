/* story.js — The Case for Sanctions Against Israel, ch23 "Yes to BDS! An Answer to Uri Avnery" (Michael Warschawski): one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sNorway(P) {
  const a = win(P, at('norway', 0), at('norway', .25), at('within', 0), at('within', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  const drop = ramp(P, at('norway', .2), at('norway', .75));
  csBox(cw * .18, chh * .4, cw * .24, chh * .3, '#ffffff', a);
  text('SETTLEMENT FIRMS', cw * .3, chh * .52, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  dot(cw * .62, chh * (.38 + .28 * drop), fs(2.6), '#e8b34b', a);
  text('KR', cw * .62, chh * (.4 + .28 * drop), { size: 2.2, align: 'center', fill: DEEP, a });
  csLine(cw * .62, chh * .36, cw * .62, chh * .72, RED, a * drop, 3);
  csFigure(cw * .82, chh * .82, fs(2.2), TERRA, a);
  text('NORWAY DIVESTS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('FIRST BIG SUCCESS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CALL LANDS', fs(3), fs(4.5), { size: 3, a });
}
function sWithin(P) {
  const a = win(P, at('within', 0), at('within', .25), at('disarm', 0), at('disarm', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('within', .15 + i * .09), at('within', .32 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.2 + i * .1), chh * .8, fs(2), i % 2 ? OLIVE : TERRA, a * t);
    csBox(cw * (.2 + i * .1) - fs(2), chh * .52, fs(4), fs(2.4), '#ffffff', a * t);
  }
  text('TEL AVIV · A PUBLIC APPEAL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT FROM WITHIN GROWS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AN ISRAELI VOICE', fs(3), fs(4.5), { size: 3, a });
}
function sDisarm(P) {
  const a = win(P, at('disarm', 0), at('disarm', .25), at('respect', 0), at('respect', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const fade = ramp(P, at('disarm', .25), at('disarm', .8));
  csBox(cw * .24, chh * .36, cw * .52, chh * .22, '#ffffff', a * (1 - fade * .6));
  text('ANTI-SEMITISM!', cw * .5, chh * .5, { size: 3.2, align: 'center', fill: RED, a: a * (1 - fade) });
  csLine(cw * .26, chh * .58, cw * .74, chh * .38, TERRA, a * fade, 4);
  csFigure(cw * .5, chh * .86, fs(2.4), TERRA, a);
  text('THE CHARGE, DISARMED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ISRAEL\'S TRUE LONG-TERM INTERESTS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('WHY IT MATTERS', fs(3), fs(4.5), { size: 3, a });
}
function sRespect(P) {
  const a = win(P, at('respect', 0), at('respect', .25), at('hatred', 0), at('hatred', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .16, chh * .36, cw * .26, chh * .3, '#ffffff', a);
  csBox(cw * .58, chh * .36, cw * .26, chh * .3, '#ffffff', a);
  for (let j = 0; j < 4; j++) {
    csBox(cw * .18, chh * .42 + j * fs(3), cw * .2, fs(1.2), STONE, a * .7);
    csBox(cw * .6, chh * .42 + j * fs(3), cw * .2, fs(1.2), TERRA, a * .7);
  }
  csFigure(cw * .29, chh * .86, fs(2.2), OLIVE, a); csFigure(cw * .71, chh * .86, fs(2.2), TERRA, a);
  csLine(cw * .36, chh * .74, cw * .64, chh * .74, STONE, a, 2);
  text('TWO TEXTS BY AVNERY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RESPECT · AND FRIENDSHIP', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AN ANSWER, WITH RESPECT', fs(3), fs(4.5), { size: 3, a });
}
function sHatred(P) {
  const a = win(P, at('hatred', 0), at('hatred', .25), at('triangle', 0), at('triangle', .25)); if (a <= 0) return;
  csBg('#d9d3c4', SAND);
  csBox(cw * .14, chh * .36, cw * .3, chh * .32, TERRA, a * .55);
  csBox(cw * .56, chh * .36, cw * .3, chh * .32, OLIVE, a * .55);
  csLine(cw * .14, chh * .52, cw * .44, chh * .52, PALE, a, 3);
  csLine(cw * .56, chh * .52, cw * .86, chh * .52, PALE, a, 3);
  text('ISRAEL', cw * .29, chh * .48, { size: 2.6, align: 'center', fill: PALE, a });
  text('SOUTH AFRICA', cw * .71, chh * .48, { size: 2.6, align: 'center', fill: PALE, a });
  text('HATRED: A BAD ADVISOR', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT THE SAME · STRUCTURAL SEPARATION', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('WHERE THEY AGREE', fs(3), fs(4.5), { size: 3, a });
}
function sTriangle(P) {
  const a = win(P, at('triangle', 0), at('triangle', .25), at('despair', 0), at('despair', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('triangle', .2), at('triangle', .75));
  const pts = [[cw * .5, chh * .32], [cw * .24, chh * .72], [cw * .76, chh * .72]];
  csLine(pts[0][0], pts[0][1], pts[1][0], pts[1][1], TERRA, a * t, 3);
  csLine(pts[1][0], pts[1][1], pts[2][0], pts[2][1], TERRA, a * t, 3);
  csLine(pts[2][0], pts[2][1], pts[0][0], pts[0][1], TERRA, a * t, 3);
  dot(pts[0][0], pts[0][1], fs(2.2), OLIVE, a); dot(pts[1][0], pts[1][1], fs(2.2), TERRA, a); dot(pts[2][0], pts[2][1], fs(2.2), SKYBLUE, a);
  text('PALESTINIAN', pts[0][0], chh * .26, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('ISRAELI', pts[1][0], chh * .8, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('INTERNATIONAL', pts[2][0], chh * .8, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('THE WINNING TRIANGLE', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THREE FORCES, ONE COALITION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SHARED STRATEGY', fs(3), fs(4.5), { size: 3, a });
}
function sDespair(P) {
  const a = win(P, at('despair', 0), at('despair', .25), at('peacejustice', 0), at('peacejustice', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('despair', .15 + i * .1), at('despair', .32 + i * .1)); if (t <= 0) continue;
    csHouse(cw * (.12 + i * .17), chh * .62, cw * .12, chh * .15 * t, PALE, a * t);
  }
  csLine(cw * .2, chh * .4, cw * .8, chh * .4, RED, a * .8, 3);
  text('"DESPAIRED OF ISRAELIS"?', cw / 2, chh * .36, { size: 2.9, align: 'center', fill: RED, a });
  text('A MISREPRESENTATION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HOW TO CHANGE SOCIETY — THAT IS THE DEBATE', cw / 2, chh * .92, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('WHERE THEY PART', fs(3), fs(4.5), { size: 3, a });
}
function sPeacejustice(P) {
  const a = win(P, at('peacejustice', 0), at('peacejustice', .25), at('colonial', 0), at('colonial', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const tilt = ramp(P, at('peacejustice', .25), at('peacejustice', .8));
  csLine(cw * .5, chh * .3, cw * .5, chh * .72, STONE, a, 4);
  csLine(cw * (.24 - .04 * tilt), chh * (.42 + .08 * tilt), cw * (.76 + .04 * tilt), chh * (.42 - .08 * tilt), STONE, a, 4);
  csBox(cw * .16 - cw * .04 * tilt, chh * (.46 + .08 * tilt), cw * .18, chh * .1, SKYBLUE, a * .8);
  csBox(cw * .66 + cw * .04 * tilt, chh * (.46 - .08 * tilt), cw * .18, chh * .1, TERRA, a * .9);
  text('PEACE', cw * .25, chh * .62, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('JUSTICE', cw * .75, chh * .62, { size: 2.6, align: 'center', fill: TERRA, a });
  text('PEACE IS NOT THE GOAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RIGHTS · EQUALITY · DECOLONIZATION', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('MEANS, NOT ENDS', fs(3), fs(4.5), { size: 3, a });
}
function sColonial(P) {
  const a = win(P, at('colonial', 0), at('colonial', .25), at('wait', 0), at('wait', .25)); if (a <= 0) return;
  csBg(DEEP, '#1d2a1d');
  const t = ramp(P, at('colonial', .2), at('colonial', .7));
  csBox(cw * .16, chh * .34, cw * .3, chh * .36, TERRA, a * t * .7);
  csBox(cw * .54, chh * .34, cw * .3, chh * .36, STONE, a * t * .7);
  text('COLONIZER', cw * .31, chh * .53, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  text('COLONIZED', cw * .69, chh * .53, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  csLine(cw * .5, chh * .32, cw * .5, chh * .72, RED, a, 3);
  text('NOT TWO EQUAL MOVEMENTS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('DECOLONIZATION FIRST · FORM SECOND', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('A SETTLER-COLONIAL STATE', fs(3), fs(4.5), { size: 3, a });
}
function sWait(P) {
  const a = win(P, at('wait', 0), at('wait', .25), at('psyche', 0), at('psyche', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  ring(cw * .3, chh * .52, fs(5), STONE, 3, a);
  csLine(cw * .3, chh * .52, cw * .3, chh * .4, STONE, a, 3);
  const price = ramp(P, at('wait', .25), at('wait', .85));
  csBox(cw * .58, chh * (.72 - .34 * price), cw * .22, chh * .34 * price, RED, a * .75);
  text('PRICE', cw * .69, chh * .82, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('LIBERATION DOES NOT WAIT', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CHANGE FOLLOWS THE STRUGGLE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NO WAITING FOR A MAJORITY', fs(3), fs(4.5), { size: 3, a });
}
function sPsyche(P) {
  const a = win(P, at('psyche', 0), at('psyche', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const cx = cw * .5, cy = chh * .55;
  const pulse = ramp(P, at('psyche', .2), at('psyche', .9));
  ring(cx, cy, fs(4 + 4 * pulse), SKYBLUE, 2, a * .7);
  ring(cx, cy, fs(7 + 6 * pulse), RED, 2, a * .45);
  csFigure(cx, chh * .82, fs(2.4), PALE, a);
  for (let i = 0; i < 10; i++) {
    const ang = i * Math.PI * 2 / 10;
    dot(cx + Math.cos(ang) * cw * .34, cy + Math.sin(ang) * chh * .28, fs(1), '#e8b34b', a * .8);
  }
  text('ENCIRCLED · AND REMEMBERING', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('ACCEPTANCE WITHOUT ITS PRICE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE ISRAELI PSYCHE', fs(3), fs(4.5), { size: 3, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('pariah', 0), at('pariah', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const t = ramp(P, at('oslo', .2), at('oslo', .7));
  csLine(cw * .3, chh * .6, cw * .46, chh * .5, PALE, a * t, 4);
  dot(cw * .48, chh * .49, fs(1.4), PALE, a * t);
  csBox(cw * .6, chh * .44, fs(5), fs(5), '#e8b34b', a * t);
  csFigure(cw * .24, chh * .84, fs(2.2), PALE, a); csFigure(cw * .76, chh * .84, fs(2.2), SKYBLUE, a);
  text('OSLO\'S LESSON', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('RECONCILIATION BEFORE RIGHTS FAILS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('HAND AND IRON FIST', fs(3), fs(4.5), { size: 3, a });
}
function sPariah(P) {
  const a = win(P, at('pariah', 0), at('pariah', .25), at('minimum', 0), at('minimum', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const away = ramp(P, at('pariah', .25), at('pariah', .85));
  csBox(cw * .4, chh * .44, cw * .2, chh * .24, STONE, a);
  text('ISRAEL', cw * .5, chh * .58, { size: 2.6, align: 'center', fill: PALE, a });
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3;
    const d = 1 + away * .6;
    dot(cw * .5 + Math.cos(ang) * cw * .3 * d, chh * .56 + Math.sin(ang) * chh * .26 * d, fs(1.6), TERRA, a * (1 - away * .4));
  }
  text('SANCTIONS ABOVE · BOYCOTT BELOW', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('TOWARD PARIAH STATUS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: RED, a });
  chip('TWO LEVELS OF PRESSURE', fs(3), fs(4.5), { size: 3, a });
}
function sMinimum(P) {
  const a = ramp(P, at('minimum', 0), at('minimum', .3)); if (a <= 0) return;
  const rise = ramp(P, at('minimum', .2), at('minimum', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  for (let i = 0; i < 7; i++) csFigure(cw * (.3 + i * .065), chh * .88, fs(1.5), i % 2 ? OLIVE : TERRA, a);
  text('A PALESTINIAN INITIATIVE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE MINIMUM WE SHOULD DO', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('JOIN FROM WITHIN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sNorway(P); sWithin(P); sDisarm(P); sRespect(P); sHatred(P); sTriangle(P); sDespair(P);
  sPeacejustice(P); sColonial(P); sWait(P); sPsyche(P); sOslo(P); sPariah(P); sMinimum(P);
  paperTop(.6);
});
