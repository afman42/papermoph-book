/* story.js — The Punishment of Gaza, "11. Wanted: Israeli Journalists in Gaza": one scene per step, drawn from P alone. */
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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sKindergarten(P) {
  const a = win(P, at('kindergarten', 0), at('kindergarten', .25), at('closure', 0), at('closure', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  pgHouse(cw * .16, chh * .48, cw * .3, chh * .3, PALE, a);
  pgBox(cw * .52, chh * .62, cw * .2, chh * .14, SKYBLUE, a);
  dot(cw * .56, chh * .78, fs(1.4), DEEP, a); dot(cw * .68, chh * .78, fs(1.4), DEEP, a);
  pgTree(cw * .84, chh * .82, fs(4), OLIVE, a);
  const gone = ramp(P, at('kindergarten', .4), at('kindergarten', .9));
  pgFigure(cw * .3, chh * .84, fs(2.2), TERRA, a * (1 - gone * .75));
  text('BEIT LAHIA · THE INDIRA GANDHI KINDERGARTEN', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('A TEACHER KILLED BEFORE HER CHILDREN', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LAST TRIP IN', fs(3), fs(4.5), { size: 3, a });
}
function sClosure(P) {
  const a = win(P, at('closure', 0), at('closure', .25), at('exception', 0), at('exception', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgBox(cw * .42, chh * .3, cw * .16, chh * .5, STONE, a);
  pgBox(cw * .58, chh * .3, cw * .16, chh * .5, STONE, a);
  const chain = ramp(P, at('closure', .25), at('closure', .8));
  pgLine(cw * .42, chh * .5, cw * .74, chh * .5, DEEP, a * chain, 4);
  ring(cw * .58, chh * .5, fs(1.6), DEEP, 3, a * chain);
  const places = ['SYRIA', 'IRAQ', 'SINAI', 'WEST BANK'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('closure', .2 + i * .1), at('closure', .38 + i * .1)); if (t <= 0) continue;
    text(places[i] + ' ✓', cw * .2, chh * (.4 + i * .1), { size: 2.5, align: 'center', fill: OLIVE, a: a * t });
  }
  text('GAZA ✗', cw * .58, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  text('CLOSED FOR NEARLY A YEAR', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('THE EREZ GATE', fs(3), fs(4.5), { size: 3, a });
}
function sException(P) {
  const a = win(P, at('exception', 0), at('exception', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  pgBox(cw * .22, chh * .52, cw * .34, chh * .18, '#4a5058', a);
  dot(cw * .3, chh * .72, fs(1.8), DEEP, a); dot(cw * .5, chh * .72, fs(1.8), DEEP, a);
  pgBox(cw * .6, chh * .42, cw * .12, chh * .12, PALE, a);
  pgLine(cw * .72, chh * .48, cw * .8, chh * .44, PALE, a, 3);
  const beam = ramp(P, at('exception', .3), at('exception', .8));
  ctx.globalAlpha = a * beam * .35; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(cw * .8, chh * .44); ctx.lineTo(cw * .98, chh * .3); ctx.lineTo(cw * .98, chh * .58); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('EMBEDDED WITH THE FORCES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE ONLY LENS STILL LET IN', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE EXCEPTION', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('surrender', 0), at('surrender', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('silence', .15 + i * .12), at('silence', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .18);
    pgLine(x, chh * .86, x + fs(1.5), chh * .6, '#8a6f4d', a * t, 3);
    pgBox(x - fs(2.6), chh * .42, fs(5.2), fs(3.6), '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x - fs(2.6), chh * .42, fs(5.2), fs(3.6)); ctx.globalAlpha = 1;
  }
  text('NO PROTEST', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('HOW LONG WILL THIS CONTINUE?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SILENCE', fs(3), fs(4.5), { size: 3, a });
}
function sSurrender(P) {
  const a = win(P, at('surrender', 0), at('surrender', .25), at('technician', 0), at('technician', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .2, chh * .56, cw * .5, chh * .08, '#8a6f4d', a);
  pgLine(cw * .36, chh * .56, cw * .36, chh * .4, DEEP, a, 3);
  dot(cw * .36, chh * .38, fs(1.5), DEEP, a);
  const off = ramp(P, at('surrender', .3), at('surrender', .7));
  pgLine(cw * .33, chh * .35, cw * .39, chh * .41, RED, a * off, 3);
  pgLine(cw * .39, chh * .35, cw * .33, chh * .41, RED, a * off, 3);
  pgBox(cw * .52, chh * .44, cw * .14, chh * .1, '#ffffff', a);
  text('"JUST BACK FROM GAZA"', cw * .59, chh * .5, { size: 2, align: 'center', fill: '#3a3a32', a });
  text('THE MICROPHONE SWITCHED OFF', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SURRENDER, NOT PROTEST', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE NEWS DESK', fs(3), fs(4.5), { size: 3, a });
}
function sTechnician(P) {
  const a = win(P, at('technician', 0), at('technician', .25), at('foreign', 0), at('foreign', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  const tx = cw * .5;
  pgLine(tx - cw * .08, chh * .88, tx, chh * .28, STONE, a, 3);
  pgLine(tx + cw * .08, chh * .88, tx, chh * .28, STONE, a, 3);
  pgLine(tx - cw * .12, chh * .3, tx + cw * .12, chh * .3, STONE, a, 3);
  for (let i = 0; i < 4; i++) pgLine(tx - cw * (.07 - i * .012), chh * (.78 - i * .12), tx + cw * (.07 - i * .012), chh * (.78 - i * .12), STONE, a, 2);
  const climb = ramp(P, at('technician', .2), at('technician', .85));
  pgFigure(tx, chh * (.84 - .4 * climb), fs(2), TERRA, a);
  text('DANGEROUS, BUT NECESSARY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO ONE STOPS THE TECHNICIAN', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE TECHNICIAN', fs(3), fs(4.5), { size: 3, a });
}
function sForeign(P) {
  const a = win(P, at('foreign', 0), at('foreign', .25), at('deserve', 0), at('deserve', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .46, chh * .26, cw * .08, chh * .56, STONE, a);
  const pass = ramp(P, at('foreign', .2), at('foreign', .7));
  pgBox(cw * (.2 + .34 * pass), chh * .4, cw * .1, chh * .12, SKYBLUE, a);
  text('PRESS', cw * (.25 + .34 * pass), chh * .475, { size: 2, align: 'center', fill: PALE, a });
  pgBox(cw * .2, chh * .62, cw * .1, chh * .12, TERRA, a);
  text('PRESS', cw * .25, chh * .695, { size: 2, align: 'center', fill: PALE, a });
  pgLine(cw * .33, chh * .62, cw * .33, chh * .74, RED, a, 4);
  text('FOREIGN CARDS PASS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE ISRAELI CARD TURNED BACK', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AT THE GATE', fs(3), fs(4.5), { size: 3, a });
}
function sDeserve(P) {
  const a = win(P, at('deserve', 0), at('deserve', .25), at('safety', 0), at('safety', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .24, chh * .24, cw * .52, chh * .56, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .24, cw * .52, chh * .56); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) pgBox(cw * .28, chh * (.3 + i * .06), cw * .44, fs(.7), STONE, a * .6);
  const blank = ramp(P, at('deserve', .3), at('deserve', .8));
  pgBox(cw * .28, chh * .62, cw * .44, chh * .13, SAND, a * blank);
  text('GAZA', cw * .5, chh * .7, { size: 2.6, align: 'center', fill: RED, a: a * blank });
  text('ISRAELI READERS DESERVE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ISRAELI JOURNALISM', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE BLANK SPACE', fs(3), fs(4.5), { size: 3, a });
}
function sSafety(P) {
  const a = win(P, at('safety', 0), at('safety', .25), at('absence', 0), at('absence', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHouse(cw * .14, chh * .52, cw * .18, chh * .22, PALE, a);
  pgHouse(cw * .38, chh * .52, cw * .18, chh * .22, PALE, a);
  pgTree(cw * .68, chh * .8, fs(4), OLIVE, a);
  pgFigure(cw * .3, chh * .84, fs(2), OLIVE, a); pgFigure(cw * .8, chh * .84, fs(2), TERRA, a);
  text('?', cw * .5, chh * .34, { size: 5, align: 'center', fill: RED, a });
  text('SAFER NOW THAN A YEAR AGO?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"I WAIVE THIS RIGHT"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE SAFETY CLAIM', fs(3), fs(4.5), { size: 3, a });
}
function sAbsence(P) {
  const a = ramp(P, at('absence', 0), at('absence', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4149'; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .24); ctx.lineTo(cw * .6, chh * .3); ctx.lineTo(cw * .56, chh * .78); ctx.lineTo(cw * .4, chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const fade = ramp(P, at('absence', .3), at('absence', .9));
  text('NO CAMERA', cw * .24, chh * .44, { size: 2.5, align: 'center', fill: PALE, a: a * fade });
  text('NO NOTEBOOK', cw * .78, chh * .44, { size: 2.5, align: 'center', fill: PALE, a: a * fade });
  text('NO WITNESS', cw * .5, chh * .88, { size: 2.5, align: 'center', fill: PALE, a: a * fade });
  text('HOW WILL WE KNOW', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text("IF WE'RE NOT THERE?", cw / 2, chh * .96, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE ABSENCE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sKindergarten(P); sClosure(P); sException(P); sSilence(P); sSurrender(P);
  sTechnician(P); sForeign(P); sDeserve(P); sSafety(P); sAbsence(P);
  paperTop(.6);
});
