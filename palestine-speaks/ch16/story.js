/* story.js — Palestine Speaks, Kifah Qatash: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) { ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; }
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - fs(.6), y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w + fs(.6), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .45, w * .24, h * .55, DEEP, a * .85);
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
function psCup(x, y, s, a) {
  psBox(x - s, y, s * 2, s * 1.2, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(x + s * 1.25, y + s * .6, s * .45, -1.2, 1.2); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.strokeStyle = SAND; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(x - s * .4, y - fs(.6)); ctx.quadraticCurveTo(x - s * .2, y - fs(1.6), x - s * .5, y - fs(2.4));
  ctx.moveTo(x + s * .3, y - fs(.6)); ctx.quadraticCurveTo(x + s * .5, y - fs(1.6), x + s * .2, y - fs(2.4)); ctx.stroke(); ctx.globalAlpha = 1;
}
function psOlive(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 2.4, s * 1.1, OLIVE, a * .9); dot(x - s * .8, y - s * 2, s * .7, OLIVE, a * .8); dot(x + s * .8, y - s * 2, s * .7, OLIVE, a * .8);
}
function psBars(x, y, w, h, n, a) {
  psBox(x, y, w, h, '#1c2530', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5;
  for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(x + (w / n) * i, y); ctx.lineTo(x + (w / n) * i, y + h); ctx.stroke(); }
  ctx.globalAlpha = 1;
}

function sCoffee(P) {
  const a = win(P, at('coffee', 0), at('coffee', .25), at('yazur', 0), at('yazur', .25)); if (a <= 0) return;
  psBg('#2a2118', DEEP);
  psBox(cw * .14, chh * .62, cw * .72, chh * .14, '#4a3626', a);
  psBox(cw * .14, chh * .5, cw * .1, chh * .26, '#4a3626', a); psBox(cw * .76, chh * .5, cw * .1, chh * .26, '#4a3626', a);
  psFigure(cw * .34, chh * .62, fs(2.6), TERRA, a); psFigure(cw * .66, chh * .62, fs(2.6), OLIVE, a);
  const pour = ramp(P, at('coffee', .25), at('coffee', .85));
  psCup(cw * .44, chh * .68, fs(1.6), a * pour); psCup(cw * .56, chh * .68, fs(1.6), a * pour);
  text('TWO SISTERS', cw * .5, chh * .28, { size: 3, align: 'center', fill: PALE, a });
  text('RAMALLAH · LATE EVENING', cw * .5, chh * .88, { size: 2.6, align: 'center', fill: SAND, a });
  chip('BLACK COFFEE, CUP AFTER CUP', fs(3), fs(4.5), { size: 3, a });
}
function sYazur(P) {
  const a = win(P, at('yazur', 0), at('yazur', .25), at('window', 0), at('window', .25)); if (a <= 0) return;
  psBg('#3a3a2e', '#1c2018');
  const t = ramp(P, at('yazur', .2), at('yazur', .9));
  psHouse(cw * .1, chh * .55, cw * .22, chh * .22, PALE, a);
  psHouse(cw * .36, chh * .6, cw * .18, chh * .17, SAND, a * t);
  psOlive(cw * .62, chh * .78, fs(2.4), a);
  psBox(cw * .7, chh * .5, cw * .2, chh * .28, STONE, a * t);
  psBox(cw * .74, chh * .38, cw * .04, chh * .14, STONE, a * t); psBox(cw * .82, chh * .38, cw * .04, chh * .14, STONE, a * t);
  text('AL-BIREH', cw * .21, chh * .88, { size: 2.6, align: 'center', fill: PALE, a });
  text('YAZUR — NOW FACTORIES', cw * .8, chh * .88, { size: 2.4, align: 'center', fill: SAND, a: a * t });
  chip('REFUGEE FAMILY · 1948', fs(3), fs(4.5), { size: 3, a });
}
function sWindow(P) {
  const a = win(P, at('window', 0), at('window', .25), at('bucket', 0), at('bucket', .25)); if (a <= 0) return;
  psBg('#101820', DEEP);
  psBox(cw * .2, chh * .22, cw * .6, chh * .56, '#0d141d', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 3; ctx.strokeRect(cw * .2, chh * .22, cw * .6, chh * .56);
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .22); ctx.lineTo(cw * .5, chh * .78); ctx.moveTo(cw * .2, chh * .5); ctx.lineTo(cw * .8, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  const t = ramp(P, at('window', .3), at('window', .9));
  psFigure(cw * .38, chh * .72, fs(1.9), SKYBLUE, a * t); psFigure(cw * .6, chh * .72, fs(1.9), RED, a * t);
  dot(cw * .68, chh * .34, fs(.9), PALE, a * t);
  text('FIRST INTIFADA', cw * .5, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('CURFEW · NIGHT RAIDS', cw * .5, chh * .9, { size: 2.6, align: 'center', fill: SAND, a });
  chip("I'D WATCH THROUGH THE WINDOW", fs(3), fs(4.5), { size: 3, a });
}
function sBucket(P) {
  const a = win(P, at('bucket', 0), at('bucket', .25), at('hazem', 0), at('hazem', .25)); if (a <= 0) return;
  psBg('#2e2a20', '#171a14');
  psBox(cw * .12, chh * .3, cw * .76, chh * .5, '#3a3428', a);
  psFigure(cw * .34, chh * .8, fs(2.8), TERRA, a);
  psFigure(cw * .66, chh * .8, fs(2.8), SKYBLUE, a);
  const splash = ramp(P, at('bucket', .25), at('bucket', .8));
  for (let i = 0; i < 7; i++) { const r = rng(11 + i)(); dot(cw * (.42 + i * .035), chh * (.42 + r * .18), fs(.7), SKYBLUE, a * splash); }
  psBox(cw * .4, chh * .34, cw * .08, chh * .09, STONE, a);
  text('AGE SIXTEEN', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('FOUR HOURS HANDCUFFED IN A JEEP', cw * .5, chh * .92, { size: 2.5, align: 'center', fill: SAND, a });
  chip('A BUCKET OF WATER', fs(3), fs(4.5), { size: 3, a });
}
function sHazem(P) {
  const a = win(P, at('hazem', 0), at('hazem', .25), at('lupus', 0), at('lupus', .25)); if (a <= 0) return;
  psBg('#33261c', '#1a1410');
  psHouse(cw * .06, chh * .48, cw * .2, chh * .3, SAND, a);
  const pull = ramp(P, at('hazem', .2), at('hazem', .9));
  psFigure(cw * .32, chh * .82, fs(2.7), TERRA, a);
  psFigure(lerp(cw * .58, cw * .42, pull), chh * .82, fs(2.7), OLIVE, a);
  psFigure(cw * .76, chh * .82, fs(2.7), SKYBLUE, a * (1 - pull * .6));
  psArrow(cw * .55, chh * .6, cw * .38, chh * .6, TERRA, a * pull, 3);
  text('WOMEN DRAGGED MEN BACK', cw * .5, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('MARRIED 1992 · MOAD · DUHA', cw * .5, chh * .92, { size: 2.5, align: 'center', fill: SAND, a });
  chip('SHE STEPPED IN FOR HAZEM', fs(3), fs(4.5), { size: 3, a });
}
function sLupus(P) {
  const a = win(P, at('lupus', 0), at('lupus', .25), at('prisoners', 0), at('prisoners', .25)); if (a <= 0) return;
  psBg('#1e2a36', DEEP);
  const t = ramp(P, at('lupus', .2), at('lupus', .9));
  psFigure(cw * .5, chh * .8, fs(3.4), PALE, a);
  dot(cw * .42, chh * .62, fs(1.2), RED, a * t); dot(cw * .58, chh * .62, fs(1.2), RED, a * t);
  dot(cw * .44, chh * .8, fs(1), SKYBLUE, a * t); dot(cw * .56, chh * .8, fs(1), SKYBLUE, a * t);
  ring(cw * .5, chh * .5, fs(7 + 2 * t), SKYBLUE, 2, a * .7);
  text('DIAGNOSED AT 26', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('PAIN · COLD · FAITH', cw * .5, chh * .92, { size: 2.6, align: 'center', fill: SKYBLUE, a });
  chip('LUPUS', fs(3), fs(4.5), { size: 3, a });
}
function sPrisoners(P) {
  const a = win(P, at('prisoners', 0), at('prisoners', .25), at('suspect', 0), at('suspect', .25)); if (a <= 0) return;
  psBg('#2a2e22', '#141a12');
  psHouse(cw * .08, chh * .5, cw * .18, chh * .28, SAND, a);
  psHouse(cw * .74, chh * .5, cw * .18, chh * .28, PALE, a);
  const t = ramp(P, at('prisoners', .2), at('prisoners', .9));
  psFigure(lerp(cw * .3, cw * .62, t), chh * .84, fs(2.6), TERRA, a);
  dot(cw * .5, chh * .36, fs(2.2), OLIVE, a * t);
  ctx.globalAlpha = a * t; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .36); ctx.lineTo(cw * .5, chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  text("PRISONERS' FAMILIES", cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THROUGH THE MOSQUE', cw * .5, chh * .92, { size: 2.6, align: 'center', fill: SAND, a });
  chip('VISITING, CHECKING, COMFORTING', fs(3), fs(4.5), { size: 3, a });
}
function sSuspect(P) {
  const a = win(P, at('suspect', 0), at('suspect', .25), at('arrest', 0), at('arrest', .25)); if (a <= 0) return;
  psBg('#141a22', '#0b0f16');
  psBox(cw * .18, chh * .3, cw * .64, chh * .42, '#1c2530', a);
  const t = ramp(P, at('suspect', .2), at('suspect', .9));
  const docs = ['PASSPORT', 'UNRWA CARD', 'BIRTH CERT.', 'MEDICAL FILE'];
  for (let i = 0; i < docs.length; i++) {
    const u = ramp(P, at('suspect', .2 + i * .12), at('suspect', .4 + i * .12)); if (u <= 0) continue;
    psBox(cw * .24, chh * (.36 + i * .09), cw * .5, chh * .06, '#2a3644', a * u);
    text(docs[i], cw * .5, chh * (.405 + i * .09), { size: 2.2, align: 'center', fill: PALE, a: a * u });
  }
  dot(cw * .82, chh * .26, fs(1.4), RED, a * t);
  text('RAID · APRIL 2008', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('DOCUMENTS TAKEN', cw * .5, chh * .88, { size: 2.6, align: 'center', fill: RED, a });
  chip('SHE BECAME A SUSPECT', fs(3), fs(4.5), { size: 3, a });
}
function sArrest(P) {
  const a = win(P, at('arrest', 0), at('arrest', .25), at('interrogation', 0), at('interrogation', .25)); if (a <= 0) return;
  psBg('#0e1420', DEEP);
  psHouse(cw * .3, chh * .38, cw * .4, chh * .42, '#2a3442', a);
  const t = ramp(P, at('arrest', .2), at('arrest', .9));
  for (let i = 0; i < 5; i++) psFigure(cw * (.14 + i * .18), chh * .86, fs(2.2), SKYBLUE, a * t);
  dot(cw * .5, chh * .3, fs(1.6), PALE, a);
  text('1 AUGUST 2010 · 1 A.M.', cw * .5, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('TWENTY SOLDIERS AT THE DOOR', cw * .5, chh * .94, { size: 2.5, align: 'center', fill: SAND, a });
  chip('GOING INTO THE UNKNOWN', fs(3), fs(4.5), { size: 3, a });
}
function sInterrogation(P) {
  const a = win(P, at('interrogation', 0), at('interrogation', .25), at('prison', 0), at('prison', .25)); if (a <= 0) return;
  psBg('#101820', '#080c12');
  psBox(cw * .22, chh * .62, cw * .56, chh * .06, STONE, a);
  psFigure(cw * .42, chh * .66, fs(2.7), PALE, a);
  psFigure(cw * .64, chh * .66, fs(2.7), SKYBLUE, a);
  const t = ramp(P, at('interrogation', .2), at('interrogation', .9));
  for (let i = 0; i < 4; i++) dot(cw * (.3 + i * .13), chh * (.3 + (i % 2) * .06), fs(.8), SKYBLUE, a * t);
  text('FOUR DAYS · THREE SHIFTS', cw * .5, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('COLD AIR · HANDS TIED · NO CHARGES', cw * .5, chh * .9, { size: 2.4, align: 'center', fill: RED, a });
  chip('AL-MUSKUBIYA, JERUSALEM', fs(3), fs(4.5), { size: 3, a });
}
function sPrison(P) {
  const a = win(P, at('prison', 0), at('prison', .25), at('release', 0), at('release', .25)); if (a <= 0) return;
  psBg('#141a22', '#0a0e14');
  psBars(cw * .12, chh * .28, cw * .76, chh * .44, 8, a);
  const walk = ramp(P, at('prison', .2), at('prison', .9));
  psFigure(lerp(cw * .2, cw * .8, walk), chh * .68, fs(2.4), TERRA, a);
  psFigure(cw * .35, chh * .68, fs(2.4), PALE, a * .8); psFigure(cw * .55, chh * .68, fs(2.4), SAND, a * .8);
  text('HASHARON PRISON', cw * .5, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THIRTY-FOOT YARD · FIFTY BOOKS', cw * .5, chh * .88, { size: 2.5, align: 'center', fill: SAND, a });
  chip('WE’D RACE TO WASH THE DISHES', fs(3), fs(4.5), { size: 3, a });
}
function sRelease(P) {
  const a = ramp(P, at('release', 0), at('release', .3)); if (a <= 0) return;
  psBg('#4a3a26', '#1e1a12');
  const t = ramp(P, at('release', .2), at('release', .9));
  dot(cw * .5, chh * .32, fs(5), '#e8b34b', a * t);
  psFigure(cw * .42, chh * .84, fs(3.2), TERRA, a);
  psFigure(cw * .6, chh * .84, fs(3.2), OLIVE, a);
  psOlive(cw * .18, chh * .84, fs(2.6), a); psOlive(cw * .84, chh * .84, fs(2.6), a);
  text('RELEASED · AUGUST 2011', cw * .5, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('TULKARM · REUNION WITH MOAD', cw * .5, chh * .92, { size: 2.6, align: 'center', fill: SAND, a });
  chip('I HAVE ALL THE POWER NOW', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sCoffee(P); sYazur(P); sWindow(P); sBucket(P); sHazem(P); sLupus(P);
  sPrisoners(P); sSuspect(P); sArrest(P); sInterrogation(P); sPrison(P); sRelease(P);
  paperTop(.6);
});
