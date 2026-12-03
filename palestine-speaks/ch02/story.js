/* story.js — Palestine Speaks, chapter 1 "Ibtisam Ilzghayyer": one scene per step, drawn from P alone. */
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
function psCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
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
function psWall(x, y, w, h, a) {
  psBox(x, y, w, h, STONE, a);
  ctx.globalAlpha = a * .55; ctx.strokeStyle = DEEP; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 1; i < 6; i++) { ctx.moveTo(x + w * i / 6, y); ctx.lineTo(x + w * i / 6, y + h); }
  ctx.moveTo(x, y + h * .5); ctx.lineTo(x + w, y + h * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function psDome(x, y, s, a) {
  psBox(x - s * 1.5, y, s * 3, s * 1.6, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(x, y, s * 1.1, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x, y - s * 1.6); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.7, fs(.6), TERRA, a);
}

function sCenter(P) {
  const a = win(P, at('center', 0), at('center', .25), at('battir', 0), at('battir', .25)); if (a <= 0) return;
  psBg('#3d4a35', DEEP);
  psBox(cw * .1, chh * .24, cw * .8, chh * .5, SAND, a);
  const cols = [TERRA, SKYBLUE, OLIVE, RED];
  for (let i = 0; i < 4; i++) psBox(cw * (.16 + i * .18), chh * .3, cw * .12, chh * .14, cols[i], a * .8);
  psFigure(cw * .5, chh * .72, fs(3), TERRA, a);
  psFigure(cw * .36, chh * .74, fs(1.9), PALE, a); psFigure(cw * .64, chh * .74, fs(1.9), SKYBLUE, a);
  psTree(cw * .88, chh * .82, fs(2.6), a);
  text('GHIRASS = YOUNG TREES', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('1,000 CHILDREN A YEAR', fs(3), fs(4.5), { size: 3, a });
}
function sBattir(P) {
  const a = win(P, at('battir', 0), at('battir', .25), at('polio', 0), at('polio', .25)); if (a <= 0) return;
  psBg('#33473d', DEEP);
  for (let i = 0; i < 4; i++) psBox(cw * .06, chh * (.55 + i * .09), cw * .88, fs(1.2), OLIVE, a * (.9 - i * .12));
  psTree(cw * .2, chh * .56, fs(3), a); psTree(cw * .5, chh * .64, fs(2.6), a); psTree(cw * .8, chh * .72, fs(3), a);
  const eggs = ramp(P, at('battir', .3), at('battir', .9));
  for (let i = 0; i < 5; i++) dot(cw * (.3 + i * .1), chh * .42, fs(1.3), [TERRA, SKYBLUE, SAND, RED, OLIVE][i], a * eggs);
  psHouse(cw * .78, chh * .3, cw * .16, chh * .14, a);
  text('FARMING · JERUSALEM MARKETS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: PALE, a });
  chip('BATTIR, 1960', fs(3), fs(4.5), { size: 3, a });
}
function sPolio(P) {
  const a = win(P, at('polio', 0), at('polio', .25), at('excellent', 0), at('excellent', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psHouse(cw * .38, chh * .3, cw * .24, chh * .22, a);
  text('+', cw * .5, chh * .44, { size: 5, align: 'center', fill: RED, a });
  const fall = ramp(P, at('polio', .25), at('polio', .9));
  psFigure(cw * .5, chh * (.62 + .16 * fall), fs(2.2), PALE, a);
  psBox(cw * .5 + fs(1), chh * (.62 + .16 * fall) - fs(1), fs(.7), fs(3.4), STONE, a * fall);
  ring(cw * .5, chh * .5, fs(8), RED, 2, a * fall * .7);
  text('VACCINE · FEVER · BRACE AT FOUR', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('AGE TWO AND A HALF', fs(3), fs(4.5), { size: 3, a });
}
function sExcellent(P) {
  const a = win(P, at('excellent', 0), at('excellent', .25), at('amman', 0), at('amman', .25)); if (a <= 0) return;
  psBg('#24303e', DEEP);
  const paper = ramp(P, at('excellent', .15), at('excellent', .8));
  psBox(cw * .3, chh * .26, cw * .4, chh * .46, PALE, a * paper);
  psCheck(cw * .5, chh * .42, fs(3.2), OLIVE, a * paper);
  text('EXCELLENT', cw * .5, chh * .6, { size: 3.2, align: 'center', fill: DEEP, a: a * paper });
  psFigure(cw * .5, chh * .9, fs(2.2), TERRA, a);
  text('THE FIRST TASTE OF SUCCESS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  chip('FIFTH GRADE', fs(3), fs(4.5), { size: 3, a });
}
function sAmman(P) {
  const a = win(P, at('amman', 0), at('amman', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psBox(cw * .12, chh * .28, cw * .76, chh * .36, '#232f3d', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(cw * .12, chh * .28, cw * .76, chh * .36); ctx.globalAlpha = 1;
  const fill = ramp(P, at('amman', .2), at('amman', .9));
  const r = rng(7);
  for (let i = 0; i < 18; i++) dot(cw * (.18 + r() * .64), chh * (.36 + r() * .2), fs(1), i % 3 ? PALE : TERRA, a * fill);
  psFigure(cw * .5, chh * .82, fs(2.4), SAND, a);
  text('ECONOMICS · UNIVERSITY OF JORDAN', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('MAHMOUD DARWISH READS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: SAND, a });
  chip('AMMAN', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  psBg('#1c2530', DEEP);
  psBox(cw * .1, chh * .3, cw * .34, chh * .34, '#232f3d', a);
  text('NO', cw * .27, chh * .44, { size: 3.4, align: 'center', fill: RED, a });
  text('JOB', cw * .27, chh * .54, { size: 3.4, align: 'center', fill: RED, a });
  const help = ramp(P, at('return', .3), at('return', .9));
  psFigure(cw * .62, chh * .72, fs(2.6), TERRA, a);
  psFigure(cw * .74, chh * .74, fs(1.8), PALE, a * help);
  psArrow(cw * .56, chh * .5, cw * (.56 + .14 * help), chh * .5, OLIVE, a, 3);
  text('HOME 1984 · DEPRESSION', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('REHABILITATION WORK', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: OLIVE, a });
  chip('USEFUL AT LAST', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('ghirass', 0), at('ghirass', .25)); if (a <= 0) return;
  psBg('#2a2026', DEEP);
  psBox(cw * .1, chh * .62, cw * .3, chh * .14, SKYBLUE, a);
  dot(cw * .16, chh * .78, fs(1.6), DEEP, a); dot(cw * .34, chh * .78, fs(1.6), DEEP, a);
  const r = rng(11);
  for (let i = 0; i < 10; i++) dot(cw * (.45 + r() * .45), chh * (.7 + r() * .12), fs(.9), STONE, a);
  dot(cw * .68, chh * .62, fs(2.2), RED, a * .9); dot(cw * .68, chh * .56, fs(1.4), TERRA, a * .9);
  dot(cw * .84, chh * .64, fs(1.8), RED, a * .9);
  text('DECEMBER 6, 1987', cw / 2, chh * .24, { size: 3.1, align: 'center', fill: PALE, a });
  text('STONES · BURNING TIRES', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('FIRST INTIFADA', fs(3), fs(4.5), { size: 3, a });
}
function sGhirass(P) {
  const a = win(P, at('ghirass', 0), at('ghirass', .25), at('newcastle', 0), at('newcastle', .25)); if (a <= 0) return;
  psBg('#3d4a35', DEEP);
  psHouse(cw * .3, chh * .34, cw * .4, chh * .3, a);
  const open = ramp(P, at('ghirass', .2), at('ghirass', .9));
  for (let i = 0; i < 5; i++) psFigure(cw * (.2 + i * .15), chh * .82, fs(1.8), [TERRA, PALE, SKYBLUE, OLIVE, SAND][i], a * open);
  psBox(cw * .82, chh * .34, cw * .1, chh * .3, '#5a4a38', a);
  psBox(cw * .84, chh * .44, cw * .06, chh * .1, TERRA, a * open);
  text('THINKERS BEFORE FIGHTERS', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('SAFE TO PLAY · 1994', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SAND, a });
  chip('GHIRASS OPENS', fs(3), fs(4.5), { size: 3, a });
}
function sNewcastle(P) {
  const a = win(P, at('newcastle', 0), at('newcastle', .25), at('checkpoint', 0), at('checkpoint', .25)); if (a <= 0) return;
  psBg('#24303e', DEEP);
  psBox(cw * .08, chh * .3, cw * .3, chh * .34, '#232f3d', a);
  text('NEWCASTLE', cw * .23, chh * .44, { size: 2.4, align: 'center', fill: SKYBLUE, a });
  text('1994–95', cw * .23, chh * .53, { size: 2.4, align: 'center', fill: PALE, a });
  const call = ramp(P, at('newcastle', .2), at('newcastle', .9));
  psArrow(cw * .42, chh * .47, cw * (.42 + .36 * call), chh * .47, TERRA, a, 3);
  psHouse(cw * .8, chh * .38, cw * .14, chh * .16, a * call);
  psFigure(cw * .23, chh * .82, fs(2.4), PALE, a);
  text('HOMESICK · PHONING HOME', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: PALE, a });
  chip('SCHOLARSHIP TO ENGLAND', fs(3), fs(4.5), { size: 3, a });
}
function sCheckpoint(P) {
  const a = win(P, at('checkpoint', 0), at('checkpoint', .25), at('jerusalem', 0), at('jerusalem', .25)); if (a <= 0) return;
  psBg('#141c26', DEEP);
  psWall(cw * .08, chh * .5, cw * .84, fs(2), a);
  ring(cw * .5, chh * .3, fs(5), PALE, 2.5, a);
  text('4–7', cw * .5, chh * .33, { size: 2.8, align: 'center', fill: PALE, a });
  for (let i = 0; i < 7; i++) psFigure(cw * (.16 + i * .11), chh * .84, fs(1.9), i === 3 ? TERRA : PALE, a);
  psFigure(cw * .5, chh * .46, fs(1.5), RED, a);
  text('HUNDREDS WAITING · TWO MILES HOME', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: SAND, a });
  chip('SECOND INTIFADA', fs(3), fs(4.5), { size: 3, a });
}
function sJerusalem(P) {
  const a = win(P, at('jerusalem', 0), at('jerusalem', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psBox(cw * .28, chh * .24, cw * .44, chh * .4, PALE, a);
  psDome(cw * .5, chh * .44, fs(3.2), a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .28, chh * .24, cw * .44, chh * .4); ctx.globalAlpha = 1;
  const far = ramp(P, at('jerusalem', .3), at('jerusalem', .9));
  psWall(cw * .08, chh * .7, cw * .84, fs(1.6), a * far);
  psFigure(cw * .3, chh * .88, fs(1.9), PALE, a); psFigure(cw * .42, chh * .88, fs(1.9), TERRA, a); psFigure(cw * .54, chh * .88, fs(1.9), SKYBLUE, a);
  text('KNOWN ONLY FROM PHOTOS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  chip('JERUSALEM, UNSEEN', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('future', 0), at('future', .25)); if (a <= 0) return;
  psBg('#1a2432', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .4); ctx.lineTo(cw * .9, chh * .4); ctx.moveTo(cw * .1, chh * .68); ctx.lineTo(cw * .9, chh * .68); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) psBox(cw * (.16 + i * .13), chh * .4, fs(.8), chh * .28, STONE, a * .6);
  const ride = ramp(P, at('gaza', .2), at('gaza', .9));
  psBox(cw * (.12 + .6 * ride), chh * .58, fs(3), fs(1), TERRA, a);
  psFigure(cw * (.14 + .6 * ride), chh * .58, fs(1.7), PALE, a);
  psBox(cw * .6, chh * .24, cw * .3, chh * .1, PALE, a);
  text('OTHERS', cw * .75, chh * .31, { size: 2.7, align: 'center', fill: DEEP, a });
  text('HEBRON · EREZ · ONE-NIGHT PERMIT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE 2011 JOURNEY TO GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sFuture(P) {
  const a = ramp(P, at('future', 0), at('future', .3)); if (a <= 0) return;
  psBg('#3d4a35', '#0d1512');
  const grow = ramp(P, at('future', .15), at('future', .9));
  psTree(cw * .3, chh * .82, fs(2 + 2 * grow), a);
  psTree(cw * .5, chh * .82, fs(2.4 + 2.4 * grow), a);
  psTree(cw * .7, chh * .82, fs(2 + 2 * grow), a);
  psFigure(cw * .5, chh * .84, fs(2.4), TERRA, a);
  text('EDUCATION REBUILDS A NATION', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('LIFE DESERVES TO BE LIVED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SAND, a });
}

scrollStory(P => {
  sCenter(P); sBattir(P); sPolio(P); sExcellent(P); sAmman(P); sReturn(P);
  sIntifada(P); sGhirass(P); sNewcastle(P); sCheckpoint(P); sJerusalem(P); sGaza(P); sFuture(P);
  paperTop(.6);
});
