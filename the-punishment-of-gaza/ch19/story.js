/* story.js — The Punishment of Gaza, 18. “The Ebb, the Tide, the Sighs”: one scene per step, drawn from P alone. */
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
function pgDozer(x, y, s, col, a) {
  pgBox(x, y, s * 3.2, s * 1.1, col, a);
  pgBox(x + s * .3, y - s * .9, s * 1.2, s * .9, col, a);
  pgBox(x + s * 3.2, y + s * .1, s * .5, s * 1.3, STONE, a);
  dot(x + s * .6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 1.6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 2.6, y + s * 1.25, s * .5, DEEP, a);
}
function pgBoat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .8); ctx.lineTo(x - s * 1.4, y + s * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(x, y, x, y - s * 1.8, col, a, 3);
}
function pgWaves(y, col, a, n) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = cw * i / 24, yy = y + Math.sin(i * 1.3) * fs(1.1);
    i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function pgStar(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s;
    const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgRubble(x, y, w, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 12; i++) pgBox(x + r() * w, y + r() * fs(3), fs(1 + r() * 2), fs(.8 + r()), STONE, a * (.5 + r() * .5));
}

function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('ceasefire', 0), at('ceasefire', .25)); if (a <= 0) return;
  pgBg('#e8e4da', '#cfc8b8');
  pgBox(cw * .18, chh * .58, cw * .56, chh * .1, PALE, a);
  pgLine(cw * .2, chh * .68, cw * .2, chh * .8, STONE, a, 4); pgLine(cw * .72, chh * .68, cw * .72, chh * .8, STONE, a, 4);
  pgFigure(cw * .3, chh * .6, fs(1.8), TERRA, a);
  pgBox(cw * .42, chh * .52, cw * .2, chh * .07, '#ffffff', a);
  pgFigure(cw * .84, chh * .82, fs(2.2), OLIVE, a);
  text('EAST JERUSALEM · NOVEMBER 2008', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ONE STEP, THEN ANOTHER', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE HOSPITAL', fs(3), fs(4.5), { size: 3, a });
}

function sCeasefire(P) {
  const a = win(P, at('ceasefire', 0), at('ceasefire', .25), at('limits', 0), at('limits', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', '#7d9bb3');
  pgBox(0, chh * .62, cw, chh * .38, SKYBLUE, a * .55);
  pgWaves(chh * .68, PALE, a, 3); pgWaves(chh * .78, PALE, a * .8, 3); pgWaves(chh * .88, PALE, a * .6, 3);
  pgBoat(cw * .3, chh * .66, fs(2.4), DEEP, a);
  pgBoat(cw * .72, chh * .6, fs(3), '#4a5058', a);
  text('A CEASE-FIRE — BUT NOT AT SEA', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE SEA IS THE SAME SEA', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: DEEP, a });
  chip('THE EXCEPTION', fs(3), fs(4.5), { size: 3, a });
}

function sLimits(P) {
  const a = win(P, at('limits', 0), at('limits', .25), at('sewage', 0), at('sewage', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  pgBox(0, chh * .3, cw, chh * .7, SKYBLUE, a * .5);
  pgBox(0, chh * .3, cw * .1, chh * .7, SAND, a);
  pgLine(cw * .42, chh * .3, cw * .42, chh, RED, a, 3);
  pgLine(cw * .72, chh * .3, cw * .72, chh, OLIVE, a, 3);
  text('6 MILES', cw * .42, chh * .26, { size: 2.5, align: 'center', fill: RED, a });
  text('THE FISH: 10', cw * .72, chh * .26, { size: 2.5, align: 'center', fill: OLIVE, a });
  pgBoat(cw * .24, chh * .6, fs(2), DEEP, a);
  text('3,000 TONS → 500 TONS', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: DEEP, a });
  chip('THE LIMITS', fs(3), fs(4.5), { size: 3, a });
}

function sSewage(P) {
  const a = win(P, at('sewage', 0), at('sewage', .25), at('attacks', 0), at('attacks', .25)); if (a <= 0) return;
  pgBg('#9aa88e', '#6b7c4a');
  pgBox(0, chh * .55, cw, chh * .45, '#5a6b46', a);
  pgWaves(chh * .62, PALE, a * .7, 3); pgWaves(chh * .74, PALE, a * .5, 3);
  pgBox(cw * .16, chh * .3, cw * .2, chh * .26, STONE, a);
  pgLine(cw * .36, chh * .48, cw * .5, chh * .58, '#3a4a2e', a, 5);
  pgBoat(cw * .72, chh * .6, fs(2.2), DEEP, a);
  text('50 MILLION LITERS A DAY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO FUEL · MARKETS CLOSED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: DEEP, a });
  chip('THE SIEGE AT SEA', fs(3), fs(4.5), { size: 3, a });
}

function sAttacks(P) {
  const a = win(P, at('attacks', 0), at('attacks', .25), at('poem', 0), at('poem', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(0, chh * .6, cw, chh * .4, '#2e4a5e', a);
  pgWaves(chh * .68, SKYBLUE, a, 3);
  pgBoat(cw * .66, chh * .58, fs(3.4), '#4a5058', a);
  pgBoat(cw * .28, chh * .64, fs(2), PALE, a);
  pgLine(cw * .56, chh * .56, cw * .34, chh * .62, SKYBLUE, a, 4);
  text('RAM · HOSE · LIVE FIRE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('EVERY FEW DAYS, A REPORT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE ATTACKS', fs(3), fs(4.5), { size: 3, a });
}

function sPoem(P) {
  const a = win(P, at('poem', 0), at('poem', .25), at('rowing', 0), at('rowing', .25)); if (a <= 0) return;
  pgBg('#e9d9bd', '#cfe0ea');
  pgBox(0, chh * .66, cw, chh * .34, SKYBLUE, a * .5);
  pgWaves(chh * .72, PALE, a, 3); pgWaves(chh * .84, PALE, a * .7, 3);
  pgLine(cw * .3, chh * .3, cw * .36, chh * .36, DEEP, a, 3); pgLine(cw * .42, chh * .3, cw * .36, chh * .36, DEEP, a, 3);
  pgLine(cw * .6, chh * .24, cw * .66, chh * .3, DEEP, a, 3); pgLine(cw * .72, chh * .24, cw * .66, chh * .3, DEEP, a, 3);
  text('THE EBB, THE TIDE, THE SIGHS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOTHING VERY ROMANTIC', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FISHERMAN\'S PRAYER', fs(3), fs(4.5), { size: 3, a });
}

function sRowing(P) {
  const a = win(P, at('rowing', 0), at('rowing', .25), at('student', 0), at('student', .25)); if (a <= 0) return;
  pgBg('#1c2742', DEEP);
  dot(cw * .82, chh * .18, fs(2.4), PALE, a * .9);
  pgBox(0, chh * .62, cw, chh * .38, '#2e4a5e', a);
  pgWaves(chh * .7, SKYBLUE, a * .8, 3);
  pgBoat(cw * .36, chh * .66, fs(2.6), PALE, a);
  pgLine(cw * .36, chh * .62, cw * .5, chh * .74, PALE, a, 3);
  pgBoat(cw * .78, chh * .6, fs(2.6), '#4a5058', a);
  text('2 A.M. · THREE KILOMETERS IN THE DARK', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: PALE, a });
  text('ROW, ROW, ROW YOUR BOAT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE NIGHT SHIFT', fs(3), fs(4.5), { size: 3, a });
}

function sStudent(P) {
  const a = win(P, at('student', 0), at('student', .25), at('shift', 0), at('shift', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgBox(cw * .14, chh * .3, cw * .24, chh * .32, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .3, cw * .24, chh * .32); ctx.globalAlpha = 1;
  text('SCHOOL', cw * .26, chh * .48, { size: 2.4, align: 'center', fill: DEEP, a });
  pgBoat(cw * .68, chh * .62, fs(2.8), DEEP, a);
  for (let i = 0; i < 5; i++) { pgLine(cw * (.56 + i * .06), chh * .6, cw * (.56 + i * .06), chh * .74, STONE, a, 2); dot(cw * (.56 + i * .06), chh * .76, fs(.6), RED, a); }
  text('SCHOOL BY DAY · FISHING BY NIGHT', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('STOP AT 1,800 METERS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE STUDENT FISHERMAN', fs(3), fs(4.5), { size: 3, a });
}

function sShift(P) {
  const a = win(P, at('shift', 0), at('shift', .25), at('redlight', 0), at('redlight', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgLine(cw * .24, chh * .36, cw * .56, chh * .68, '#5a4632', a, 5);
  pgLine(cw * .56, chh * .68, cw * .62, chh * .6, '#5a4632', a, 5);
  pgLine(cw * .68, chh * .52, cw * .82, chh * .44, '#5a4632', a, 5);
  pgLine(cw * .6, chh * .6, cw * .68, chh * .52, RED, a, 3);
  text('A GOOD "SHIFT" — OR SHOOTING', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE OARS WERE BROKEN', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('IN HIS WORDS', fs(3), fs(4.5), { size: 3, a });
}

function sRedlight(P) {
  const a = win(P, at('redlight', 0), at('redlight', .25), at('volley', 0), at('volley', .25)); if (a <= 0) return;
  pgBg('#141a22', DEEP);
  pgBox(0, chh * .62, cw, chh * .38, '#1e3242', a);
  pgWaves(chh * .7, SKYBLUE, a * .6, 3);
  pgBoat(cw * .3, chh * .66, fs(2.2), PALE, a);
  pgBoat(cw * .74, chh * .6, fs(3), '#333a43', a);
  dot(cw * .74, chh * .52, fs(1.6), RED, a);
  ring(cw * .74, chh * .52, fs(3), RED, 2, a * .6);
  text('OCTOBER 5 · 3:30 A.M.', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('A FLASHING RED LIGHT', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a });
  chip('LYING IN WAIT', fs(3), fs(4.5), { size: 3, a });
}

function sVolley(P) {
  const a = win(P, at('volley', 0), at('volley', .25), at('permits', 0), at('permits', .25)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  pgBox(0, chh * .62, cw, chh * .38, '#2e2a24', a);
  pgBoat(cw * .3, chh * .66, fs(2.2), PALE, a);
  pgBoat(cw * .76, chh * .58, fs(3.2), '#4a5058', a);
  for (let i = 0; i < 6; i++) { const t = ramp(P, at('volley', .15 + i * .1), at('volley', .3 + i * .1)); if (t <= 0) continue; pgLine(cw * .68, chh * (.52 + i * .02), cw * (.4 - i * .02), chh * (.6 + i * .015), AMBER, a * t, 2.5); }
  dot(cw * .32, chh * .62, fs(1.2), RED, a);
  text('NO FLARES · NO MEGAPHONE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('TWENTY MINUTES UNDER FIRE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE FIRST VOLLEY', fs(3), fs(4.5), { size: 3, a });
}

function sPermits(P) {
  const a = win(P, at('permits', 0), at('permits', .25), at('denial', 0), at('denial', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .2, chh * .3, cw * .6, chh * .4, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .4); ctx.globalAlpha = 1;
  text('PERMIT · ONE DAY ONLY', cw * .5, chh * .44, { size: 2.6, align: 'center', fill: DEEP, a });
  text('OCT 26 · 5 A.M. – 7 P.M.', cw * .5, chh * .56, { size: 2.6, align: 'center', fill: TERRA, a });
  ring(cw * .5, chh * .84, fs(3), DEEP, 2.5, a);
  pgLine(cw * .5, chh * .84, cw * .5, chh * .8, DEEP, a, 3); pgLine(cw * .5, chh * .84, cw * .54, chh * .86, DEEP, a, 3);
  text('THREE WEEKS TO COLLECT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOW "ILLEGALLY PRESENT"', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PERMIT', fs(3), fs(4.5), { size: 3, a });
}

function sDenial(P) {
  const a = ramp(P, at('denial', 0), at('denial', .3)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  pgBox(cw * .16, chh * .32, cw * .68, chh * .34, PALE, a);
  text('"NO CASUALTIES', cw * .5, chh * .46, { size: 3, align: 'center', fill: DEEP, a });
  text('WERE IDENTIFIED"', cw * .5, chh * .58, { size: 3, align: 'center', fill: DEEP, a });
  pgFigure(cw * .5, chh * .86, fs(2), PALE, a * .7);
  text('THE OFFICIAL RESPONSE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('DETERRENT FIRE ONLY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('NO NEW FINDINGS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHospital(P); sCeasefire(P); sLimits(P); sSewage(P); sAttacks(P); sPoem(P); sRowing(P); sStudent(P); sShift(P); sRedlight(P); sVolley(P); sPermits(P); sDenial(P);
  paperTop(.6);
});
