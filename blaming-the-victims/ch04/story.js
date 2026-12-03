/* story.js — Blaming the Victims, chapter 3 "Broadcasts": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvHouse(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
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
  bvBox(x + w * .06, y + h * .06, w * .88, h * .88, '#ffffff', a * .9);
  for (let i = 0; i < 4; i++) bvLine(x + w * .14, y + h * (.2 + i * .18), x + w * .86, y + h * (.2 + i * .18), STONE, a * .8, 1.6);
}
function bvRadio(x, y, s, col, a) {
  bvBox(x - s * 2, y - s * 1.2, s * 4, s * 2.4, col, a);
  bvBox(x - s * 1.8, y - s, s * 2.2, s * 1.2, SKYBLUE, a * .85);
  dot(x + s * 1.1, y - s * .45, s * .4, PALE, a); dot(x + s * 1.1, y + s * .45, s * .4, PALE, a);
  bvLine(x + s * 1.8, y - s * 1.2, x + s * 3.2, y - s * 3.4, DEEP, a, 2);
  dot(x + s * 3.2, y - s * 3.4, s * .28, RED, a);
}

function sClaim(P) {
  const a = win(P, at('claim', 0), at('claim', .25), at('morris', 0), at('morris', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const wave = ramp(P, at('claim', .2), at('claim', .9));
  bvRadio(cw * .5, chh * .48, fs(3), TERRA, a);
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .48, fs(5 + i * 3.5 + wave * 2), SKYBLUE, 2, a * (.8 - i * .22));
  for (let i = 0; i < 5; i++) bvFigure(cw * (.14 + i * .18), chh * .9, fs(1.8), PALE, a * .85);
  text('"THE BROADCASTS"', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE OFFICIAL CLAIM · 1953', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THEY RAN ON ORDERS', fs(3), fs(4.5), { size: 3, a });
}
function sMorris(P) {
  const a = win(P, at('morris', 0), at('morris', .25), at('report', 0), at('report', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBook(cw * .36, chh * .3, cw * .28, chh * .36, TERRA, a);
  bvFigure(cw * .24, chh * .8, fs(2.4), TERRA, a);
  const seal = ramp(P, at('morris', .3), at('morris', .8));
  ring(cw * .72, chh * .42, fs(3.4), RED, 3, a * seal);
  text('IDF', cw * .72, chh * .44, { size: 2.6, align: 'center', fill: RED, a: a * seal });
  text('BENNY MORRIS · JANUARY 1986', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE INTELLIGENCE REPORT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AN ISRAELI SOURCE', fs(3), fs(4.5), { size: 3, a });
}
function sReport(P) {
  const a = win(P, at('report', 0), at('report', .25), at('causes', 0), at('causes', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const causes = [['1 · DIRECT OPERATIONS', TERRA], ['2 · THEIR EFFECT', STONE], ['3 · THE DISSIDENTS', OLIVE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('report', .2 + i * .15), at('report', .38 + i * .15)); if (t <= 0) continue;
    const y = chh * (.34 + i * .17);
    bvBox(cw * .2, y, cw * .6 * t, chh * .1, causes[i][1], a * t * .75);
    text(causes[i][0], cw * .5, y + chh * .068, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THE CAUSES, RANKED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHISPERING · EXPULSION ORDERS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('1/12/1947 – 1/6/1948', fs(3), fs(4.5), { size: 3, a });
}
function sCauses(P) {
  const a = win(P, at('causes', 0), at('causes', .25), at('curb', 0), at('curb', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvHill(cw * .25, chh * .62, cw * .6, chh * .14, STONE, a * .55);
  bvHill(cw * .78, chh * .62, cw * .55, chh * .11, STONE, a * .45);
  const rows = [['55%', TERRA, .55], ['15%', OLIVE, .15], ['72%', RED, .72]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('causes', .2 + i * .12), at('causes', .45 + i * .12)); if (t <= 0) continue;
    const y = chh * (.38 + i * .14);
    bvBox(cw * .16, y, cw * .68 * rows[i][2] * t, chh * .07, rows[i][1], a * t);
    text(rows[i][0], cw * .2 + cw * .68 * rows[i][2] * t, y + chh * .05, { size: 2.6, fill: '#3a3a32', a: a * t });
  }
  text('391,000 PEOPLE STUDIED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EXPELLED BY MILITARY FORCE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE NUMBERS', fs(3), fs(4.5), { size: 3, a });
}
function sCurb(P) {
  const a = win(P, at('curb', 0), at('curb', .25), at('childers', 0), at('childers', .25)); if (a <= 0) return;
  bvBg('#dfe8ee', SAND);
  bvRadio(cw * .5, chh * .42, fs(2.6), OLIVE, a);
  const stay = ramp(P, at('curb', .25), at('curb', .8));
  for (let i = 0; i < 4; i++) bvHouse(cw * (.12 + i * .2), chh * .66, cw * .14, chh * .13 * (0.5 + 0.5 * stay), PALE, a);
  bvLine(cw * .38, chh * .56, cw * .62, chh * .56, OLIVE, a * stay, 4);
  text('NO ORDER TO LEAVE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ARAB LEADERS SAID: STAY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('CURBING THE FLIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sChilders(P) {
  const a = win(P, at('childers', 0), at('childers', .25), at('proof', 0), at('proof', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvFigure(cw * .3, chh * .82, fs(2.6), TERRA, a);
  bvBook(cw * .52, chh * .36, cw * .3, chh * .34, STONE, a);
  const wait = ramp(P, at('childers', .3), at('childers', .85));
  ring(cw * .67, chh * .53, fs(2 + 3 * wait), SKYBLUE, 2, a * .7 * (1 - wait * .5));
  text('?', cw * .67, chh * .56, { size: 5, align: 'center', fill: RED, a });
  text('ERSKINE CHILDERS · 1961', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHERE ARE THE DOCUMENTS?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SPECTATOR', fs(3), fs(4.5), { size: 3, a });
}
function sProof(P) {
  const a = win(P, at('proof', 0), at('proof', .25), at('bbc', 0), at('bbc', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .16, chh * .38, cw * .22, chh * .3, TERRA, a);
  bvLine(cw * .38, chh * .5, cw * .58, chh * .5, STONE, a, 2);
  bvBook(cw * .6, chh * .38, cw * .22, chh * .3, STONE, a);
  const trace = ramp(P, at('proof', .3), at('proof', .8));
  bvLine(cw * .6, chh * .44, cw * .82, chh * .44, RED, a * trace, 3);
  text('HIS OWN PAMPHLET', cw * .27, chh * .82, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('CYPRUS · UNCORROBORATED', cw * .71, chh * .82, { size: 2.4, align: 'center', fill: RED, a });
  text('"EVIDENCE? WHAT MORE DO YOU WANT?"', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  chip('THE PROOF TRACED', fs(3), fs(4.5), { size: 3, a });
}
function sBbc(P) {
  const a = win(P, at('bbc', 0), at('bbc', .25), at('kimche', 0), at('kimche', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  bvRadio(cw * .5, chh * .4, fs(2.8), SKYBLUE, a);
  const scan = ramp(P, at('bbc', .2), at('bbc', .9));
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('bbc', .2 + i * .08), at('bbc', .35 + i * .08)); if (t <= 0) continue;
    bvLine(cw * (.18 + i * .09), chh * .74, cw * (.18 + i * .09), chh * (.74 - .16 * t * scan), SKYBLUE, a * t, 3);
  }
  text('NOT A SINGLE ORDER', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('APPEALS TO STAY PUT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('BBC · BRITISH MUSEUM', fs(3), fs(4.5), { size: 3, a });
}
function sKimche(P) {
  const a = win(P, at('kimche', 0), at('kimche', .25), at('haifa', 0), at('haifa', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const pile = ramp(P, at('kimche', .2), at('kimche', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('kimche', .2 + i * .12), at('kimche', .4 + i * .12)); if (t <= 0) continue;
    bvBox(cw * (.3 + (i % 2) * .06), chh * (.66 - i * .1 * pile), cw * .4, chh * .09, i % 2 ? '#ffffff' : STONE, a * t);
  }
  bvFigure(cw * .18, chh * .84, fs(2.3), TERRA, a);
  text('JON KIMCHE REPLIES', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A "MOUNTAIN" OF EVIDENCE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('2 JUNE 1961', fs(3), fs(4.5), { size: 3, a });
}
function sHaifa(P) {
  const a = win(P, at('haifa', 0), at('haifa', .25), at('atiyah', 0), at('atiyah', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvFigure(cw * .3, chh * .8, fs(2.8), TERRA, a);
  dot(cw * .27, chh * .56, fs(.5), SKYBLUE, a); dot(cw * .33, chh * .56, fs(.5), SKYBLUE, a);
  const van = ramp(P, at('haifa', .25), at('haifa', .8));
  const vx = cw * (.55 + .12 * van), vy = chh * .56;
  bvBox(vx, vy, cw * .2, chh * .14, TERRA, a); bvBox(vx + cw * .2, vy + chh * .05, cw * .08, chh * .09, TERRA, a);
  dot(vx + cw * .05, vy + chh * .15, fs(1.4), DEEP, a); dot(vx + cw * .22, vy + chh * .15, fs(1.4), DEEP, a);
  ring(vx + cw * .1, vy - fs(2), fs(1.2), SKYBLUE, 2, a * van); ring(vx + cw * .1, vy - fs(2), fs(2.4), SKYBLUE, 2, a * van * .6);
  text('HAIFA · THE MAYOR WEPT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"ESCORT" TO ARAB TERRITORY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PLEASE STAY · OR ELSE', fs(3), fs(4.5), { size: 3, a });
}
function sAtiyah(P) {
  const a = win(P, at('atiyah', 0), at('atiyah', .25), at('retreat', 0), at('retreat', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .3, chh * .3, cw * .4, chh * .4, TERRA, a);
  const next = ramp(P, at('atiyah', .3), at('atiyah', .8));
  bvLine(cw * .36, chh * .58, cw * (.36 + .28 * next), chh * .58, RED, a * next, 4);
  bvFigure(cw * .82, chh * .84, fs(2.2), OLIVE, a);
  text('ATIYAH: THE NEXT SENTENCE', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('TERRORISM AND EVICTION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('QUOTED OUT OF CONTEXT', fs(3), fs(4.5), { size: 3, a });
}
function sRetreat(P) {
  const a = win(P, at('retreat', 0), at('retreat', .25), at('again', 0), at('again', .25)); if (a <= 0) return;
  bvBg('#d9d3c4', SAND);
  const shrink = ramp(P, at('retreat', .25), at('retreat', .85));
  bvHill(cw * .5, chh * .68, cw * .7, chh * .3 * (1 - shrink * .65), STONE, a * .8);
  bvFigure(cw * .5, chh * .86, fs(2.3), TERRA, a);
  text('MOUNTAIN → WEALTH → MIXED-UP', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE WHOLE ISSUE CONCEDED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('JUNE – AUGUST 1961', fs(3), fs(4.5), { size: 3, a });
}
function sAgain(P) {
  const a = ramp(P, at('again', 0), at('again', .3)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const rise = ramp(P, at('again', .2), at('again', .9));
  bvRadio(cw * .5, chh * .46, fs(2.8), TERRA, a);
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .46, fs(5 + i * 3.5 + rise * 3), SKYBLUE, 2, a * (.75 - i * .2));
  text('1981 · KATZ · CAMERA 1987', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('STILL NO EVIDENCE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: SKYBLUE, a });
}

scrollStory(P => {
  sClaim(P); sMorris(P); sReport(P); sCauses(P); sCurb(P); sChilders(P);
  sProof(P); sBbc(P); sKimche(P); sHaifa(P); sAtiyah(P); sRetreat(P); sAgain(P);
  paperTop(.6);
});
