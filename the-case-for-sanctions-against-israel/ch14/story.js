/* story.js — The Case for Sanctions Against Israel, ch14 "After the Holocaust and Israel" (Marc H. Ellis): one scene per step, drawn from P alone. */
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
function csTablet(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x + w / 2, y, w / 2, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
}

function sRubenstein(P) {
  const a = win(P, at('rubenstein', 0), at('rubenstein', .25), at('sixdays', 0), at('sixdays', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const open = ramp(P, at('rubenstein', .2), at('rubenstein', .8));
  csBox(cw * .28, chh * .36, cw * .2, chh * .36, '#ffffff', a);
  csBox(cw * .52, chh * .36, cw * .2, chh * .36, '#ffffff', a);
  csLine(cw * .5, chh * .36, cw * .5, chh * .72, STONE, a, 2);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('rubenstein', .3 + i * .1), at('rubenstein', .45 + i * .1)); if (t <= 0) continue;
    csLine(cw * .31, chh * (.44 + i * .06), cw * (.31 + .15 * t * open), chh * (.44 + i * .06), STONE, a, 2);
    csLine(cw * .55, chh * (.44 + i * .06), cw * (.55 + .15 * t * open), chh * (.44 + i * .06), STONE, a, 2);
  }
  csFigure(cw * .18, chh * .84, fs(2.2), TERRA, a); csFigure(cw * .82, chh * .84, fs(2.2), OLIVE, a);
  text('AFTER AUSCHWITZ · 1966', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STUDYING WITH RUBENSTEIN', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE EARLY 1970S', fs(3), fs(4.5), { size: 3, a });
}
function sSixdays(P) {
  const a = win(P, at('sixdays', 0), at('sixdays', .25), at('after', 0), at('after', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const dawn = ramp(P, at('sixdays', .3), at('sixdays', .9));
  dot(cw * .5, chh * (.74 - .4 * dawn), fs(4), '#e8b34b', a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('sixdays', .15 + i * .08), at('sixdays', .3 + i * .08)); if (t <= 0) continue;
    dot(cw * (.2 + i * .12), chh * .3, fs(1), PALE, a * t);
  }
  csHill(cw * .3, chh * .88, cw * .7, chh * .14, '#3a4149', a);
  csHill(cw * .75, chh * .88, cw * .6, chh * .11, '#333a43', a);
  text('JUNE 1967 · SIX DAYS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('FEAR, THEN VICTORY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FUSION', fs(3), fs(4.5), { size: 3, a });
}
function sAfter(P) {
  const a = win(P, at('after', 0), at('after', .25), at('commandment', 0), at('commandment', .25)); if (a <= 0) return;
  csBg('#1c222b', DEEP);
  const ask = ramp(P, at('after', .2), at('after', .8));
  text('?', cw * .5, chh * (.38 + .06 * ask), { size: 9, align: 'center', fill: '#e8b34b', a });
  csBox(cw * .14, chh * .62, cw * .72, chh * .06, '#3a4149', a);
  for (let i = 0; i < 7; i++) csBox(cw * (.18 + i * .1), chh * .68, cw * .05, chh * .14, '#3a4149', a * .8);
  csFigure(cw * .5, chh * .92, fs(1.8), PALE, a);
  text('WHERE WAS GOD AT AUSCHWITZ?', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('NEVER AGAIN WITHOUT POWER', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE WORD "AFTER"', fs(3), fs(4.5), { size: 3, a });
}
function sCommandment(P) {
  const a = win(P, at('commandment', 0), at('commandment', .25), at('debate', 0), at('debate', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const carve = ramp(P, at('commandment', .2), at('commandment', .8));
  csTablet(cw * .2, chh * .34, cw * .22, chh * .4, STONE, a);
  csTablet(cw * .58, chh * .34, cw * .22, chh * .4, STONE, a);
  text('613', cw * .31, chh * .58, { size: 3.6, align: 'center', fill: '#3a3a32', a });
  text('614', cw * .69, chh * .58, { size: 3.6, align: 'center', fill: RED, a: a * carve });
  text('FACKENHEIM\'S 614TH COMMANDMENT', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NO POSTHUMOUS VICTORY FOR HITLER', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('A NEW COMMANDMENT', fs(3), fs(4.5), { size: 3, a });
}
function sDebate(P) {
  const a = win(P, at('debate', 0), at('debate', .25), at('invisible', 0), at('invisible', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const tip = ramp(P, at('debate', .3), at('debate', .85));
  csLine(cw * .5, chh * .34, cw * .5, chh * .74, DEEP, a, 4);
  csLine(cw * .24, chh * (.42 + .1 * tip), cw * .76, chh * (.42 - .1 * tip), DEEP, a, 3);
  csBox(cw * .16, chh * (.44 + .1 * tip), cw * .16, chh * .1, STONE, a);
  csBox(cw * .68, chh * (.44 - .1 * tip), cw * .16, chh * .1, TERRA, a);
  text('VICTIMS', cw * .24, chh * (.62 + .1 * tip), { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('MARTYRS', cw * .76, chh * (.62 - .1 * tip), { size: 2.5, align: 'center', fill: TERRA, a });
  text('1970 · RUBENSTEIN VS WIESEL', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('WIESEL WON THE DEBATE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('VICTIMS OR MARTYRS?', fs(3), fs(4.5), { size: 3, a });
}
function sInvisible(P) {
  const a = win(P, at('invisible', 0), at('invisible', .25), at('progressive', 0), at('progressive', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const fade = ramp(P, at('invisible', .2), at('invisible', .85));
  csHouse(cw * .12, chh * .58, cw * .16, chh * .18, PALE, a * (1 - fade * .7));
  csHouse(cw * .32, chh * .62, cw * .16, chh * .15, PALE, a * (1 - fade * .85));
  csTree(cw * .58, chh * .8, fs(4), OLIVE, a * (1 - fade * .6));
  csFigure(cw * .8, chh * .84, fs(2.2), TERRA, a);
  csLine(cw * .72, chh * .72, cw * .9, chh * .72, DEEP, a, 3);
  text('1948 · AND AFTER 1967', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE DISPLACEMENT UNSEEN', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('WHAT THEOLOGY MISSED', fs(3), fs(4.5), { size: 3, a });
}
function sProgressive(P) {
  const a = win(P, at('progressive', 0), at('progressive', .25), at('constantinian', 0), at('constantinian', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const split = ramp(P, at('progressive', .2), at('progressive', .8));
  csBox(cw * .14, chh * .34, cw * .32, chh * .4, SKYBLUE, a * .4);
  csBox(cw * .54, chh * .34, cw * .32, chh * .4, OLIVE, a * .4);
  csLine(cw * .5, chh * .3, cw * .5, chh * .78, DEEP, a, 3);
  csLine(cw * .3, chh * .54, cw * (.3 + .4 * split), chh * .54, RED, a, 3);
  text('TWO STATES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('INNOCENCE RESTORED?', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PROGRESSIVE ANSWER', fs(3), fs(4.5), { size: 3, a });
}
function sConstantinian(P) {
  const a = win(P, at('constantinian', 0), at('constantinian', .25), at('wars', 0), at('wars', .25)); if (a <= 0) return;
  csBg('#d9d3c4', '#b8b0a0');
  const rise = ramp(P, at('constantinian', .2), at('constantinian', .8));
  csBox(cw * .2, chh * .44, cw * .6, chh * .08, STONE, a);
  for (let i = 0; i < 5; i++) csBox(cw * (.26 + i * .12), chh * .52, cw * .06, chh * .24, STONE, a);
  csBox(cw * .16, chh * .76, cw * .68, chh * .07, STONE, a);
  dot(cw * .5, chh * (.4 - .12 * rise), fs(2.6), '#e8b34b', a);
  csFigure(cw * .3, chh * .92, fs(1.8), TERRA, a); csFigure(cw * .7, chh * .92, fs(1.8), OLIVE, a);
  text('CONSTANTINIAN JUDAISM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BLESSING THE EMPIRE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AFTER 2000', fs(3), fs(4.5), { size: 3, a });
}
function sWars(P) {
  const a = win(P, at('wars', 0), at('wars', .25), at('commandment615', 0), at('commandment615', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const blast = ramp(P, at('wars', .25), at('wars', .7));
  csBox(cw * .18, chh * .5, cw * .26, chh * .3, '#4a5058', a);
  csBox(cw * .58, chh * .56, cw * .24, chh * .24, '#4a5058', a);
  ctx.globalAlpha = a * blast; ctx.strokeStyle = '#e07b2e'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(cw * .5, chh * .42);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(3.4) * blast, chh * .42 + Math.sin(ang) * fs(3.4) * blast);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) csLine(cw * (.6 + i * .04), chh * .5, cw * (.6 + i * .04), chh * .86, PALE, a * .5, 2);
  text('LEBANON 2006 · GAZA 2008', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('THE GOLDSTONE REPORT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('IS EXPANSION SAFE?', fs(3), fs(4.5), { size: 3, a });
}
function sCommandment615(P) {
  const a = win(P, at('commandment615', 0), at('commandment615', .25), at('conscience', 0), at('conscience', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const carve = ramp(P, at('commandment615', .2), at('commandment615', .85));
  csTablet(cw * .38, chh * .3, cw * .24, chh * .44, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .38, chh * .3, cw * .24, chh * .44); ctx.globalAlpha = 1;
  text('615', cw * .5, chh * .52, { size: 4.4, align: 'center', fill: TERRA, a: a * carve });
  csLine(cw * .44, chh * .6, cw * (.44 + .12 * carve), chh * .6, STONE, a, 2.5);
  csLine(cw * .44, chh * .66, cw * (.44 + .12 * carve), chh * .66, STONE, a, 2.5);
  text('A PROPOSED 615TH COMMANDMENT', cw / 2, chh * .16, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('"THOU SHALT NOT DISLOCATE..."', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('DO NOT DESTROY PALESTINIAN LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sConscience(P) {
  const a = win(P, at('conscience', 0), at('conscience', .25), at('prophets', 0), at('prophets', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const grow = ramp(P, at('conscience', .2), at('conscience', .85));
  csFigure(cw * .34, chh * .8, fs(2.4), TERRA, a);
  csFigure(cw * .66, chh * .8, fs(2.4), OLIVE, a);
  csLine(cw * .4, chh * .68, cw * (.4 + .2 * grow), chh * .68, '#e8b34b', a, 3);
  dot(cw * .5, chh * .34, fs(3), '#e8b34b', a * grow);
  csTree(cw * .16, chh * .86, fs(3.6), OLIVE, a); csTree(cw * .84, chh * .86, fs(3.6), OLIVE, a);
  text('JEWS OF CONSCIENCE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EMPOWERED ALONGSIDE, NOT OVER', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SARA ROY · AMIRA HASS', fs(3), fs(4.5), { size: 3, a });
}
function sProphets(P) {
  const a = ramp(P, at('prophets', 0), at('prophets', .3)); if (a <= 0) return;
  const rise = ramp(P, at('prophets', .2), at('prophets', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.76 - .4 * rise), fs(4.2), '#e8b34b', a);
  csHill(cw * .26, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .76, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  const names = ['ISAIAH', 'JEREMIAH', 'AMOS', 'EZEKIEL'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('prophets', .2 + i * .12), at('prophets', .4 + i * .12)); if (t <= 0) continue;
    csFigure(cw * (.2 + i * .2), chh * .84, fs(1.9), TERRA, a * t);
    text(names[i], cw * (.2 + i * .2), chh * .95, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THE PROPHETS POINTED INWARD', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('HEALING TWO MARTYRED PEOPLES', cw / 2, chh * .98, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sRubenstein(P); sSixdays(P); sAfter(P); sCommandment(P); sDebate(P);
  sInvisible(P); sProgressive(P); sConstantinian(P); sWars(P);
  sCommandment615(P); sConscience(P); sProphets(P);
  paperTop(.6);
});
