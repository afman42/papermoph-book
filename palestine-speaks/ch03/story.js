/* story.js — Palestine Speaks, chapter 2 "Abeer Ayyoub": one scene per step, drawn from P alone. */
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
function psArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function psTree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4a38'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.1); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.6, s * .85, OLIVE, a); dot(x - s * .6, y - s * 1.2, s * .55, OLIVE, a * .85); dot(x + s * .6, y - s * 1.2, s * .55, OLIVE, a * .85);
}
function psHouse(x, y, w, h, a) {
  psBox(x, y, w, h, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - fs(.6), y); ctx.lineTo(x + w / 2, y - h * .55); ctx.lineTo(x + w + fs(.6), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .42, w * .24, h * .58, '#5a4a38', a);
}
function psDome(x, y, s, a) {
  psBox(x - s * 1.5, y, s * 3, s * 1.6, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(x, y, s * 1.1, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x, y - s * 1.6); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.7, fs(.6), TERRA, a);
}
function psPhone(x, y, w, h, a) {
  psBox(x, y, w, h, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  psBox(x + w * .12, y + h * .12, w * .76, h * .6, SKYBLUE, a * .85);
  dot(x + w * .5, y + h * .85, fs(.7), PALE, a);
}

function sFixer(P) {
  const a = win(P, at('fixer', 0), at('fixer', .25), at('childhood', 0), at('childhood', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psPhone(cw * .36, chh * .24, cw * .28, chh * .44, a);
  const snap = ramp(P, at('fixer', .2), at('fixer', .9));
  dot(cw * .5, chh * .42, fs(2.2), PALE, a * snap);
  psBox(cw * .12, chh * .7, cw * .2, chh * .12, PALE, a);
  text('NOTEBOOK', cw * .22, chh * .78, { size: 2.2, align: 'center', fill: DEEP, a });
  psBox(cw * .68, chh * .7, cw * .2, chh * .12, TERRA, a);
  text('LIP GLOSS', cw * .78, chh * .78, { size: 2.2, align: 'center', fill: PALE, a });
  psFigure(cw * .5, chh * .92, fs(2.2), TERRA, a);
  text('GAZA GUIDE · 2013', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  chip('NOTEBOOK · PEN · LIP GLOSS', fs(3), fs(4.5), { size: 3, a });
}
function sChildhood(P) {
  const a = win(P, at('childhood', 0), at('childhood', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  psBg('#33473d', DEEP);
  for (let i = 0; i < 4; i++) psHouse(cw * (.08 + i * .22), chh * .42, cw * .16, chh * .16, a);
  psBox(0, chh * .58, cw, fs(1.2), STONE, a);
  const kick = ramp(P, at('childhood', .2), at('childhood', .9));
  dot(cw * (.2 + .5 * kick), chh * .72, fs(1.5), PALE, a);
  psFigure(cw * .2, chh * .74, fs(1.9), TERRA, a); psFigure(cw * .34, chh * .74, fs(1.9), SKYBLUE, a); psFigure(cw * .66, chh * .74, fs(1.9), OLIVE, a);
  psBox(cw * .8, chh * .62, cw * .14, chh * .08, '#3d4a35', a);
  dot(cw * .83, chh * .72, fs(1.1), DEEP, a); dot(cw * .91, chh * .72, fs(1.1), DEEP, a);
  text('A STREET OF FAMILY', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('SOCCER · SOLDIERS · HOMEWORK', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: SAND, a });
  chip('GAZA CITY, 1987', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('grades', 0), at('grades', .25)); if (a <= 0) return;
  psBg('#2a2026', DEEP);
  psBox(cw * .1, chh * .3, cw * .8, chh * .3, '#232f3d', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .1, chh * .3, cw * .8, chh * .3); ctx.globalAlpha = 1;
  text('SCHOOL', cw * .5, chh * .48, { size: 3.2, align: 'center', fill: PALE, a });
  const gas = ramp(P, at('intifada', .25), at('intifada', .9));
  dot(cw * .3, chh * .68, fs(2.4), STONE, a * gas * .7); dot(cw * .42, chh * .64, fs(1.9), STONE, a * gas * .6); dot(cw * .62, chh * .68, fs(2.2), STONE, a * gas * .7);
  psFigure(cw * .3, chh * .86, fs(2), TERRA, a); psFigure(cw * .72, chh * .86, fs(2), SKYBLUE, a);
  psBox(cw * .5 - fs(.4), chh * .66, fs(.8), chh * .2, DEEP, a * gas);
  text('TEARGAS · EARLY DISMISSAL', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('SECOND INTIFADA', fs(3), fs(4.5), { size: 3, a });
}
function sGrades(P) {
  const a = win(P, at('grades', 0), at('grades', .25), at('gold', 0), at('gold', .25)); if (a <= 0) return;
  psBg('#24303e', DEEP);
  const rise = ramp(P, at('grades', .15), at('grades', .9));
  psBox(cw * .2, chh * (.78 - .44 * rise), cw * .16, chh * .44 * rise, OLIVE, a);
  psBox(cw * .42, chh * (.78 - .3 * rise), cw * .16, chh * .3 * rise, SKYBLUE, a);
  psBox(cw * .64, chh * (.78 - .2 * rise), cw * .16, chh * .2 * rise, STONE, a);
  psArrow(cw * .16, chh * .66, cw * .84, chh * .3, TERRA, a * rise, 3);
  text('ANY SCHOOL · ANY FIELD', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('2005 — SOLDIERS LEAVE GAZA', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SAND, a });
  chip('PROVING HERSELF', fs(3), fs(4.5), { size: 3, a });
}
function sGold(P) {
  const a = win(P, at('gold', 0), at('gold', .25), at('mentor', 0), at('mentor', .25)); if (a <= 0) return;
  psBg('#3a2f28', DEEP);
  const melt = ramp(P, at('gold', .2), at('gold', .9));
  for (let i = 0; i < 5; i++) ring(cw * (.26 + i * .12), chh * .42, fs(2), '#e8b34b', 3, a * (1 - melt * .6));
  psBox(cw * .3, chh * .6, cw * .4, chh * .16, PALE, a * melt);
  text('COLLEGE FEES', cw * .5, chh * .7, { size: 2.8, align: 'center', fill: DEEP, a: a * melt });
  psFigure(cw * .5, chh * .9, fs(2.2), TERRA, a);
  text('HER MOTHER SELLS HER GOLD', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  chip('ENGLISH LITERATURE', fs(3), fs(4.5), { size: 3, a });
}
function sMentor(P) {
  const a = win(P, at('mentor', 0), at('mentor', .25), at('bombing', 0), at('bombing', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psBox(cw * .12, chh * .3, cw * .34, chh * .36, PALE, a);
  text('NEWS', cw * .29, chh * .44, { size: 2.8, align: 'center', fill: DEEP, a });
  text('EDITING', cw * .29, chh * .53, { size: 2.8, align: 'center', fill: DEEP, a });
  const go = ramp(P, at('mentor', .2), at('mentor', .9));
  psArrow(cw * .5, chh * .48, cw * (.5 + .22 * go), chh * .48, TERRA, a, 3);
  psFigure(cw * .78, chh * .56, fs(2.6), SKYBLUE, a); psFigure(cw * .86, chh * .56, fs(2.6), OLIVE, a);
  psFigure(cw * .29, chh * .82, fs(2.2), TERRA, a);
  text('SAUD · FARES · TRAINING', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: PALE, a });
  chip('A RESEARCH PROJECT', fs(3), fs(4.5), { size: 3, a });
}
function sBombing(P) {
  const a = win(P, at('bombing', 0), at('bombing', .25), at('campus', 0), at('campus', .25)); if (a <= 0) return;
  psBg('#141c26', DEEP);
  psBox(cw * .12, chh * .34, cw * .76, chh * .4, '#1b2836', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .12, chh * .34, cw * .76, chh * .4); ctx.globalAlpha = 1;
  const r = rng(5);
  for (let i = 0; i < 12; i++) psFigure(cw * (.2 + r() * .6), chh * (.52 + r() * .14), fs(1.4), i % 3 ? PALE : TERRA, a);
  const night = ramp(P, at('bombing', .3), at('bombing', .9));
  dot(cw * .3, chh * .2, fs(1.4), SKYBLUE, a * night); dot(cw * .7, chh * .18, fs(1.8), RED, a * night);
  text('ZZZZ — DRONES', cw * .3, chh * .28, { size: 2.3, align: 'center', fill: SKYBLUE, a });
  text('WHOOSH — JETS', cw * .7, chh * .28, { size: 2.3, align: 'center', fill: RED, a });
  text('22 DAYS · 30 PEOPLE · NO SLEEP', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: PALE, a });
  chip('2008–09', fs(3), fs(4.5), { size: 3, a });
}
function sCampus(P) {
  const a = win(P, at('campus', 0), at('campus', .25), at('arrest', 0), at('arrest', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psBox(cw * .12, chh * .42, cw * .76, chh * .3, SAND, a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .42); ctx.lineTo(cw * .34, chh * .56); ctx.lineTo(cw * .28, chh * .68);
  ctx.moveTo(cw * .62, chh * .42); ctx.lineTo(cw * .56, chh * .58); ctx.lineTo(cw * .7, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  const fix = ramp(P, at('campus', .3), at('campus', .9));
  psBox(cw * .12, chh * (.42 - .04 * fix), cw * .76, fs(1.4), TERRA, a * fix);
  psFigure(cw * .5, chh * .88, fs(2.2), TERRA, a);
  text('DEMOLISHED — THEN CLASSES AGAIN', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: PALE, a });
  text('GRADUATED 2010 · FIXER', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SAND, a });
  chip('THE UNIVERSITY', fs(3), fs(4.5), { size: 3, a });
}
function sArrest(P) {
  const a = win(P, at('arrest', 0), at('arrest', .25), at('jerusalem', 0), at('jerusalem', .25)); if (a <= 0) return;
  psBg('#1c2530', DEEP);
  psBox(cw * .14, chh * .3, cw * .72, chh * .4, '#232f3d', a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .3, cw * .72, chh * .4); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) psBox(cw * (.24 + i * .12), chh * .3, fs(.9), chh * .4, STONE, a * .7);
  psFigure(cw * .5, chh * .58, fs(2.2), TERRA, a);
  psPhone(cw * .78, chh * .62, cw * .12, chh * .2, a * .9);
  text('JANUARY 2011 · INTERROGATED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('PHONE + ID TAKEN · BLOG THREATENED', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: SAND, a });
  chip('THE PROTEST', fs(3), fs(4.5), { size: 3, a });
}
function sJerusalem(P) {
  const a = win(P, at('jerusalem', 0), at('jerusalem', .25), at('deadlines', 0), at('deadlines', .25)); if (a <= 0) return;
  psBg('#33473d', DEEP);
  const reveal = ramp(P, at('jerusalem', .15), at('jerusalem', .85));
  psDome(cw * .5, chh * (.52 - .1 * reveal), fs(3.6), a * reveal);
  psFigure(cw * .5, chh * .86, fs(2.6), TERRA, a);
  dot(cw * .5, chh * .3, fs(2), SAND, a * reveal * .5);
  text('EIGHT DAYS · 2012', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('SEEN AT LAST — NOT A DREAM', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SAND, a });
  chip('JERUSALEM', fs(3), fs(4.5), { size: 3, a });
}
function sDeadlines(P) {
  const a = win(P, at('deadlines', 0), at('deadlines', .25), at('stereotype', 0), at('stereotype', .25)); if (a <= 0) return;
  psBg('#2a2026', DEEP);
  psBox(cw * .3, chh * .28, cw * .4, chh * .38, SAND, a);
  text('+', cw * .5, chh * .5, { size: 6, align: 'center', fill: RED, a });
  const rush = ramp(P, at('deadlines', .2), at('deadlines', .9));
  psBox(cw * (.06 + .24 * rush), chh * .7, cw * .18, chh * .08, PALE, a);
  dot(cw * (.09 + .24 * rush), chh * .8, fs(1.3), DEEP, a); dot(cw * (.21 + .24 * rush), chh * .8, fs(1.3), DEEP, a);
  psFigure(cw * .84, chh * .78, fs(2.4), TERRA, a);
  ring(cw * .84, chh * .44, fs(4), PALE, 2.5, a);
  text('DEADLINE', cw * .84, chh * .47, { size: 2.1, align: 'center', fill: PALE, a });
  text('HOSPITAL DOORS · NOVEMBER 2012', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('ONLY FEAR: DEADLINES', fs(3), fs(4.5), { size: 3, a });
}
function sStereotype(P) {
  const a = win(P, at('stereotype', 0), at('stereotype', .25), at('belonging', 0), at('belonging', .25)); if (a <= 0) return;
  psBg('#2c4a5a', DEEP);
  psBox(0, chh * .58, cw, chh * .42, SKYBLUE, a * .75);
  psBox(0, chh * .52, cw, chh * .1, SAND, a);
  dot(cw * .82, chh * .24, fs(3), SAND, a);
  for (let i = 0; i < 4; i++) psFigure(cw * (.2 + i * .18), chh * .74, fs(1.9), [TERRA, PALE, OLIVE, SAND][i], a);
  psPhone(cw * .06, chh * .2, cw * .14, chh * .22, a);
  text('BEACH · CAFÉS · HOTELS', cw / 2, chh * .34, { size: 2.9, align: 'center', fill: PALE, a });
  text('NOT ROCKETS ALL OVER GAZA', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: PALE, a });
  chip('BREAKING THE STEREOTYPE', fs(3), fs(4.5), { size: 3, a });
}
function sBelonging(P) {
  const a = ramp(P, at('belonging', 0), at('belonging', .3)); if (a <= 0) return;
  psBg('#24303e', '#0d1512');
  psBox(0, chh * .7, cw, chh * .3, SKYBLUE, a * .5);
  psHouse(cw * .38, chh * .44, cw * .24, chh * .2, a);
  const stay = ramp(P, at('belonging', .2), at('belonging', .9));
  psFigure(cw * .5, chh * .72, fs(2.8), TERRA, a);
  ring(cw * .5, chh * .5, fs(4 + 3 * stay), SAND, 2, a * stay);
  psTree(cw * .18, chh * .72, fs(3), a); psTree(cw * .82, chh * .72, fs(3), a);
  text('GYM · SWIMMING · LATE NIGHTS', cw / 2, chh * .26, { size: 2.8, align: 'center', fill: PALE, a });
  text('ALWAYS RETURN TO GAZA', cw / 2, chh * .92, { size: 3, align: 'center', fill: SAND, a });
}

scrollStory(P => {
  sFixer(P); sChildhood(P); sIntifada(P); sGrades(P); sGold(P); sMentor(P);
  sBombing(P); sCampus(P); sArrest(P); sJerusalem(P); sDeadlines(P); sStereotype(P); sBelonging(P);
  paperTop(.6);
});
