/* story.js — The Punishment of Gaza, ch37 "They Told Me Daddy Died": one scene per step, drawn from P alone. */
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
function pgJeep(x, y, w, h, a) {
  pgBox(x, y, w, h, '#4a5058', a);
  pgBox(x + w * .6, y - h * .35, w * .3, h * .35, '#4a5058', a);
  dot(x + w * .18, y + h, fs(1.3), DEEP, a); dot(x + w * .82, y + h, fs(1.3), DEEP, a);
}
function pgDonkey(x, y, s, a) {
  pgBox(x - s * 1.1, y - s * .9, s * 2.2, s * .9, '#8a7a63', a);
  dot(x + s * 1.3, y - s * 1.15, s * .45, '#8a7a63', a);
  pgBox(x - s * .9, y, s * .25, s * .8, '#8a7a63', a); pgBox(x + s * .65, y, s * .25, s * .8, '#8a7a63', a);
}

function sWarcover(P) {
  const a = win(P, at('warcover', 0), at('warcover', .25), at('yasser', 0), at('yasser', .25)); if (a <= 0) return;
  pgBg('#2a1a14', DEEP);
  const smoke = ramp(P, at('warcover', .2), at('warcover', .85));
  for (let i = 0; i < 4; i++) dot(cw * (.2 + i * .18), chh * (.5 - .18 * smoke), fs(2 + i * .4), '#5a5148', a * .7);
  pgJeep(cw * .34, chh * .62, cw * .3, chh * .14, a);
  pgFigure(cw * .78, chh * .8, fs(2.2), PALE, a);
  pgLine(cw * .78, chh * .62, cw * .84, chh * .55, PALE, a, 3);
  text('UNDER COVER OF WAR', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('ANYTHING WAS PERMISSIBLE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('JANUARY 2009', fs(3), fs(4.5), { size: 3, a });
}
function sYasser(P) {
  const a = win(P, at('yasser', 0), at('yasser', .25), at('investigation', 0), at('investigation', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .42, chh * .8, fs(3), TERRA, a);
  const permit = ramp(P, at('yasser', .3), at('yasser', .7));
  pgBox(cw * .52, chh * .52, cw * .2 * permit, chh * .16 * permit, '#ffffff', a * permit);
  text('PERMIT', cw * .62, chh * .62, { size: 2.2, align: 'center', fill: OLIVE, a: a * permit });
  pgHouse(cw * .12, chh * .58, cw * .16, chh * .16, PALE, a);
  pgFigure(cw * .2, chh * .86, fs(1.6), OLIVE, a); pgFigure(cw * .26, chh * .88, fs(1.1), OLIVE, a);
  text('YASSER TEMEIZI · 35', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A PERMIT, A JOB, A FAMILY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LABORER', fs(3), fs(4.5), { size: 3, a });
}
function sInvestigation(P) {
  const a = win(P, at('investigation', 0), at('investigation', .25), at('family', 0), at('family', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const days = ramp(P, at('investigation', .2), at('investigation', .85));
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('investigation', .2 + i * .08), at('investigation', .32 + i * .08)); if (t <= 0) continue;
    pgBox(cw * (.14 + i * .11), chh * .44, cw * .08, chh * .16, '#ffffff', a * t);
    text('?', cw * (.18 + i * .11), chh * .56, { size: 2.6, align: 'center', fill: STONE, a: a * t });
  }
  text('SIX WEEKS ON', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO ONE QUESTIONED · NO ONE ARRESTED', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('AS USUAL', fs(3), fs(4.5), { size: 3, a });
}
function sFamily(P) {
  const a = win(P, at('family', 0), at('family', .25), at('grove', 0), at('grove', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHouse(cw * .3, chh * .5, cw * .3, chh * .24, PALE, a);
  pgFigure(cw * .42, chh * .86, fs(2), TERRA, a);
  pgFigure(cw * .52, chh * .86, fs(2), OLIVE, a);
  pgFigure(cw * .6, chh * .88, fs(1.3), OLIVE, a);
  pgFigure(cw * .66, chh * .9, fs(.9), OLIVE, a);
  text('IDNA, WEST OF HEBRON', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FIRAS 7 · HALA 2', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FAMILY', fs(3), fs(4.5), { size: 3, a });
}
function sGrove(P) {
  const a = win(P, at('grove', 0), at('grove', .25), at('arrested', 0), at('arrested', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  for (let i = 0; i < 5; i++) pgTree(cw * (.12 + i * .19), chh * .8, fs(4), OLIVE, a);
  const ride = ramp(P, at('grove', .2), at('grove', .9));
  pgDonkey(cw * (.15 + .55 * ride), chh * .72, fs(1.8), a);
  pgFigure(cw * (.17 + .55 * ride), chh * .64, fs(1.4), TERRA, a);
  pgFigure(cw * (.22 + .55 * ride), chh * .66, fs(1), OLIVE, a);
  text('JANUARY 13 · NO WORK FOUND', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('TO THE OLIVE GROVE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: OLIVE, a });
  chip('THE DONKEY RIDE', fs(3), fs(4.5), { size: 3, a });
}
function sArrested(P) {
  const a = win(P, at('arrested', 0), at('arrested', .25), at('witnesses', 0), at('witnesses', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgTree(cw * .1, chh * .8, fs(3.6), OLIVE, a); pgTree(cw * .9, chh * .8, fs(3.6), OLIVE, a);
  pgJeep(cw * .58, chh * .56, cw * .3, chh * .13, a);
  for (let i = 0; i < 4; i++) pgFigure(cw * (.44 + i * .07), chh * .82, fs(2), '#3a4149', a);
  pgFigure(cw * .34, chh * .86, fs(2), TERRA, a);
  pgLine(cw * .34, chh * .7, cw * .3, chh * .6, TERRA, a, 2.5);
  const run = ramp(P, at('arrested', .35), at('arrested', .9));
  pgFigure(cw * (.3 - .18 * run), chh * .9, fs(1.1), SKYBLUE, a);
  text('HANDCUFFED BEFORE HIS SON', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE BOY SENT HOME ALONE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ARREST', fs(3), fs(4.5), { size: 3, a });
}
function sWitnesses(P) {
  const a = win(P, at('witnesses', 0), at('witnesses', .25), at('hospital', 0), at('hospital', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgFigure(cw * .5, chh * .84, fs(2.4), TERRA, a);
  pgBox(cw * .47, chh * .5, cw * .06, chh * .03, DEEP, a);
  for (let i = 0; i < 3; i++) pgFigure(cw * (.14 + i * .08), chh * .86, fs(1.7), STONE, a);
  for (let i = 0; i < 2; i++) {
    pgFigure(cw * (.76 + i * .1), chh * .82, fs(2), '#3a4149', a);
    pgLine(cw * (.76 + i * .1), chh * .64, cw * (.66 + i * .1), chh * .58, DEEP, a, 3);
  }
  text('BOUND, BLINDFOLDED, KICKED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WITNESSES SHOOED AWAY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WITNESSES', fs(3), fs(4.5), { size: 3, a });
}
function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('room', 0), at('room', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(cw * .3, chh * .34, cw * .4, chh * .42, PALE, a);
  text('+', cw * .5, chh * .58, { size: 6, align: 'center', fill: RED, a });
  const marks = ramp(P, at('hospital', .3), at('hospital', .8));
  ring(cw * .24, chh * .62, fs(1.6 * marks + .1), RED, 3, a * marks);
  ring(cw * .76, chh * .62, fs(1.6 * marks + .1), RED, 3, a * marks);
  text('AL AHLI HOSPITAL, HEBRON', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('SHOT WHILE SITTING · POINT-BLANK', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE BODY', fs(3), fs(4.5), { size: 3, a });
}
function sRoom(P) {
  const a = win(P, at('room', 0), at('room', .25), at('training', 0), at('training', .25)); if (a <= 0) return;
  pgBg(DEEP, '#0a0605');
  pgBox(cw * .3, chh * .28, cw * .4, chh * .5, '#2a2f36', a);
  pgBox(cw * .46, chh * .46, cw * .08, chh * .32, '#14181d', a);
  const shot = ramp(P, at('room', .45), at('room', .65));
  dot(cw * .5, chh * .52, fs(2.4 * shot + .1), '#e8b34b', a * shot);
  pgFigure(cw * .2, chh * .84, fs(2), PALE, a);
  text('TARQUMIYA · A BASE ROOM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('WITHOUT EYEWITNESSES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('"A SERIES OF FAILURES"', fs(3), fs(4.5), { size: 3, a });
}
function sTraining(P) {
  const a = win(P, at('training', 0), at('training', .25), at('statement', 0), at('statement', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .3, chh * .78, fs(2.6), TERRA, a);
  ring(cw * .3, chh * .56, fs(1.2), DEEP, 3, a);
  text('?', cw * .66, chh * .5, { size: 8, align: 'center', fill: RED, a });
  text('+', cw * .8, chh * .72, { size: 5, align: 'center', fill: RED, a });
  text('WHAT TRAINING IS NEEDED?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT TO SHOOT A HANDCUFFED MAN', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE QUESTION', fs(3), fs(4.5), { size: 3, a });
}
function sStatement(P) {
  const a = win(P, at('statement', 0), at('statement', .25), at('firas', 0), at('firas', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const px = cw * .24, py = chh * .3, pw = cw * .52, ph = chh * .42;
  pgBox(px, py, pw, ph, '#ffffff', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('statement', .2 + i * .1), at('statement', .35 + i * .1)); if (t <= 0) continue;
    pgBox(px + fs(2), py + fs(3) + i * fs(3.2), pw * .7 * t, fs(1.1), STONE, a * t);
  }
  text('THE SPOKESMAN, SIX WEEKS LATER', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('"UNDER INVESTIGATION"', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE OFFICIAL LINE', fs(3), fs(4.5), { size: 3, a });
}
function sFiras(P) {
  const a = ramp(P, at('firas', 0), at('firas', .3)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgHouse(cw * .12, chh * .56, cw * .2, chh * .2, PALE, a);
  pgFigure(cw * .56, chh * .84, fs(1.8), SKYBLUE, a);
  pgBox(cw * .5, chh * .6, cw * .1, chh * .13, SKYBLUE, a);
  text('UNICEF', cw * .55, chh * .68, { size: 1.9, align: 'center', fill: '#ffffff', a });
  pgFigure(cw * .72, chh * .86, fs(2), OLIVE, a);
  text('FIRAS TELLS THE STORY', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"THEY TOLD ME DADDY DIED"', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sWarcover(P); sYasser(P); sInvestigation(P); sFamily(P); sGrove(P); sArrested(P);
  sWitnesses(P); sHospital(P); sRoom(P); sTraining(P); sStatement(P); sFiras(P);
  paperTop(.6);
});
