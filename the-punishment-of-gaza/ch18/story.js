/* story.js — The Punishment of Gaza, 17. Neither Officer Nor Gentleman: one scene per step, drawn from P alone. */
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

function sTomcar(P) {
  const a = win(P, at('tomcar', 0), at('tomcar', .25), at('islam', 0), at('islam', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .3, chh * .5, cw * .3, chh * .12, OLIVE, a);
  pgBox(cw * .42, chh * .4, cw * .12, chh * .12, OLIVE, a);
  dot(cw * .36, chh * .64, fs(1.8), DEEP, a); dot(cw * .56, chh * .64, fs(1.8), DEEP, a);
  pgFigure(cw * .48, chh * .52, fs(1.6), TERRA, a);
  text('A JOYRIDE IN A TOMCAR', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE ARMY CALLS IT "SERIOUS"', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE OFFENSE', fs(3), fs(4.5), { size: 3, a });
}

function sIslam(P) {
  const a = win(P, at('islam', 0), at('islam', .25), at('shells', 0), at('shells', .25)); if (a <= 0) return;
  pgBg('#3a3230', DEEP);
  pgHouse(cw * .12, chh * .42, cw * .24, chh * .26, '#6a6258', a * .8);
  pgRubble(cw * .4, chh * .68, cw * .5, a, 21);
  pgFigure(cw * .52, chh * .84, fs(2.2), PALE, a);
  pgFigure(cw * .62, chh * .88, fs(1.2), PALE, a);
  text('ISLAM ATHAMNEH · 14 · BEIT HANOUN', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('EIGHT FAMILY MEMBERS LOST', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE SAME AGE AS HIS SON', fs(3), fs(4.5), { size: 3, a });
}

function sShells(P) {
  const a = win(P, at('shells', 0), at('shells', .25), at('chip', 0), at('chip', .25)); if (a <= 0) return;
  pgBg('#23201c', DEEP);
  for (let i = 0; i < 11; i++) { const t = ramp(P, at('shells', .1 + i * .06), at('shells', .25 + i * .06)); if (t <= 0) continue; dot(cw * (.12 + i * .075), chh * (.3 + (i % 3) * .08), fs(1.1), AMBER, a * t); }
  pgHouse(cw * .16, chh * .56, cw * .16, chh * .16, '#6a6258', a); pgHouse(cw * .42, chh * .56, cw * .16, chh * .16, '#6a6258', a); pgHouse(cw * .68, chh * .56, cw * .16, chh * .16, '#6a6258', a);
  text('ELEVEN SHELLS AT HOUSES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('22 KILLED · 40 HURT', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: RED, a });
  chip('UNDER HIS COMMAND', fs(3), fs(4.5), { size: 3, a });
}

function sChip(P) {
  const a = win(P, at('chip', 0), at('chip', .25), at('clouds', 0), at('clouds', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgBox(cw * .38, chh * .36, cw * .24, chh * .24, DEEP, a);
  for (let i = 0; i < 4; i++) { pgLine(cw * (.42 + i * .05), chh * .36, cw * (.42 + i * .05), chh * .3, STONE, a, 3); pgLine(cw * (.42 + i * .05), chh * .6, cw * (.42 + i * .05), chh * .66, STONE, a, 3); }
  pgLine(cw * .44, chh * .42, cw * .56, chh * .54, RED, a, 4); pgLine(cw * .56, chh * .42, cw * .44, chh * .54, RED, a, 4);
  text('A FAULTY COMPONENT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE CHIP, NOT CHICO', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('ABSOLVED', fs(3), fs(4.5), { size: 3, a });
}

function sClouds(P) {
  const a = win(P, at('clouds', 0), at('clouds', .25), at('jenin', 0), at('jenin', .25)); if (a <= 0) return;
  pgBg('#4a5058', '#2a3138');
  dot(cw * .3, chh * .34, fs(5), '#8a929c', a * .9); dot(cw * .5, chh * .3, fs(6), '#8a929c', a * .9); dot(cw * .7, chh * .34, fs(5), '#8a929c', a * .9);
  for (let i = 0; i < 8; i++) pgLine(cw * (.18 + i * .09), chh * .48, cw * (.15 + i * .09), chh * .62, SKYBLUE, a, 3);
  text('OPERATION AUTUMN CLOUDS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('80 KILLED · 40 CIVILIANS · 7 DAYS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE WEEK BEFORE', fs(3), fs(4.5), { size: 3, a });
}

function sJenin(P) {
  const a = win(P, at('jenin', 0), at('jenin', .25), at('again', 0), at('again', .25)); if (a <= 0) return;
  pgBg('#e9d9bd', SAND);
  pgBox(cw * .14, chh * .52, cw * .3, chh * .2, OLIVE, a * .7);
  pgBox(cw * .56, chh * .52, cw * .3, chh * .2, TERRA, a * .7);
  pgLine(cw * .5, chh * .26, cw * .34, chh * .48, DEEP, a, 4);
  dot(cw * .32, chh * .5, fs(1.6), RED, a);
  pgFigure(cw * .24, chh * .86, fs(1.8), DEEP, a); pgFigure(cw * .72, chh * .86, fs(1.8), DEEP, a);
  text('JENIN MARKET · SUMMER 2002', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A VENDOR AND THREE CHILDREN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FIRST TRIAL', fs(3), fs(4.5), { size: 3, a });
}

function sAgain(P) {
  const a = win(P, at('again', 0), at('again', .25), at('rottweiler', 0), at('rottweiler', .25)); if (a <= 0) return;
  pgBg('#d9c9a8', SAND);
  pgBox(cw * .34, chh * .52, cw * .32, chh * .14, '#7a7264', a);
  pgBox(cw * .42, chh * .42, cw * .16, chh * .12, '#7a7264', a);
  dot(cw * .4, chh * .68, fs(1.6), DEEP, a); dot(cw * .6, chh * .68, fs(1.6), DEEP, a);
  dot(cw * .78, chh * .62, fs(1.1), PALE, a); dot(cw * .82, chh * .66, fs(1.1), PALE, a); dot(cw * .76, chh * .68, fs(1.1), PALE, a);
  pgFigure(cw * .72, chh * .8, fs(2), DEEP, a);
  text('THE SAME MARKET · WEEKS LATER', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('LOADING ONIONS INTO HIS PEUGEOT 504', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('AGAIN', fs(3), fs(4.5), { size: 3, a });
}

function sRottweiler(P) {
  const a = win(P, at('rottweiler', 0), at('rottweiler', .25), at('verdict', 0), at('verdict', .25)); if (a <= 0) return;
  pgBg('#2a2320', DEEP);
  pgFigure(cw * .5, chh * .72, fs(3.2), PALE, a);
  pgLine(cw * .44, chh * .52, cw * .3, chh * .62, PALE, a, 4); pgLine(cw * .56, chh * .52, cw * .7, chh * .62, PALE, a, 4);
  text('"LIKE ROTTWEILERS"', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: AMBER, a });
  text('NO MORAL DILEMMAS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE OFFICER AND GENTLEMAN', fs(3), fs(4.5), { size: 3, a });
}

function sVerdict(P) {
  const a = ramp(P, at('verdict', 0), at('verdict', .3)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgBox(cw * .3, chh * .5, cw * .3, chh * .12, OLIVE, a);
  pgBox(cw * .42, chh * .4, cw * .12, chh * .12, OLIVE, a);
  dot(cw * .36, chh * .64, fs(1.8), DEEP, a); dot(cw * .56, chh * .64, fs(1.8), DEEP, a);
  text('?', cw * .5, chh * .28, { size: 6, align: 'center', fill: RED, a });
  text('PUNISHED — FOR A TOMCAR', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('OR SPARED AS "WELL-RESPECTED"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTomcar(P); sIslam(P); sShells(P); sChip(P); sClouds(P); sJenin(P); sAgain(P); sRottweiler(P); sVerdict(P);
  paperTop(.6);
});
