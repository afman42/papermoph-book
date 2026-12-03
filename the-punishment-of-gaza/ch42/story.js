/* story.js — The Punishment of Gaza, Chronology: one scene per step, drawn from P alone. */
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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgTimeline(P, key, upto, a) {
  pgLine(cw * .1, chh * .86, cw * .9, chh * .86, STONE, a, 2.5);
  for (let i = 0; i < upto; i++) {
    const t = ramp(P, at(key, .15 + i * .06), at(key, .3 + i * .06)); if (t <= 0) continue;
    dot(cw * (.12 + i * .085), chh * .86, fs(1), i === upto - 1 ? RED : OLIVE, a * t);
  }
}
function pgBlast(x, y, r, a) {
  dot(x, y, r, '#e8b34b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * r * 2.2, y + Math.sin(ang) * r * 2.2);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sWithdraw(P) {
  const a = win(P, at('withdraw', 0), at('withdraw', .25), at('election', 0), at('election', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  const move = ramp(P, at('withdraw', .25), at('withdraw', .85));
  pgBox(cw * (.15 + .55 * move), chh * .44, cw * .14, chh * .16, OLIVE, a);
  pgBox(cw * (.29 + .55 * move), chh * .48, cw * .06, chh * .12, OLIVE, a);
  dot(cw * (.19 + .55 * move), chh * .62, fs(1.3), DEEP, a); dot(cw * (.31 + .55 * move), chh * .62, fs(1.3), DEEP, a);
  pgHouse(cw * .12, chh * .6, cw * .13, chh * .13, PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .2, chh * .8, cw * .18, chh * .05, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgTimeline(P, 'withdraw', 1, a);
  text('SEPTEMBER 12, 2005', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WITHDRAWAL AFTER 38 YEARS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('DISENGAGEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sElection(P) {
  const a = win(P, at('election', 0), at('election', .25), at('punish', 0), at('punish', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .3, chh * .36, cw * .4, chh * .34, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * .36, cw * .4, chh * .34); ctx.globalAlpha = 1;
  const fill = ramp(P, at('election', .25), at('election', .8));
  pgBox(cw * .34, chh * .62 - chh * .2 * fill, cw * .32, chh * .2 * fill, OLIVE, a * .8);
  text('MAJORITY', cw * .5, chh * .56, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  pgTimeline(P, 'election', 2, a);
  text('JANUARY 25, 2006', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HAMAS WINS THE ELECTION', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE VOTE', fs(3), fs(4.5), { size: 3, a });
}
function sPunish(P) {
  const a = win(P, at('punish', 0), at('punish', .25), at('shalit', 0), at('shalit', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  pgBox(cw * .2, chh * .34, cw * .24, chh * .3, OLIVE, a * .5);
  text('TAXES', cw * .32, chh * .52, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  pgBox(cw * .56, chh * .34, cw * .24, chh * .3, SKYBLUE, a * .5);
  text('EU AID', cw * .68, chh * .52, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('punish', .3), at('punish', .8));
  pgLine(cw * .22, chh * .36, cw * .42, chh * .62, RED, a * t, 4);
  pgLine(cw * .42, chh * .36, cw * .22, chh * .62, RED, a * t, 4);
  pgLine(cw * .58, chh * .36, cw * .78, chh * .62, RED, a * t, 4);
  pgLine(cw * .78, chh * .36, cw * .58, chh * .62, RED, a * t, 4);
  pgTimeline(P, 'punish', 3, a);
  text('FEBRUARY–APRIL 2006', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('150,000 SALARIES STOP', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('COLLECTIVE PUNISHMENT', fs(3), fs(4.5), { size: 3, a });
}
function sShalit(P) {
  const a = win(P, at('shalit', 0), at('shalit', .25), at('summerrains', 0), at('summerrains', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  pgHouse(cw * .14, chh * .52, cw * .2, chh * .2, '#4a5058', a);
  pgFigure(cw * .44, chh * .82, fs(2.2), PALE, a);
  pgFigure(cw * .56, chh * .82, fs(2.2), PALE, a);
  const t = ramp(P, at('shalit', .4), at('shalit', .85));
  pgFigure(cw * .78, chh * .82, fs(2.4), '#e8b34b', a * t);
  pgLine(cw * .6, chh * .66, cw * .74, chh * .66, '#e8b34b', a * t, 3);
  pgTimeline(P, 'shalit', 4, a);
  text('JUNE 24–25, 2006', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('GILAD SHALIT CAPTURED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE RAID AND THE CAPTURE', fs(3), fs(4.5), { size: 3, a });
}
function sSummerrains(P) {
  const a = win(P, at('summerrains', 0), at('summerrains', .25), at('hostile', 0), at('hostile', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const blast = ramp(P, at('summerrains', .25), at('summerrains', .7));
  pgBlast(cw * .3, chh * .42, fs(1.5 + 1.5 * blast), a * blast);
  pgBlast(cw * .68, chh * .36, fs(1 + 1.2 * blast), a * blast * .8);
  pgHouse(cw * .16, chh * .62, cw * .16, chh * .16, '#4a5058', a);
  pgHouse(cw * .56, chh * .62, cw * .16, chh * .16, '#4a5058', a);
  pgBox(cw * .8, chh * .4, cw * .06, chh * .38, STONE, a);
  const dark = ramp(P, at('summerrains', .55), at('summerrains', .95));
  text('POWER PLANT DESTROYED', cw * .5, chh * .72, { size: 2.5, align: 'center', fill: '#e8b34b', a: a * dark });
  pgTimeline(P, 'summerrains', 5, a);
  text('JUNE 28 – NOVEMBER 26, 2006', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('OPERATION SUMMER RAINS · ~400 KILLED', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('SUMMER RAINS', fs(3), fs(4.5), { size: 3, a });
}
function sHostile(P) {
  const a = win(P, at('hostile', 0), at('hostile', .25), at('hotwinter', 0), at('hotwinter', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  pgBox(cw * .18, chh * .34, cw * .64, chh * .3, RED, a * .18);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(cw * .18, chh * .34, cw * .64, chh * .3); ctx.globalAlpha = 1;
  text('"HOSTILE ENTITY"', cw * .5, chh * .52, { size: 3.2, align: 'center', fill: RED, a });
  const t = ramp(P, at('hostile', .35), at('hostile', .85));
  pgFigure(cw * .38, chh * .82, fs(2), OLIVE, a * t);
  pgFigure(cw * .62, chh * .82, fs(2), TERRA, a * t);
  pgLine(cw * .42, chh * .68, cw * .58, chh * .68, OLIVE, a * t, 3);
  pgTimeline(P, 'hostile', 6, a);
  text('SEPTEMBER–NOVEMBER 2007', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SANCTIONS · ANNAPOLIS PROMISE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('HOSTILE ENTITY', fs(3), fs(4.5), { size: 3, a });
}
function sHotwinter(P) {
  const a = win(P, at('hotwinter', 0), at('hotwinter', .25), at('ceasefire', 0), at('ceasefire', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const blast = ramp(P, at('hotwinter', .25), at('hotwinter', .7));
  pgBlast(cw * .5, chh * .44, fs(2 + 2 * blast), a * blast);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('hotwinter', .3 + i * .08), at('hotwinter', .45 + i * .08)); if (t <= 0) continue;
    dot(cw * (.2 + i * .12), chh * (.7 - (i % 2) * .06), fs(1), PALE, a * t * .8);
  }
  pgTimeline(P, 'hotwinter', 7, a);
  text('FEBRUARY 27 – MARCH 3, 2008', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('OPERATION HOT WINTER · 120+ KILLED', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('HOT WINTER', fs(3), fs(4.5), { size: 3, a });
}
function sCeasefire(P) {
  const a = win(P, at('ceasefire', 0), at('ceasefire', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  pgLine(cw * .5, chh * .3, cw * .5, chh * .66, STONE, a, 3);
  pgBox(cw * .5, chh * .3, cw * .18, chh * .12, PALE, a);
  const t = ramp(P, at('ceasefire', .45), at('ceasefire', .9));
  pgLine(cw * .52, chh * .32, cw * .66, chh * .44, RED, a * t, 3);
  pgLine(cw * .66, chh * .32, cw * .52, chh * .44, RED, a * t, 3);
  pgBox(cw * .14, chh * .6, cw * .72, chh * .1, STONE, a * .7);
  text('BLOCKADE STAYS', cw * .5, chh * .78, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  pgTimeline(P, 'ceasefire', 8, a);
  text('JUNE 19 – DECEMBER 20, 2008', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SIX MONTHS, THEN IT LAPSES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CEASEFIRE', fs(3), fs(4.5), { size: 3, a });
}
function sCastlead(P) {
  const a = win(P, at('castlead', 0), at('castlead', .25), at('toll', 0), at('toll', .25)); if (a <= 0) return;
  pgBg('#160f0d', DEEP);
  const blast = ramp(P, at('castlead', .2), at('castlead', .6));
  pgBlast(cw * .24, chh * .36, fs(1.5 + 1.8 * blast), a * blast);
  pgBlast(cw * .52, chh * .3, fs(1.2 + 1.5 * blast), a * blast * .9);
  pgBlast(cw * .78, chh * .38, fs(1 + 1.2 * blast), a * blast * .8);
  const ground = ramp(P, at('castlead', .5), at('castlead', .9));
  for (let i = 0; i < 6; i++) {
    pgFigure(cw * (.18 + i * .13), chh * .78, fs(1.9), PALE, a * ground);
  }
  pgHouse(cw * .66, chh * .56, cw * .16, chh * .15, '#4a5058', a);
  text('UN SCHOOLS HIT · JAN 6', cw * .74, chh * .52, { size: 2.2, align: 'center', fill: '#e8b34b', a });
  pgTimeline(P, 'castlead', 9, a);
  text('DECEMBER 27, 2008', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('OPERATION CAST LEAD · 9,000 SOLDIERS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('CAST LEAD', fs(3), fs(4.5), { size: 3, a });
}
function sToll(P) {
  const a = ramp(P, at('toll', 0), at('toll', .3)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  const count = ramp(P, at('toll', .25), at('toll', .9));
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('toll', .25 + i * .045), at('toll', .4 + i * .045)); if (t <= 0) continue;
    dot(cw * (.18 + (i % 6) * .13), chh * (.42 + Math.floor(i / 6) * .14), fs(1.3), PALE, a * t * .9);
  }
  text('1,330 KILLED', cw / 2, chh * .26, { size: 3.6, align: 'center', fill: PALE, a });
  text('430+ CHILDREN · 5,450 WOUNDED', cw / 2, chh * .68, { size: 2.7, align: 'center', fill: '#e8b34b', a: a * count });
  text('10 SOLDIERS + 3 CIVILIANS (ISRAEL)', cw / 2, chh * .76, { size: 2.4, align: 'center', fill: PALE, a: a * count });
  pgTimeline(P, 'toll', 10, a);
  text('JANUARY 9–18, 2009 · CEASEFIRES', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE END OF THE CHRONOLOGY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sWithdraw(P); sElection(P); sPunish(P); sShalit(P); sSummerrains(P);
  sHostile(P); sHotwinter(P); sCeasefire(P); sCastlead(P); sToll(P);
  paperTop(.6);
});
