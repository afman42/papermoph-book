/* story.js — The Punishment of Gaza, column 30 "War By Any Other Name": one scene per step, drawn from P alone. */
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
function pgCandle(x, y, s, a, lit) {
  pgBox(x - s * .16, y - s, s * .32, s, PALE, a);
  if (lit > 0) dot(x, y - s * 1.18, s * .22 * lit, AMBER, a * lit);
}

function sLaundering(P) {
  const a = win(P, at('laundering', 0), at('laundering', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const px = cw * .32, py = chh * .3, pw = cw * .36, ph = chh * .34;
  pgBox(px, py, pw, ph, '#7a7264', a);
  const press = ramp(P, at('laundering', .2), at('laundering', .8));
  pgBox(px + fs(2), py + ph * .12 + ph * .3 * press, pw - fs(4), ph * .12, '#5a544a', a);
  const stains = ['KILLING', 'OCCUPATION', 'SIEGE'];
  const clean = ['"WAR"', '"LIBERATION"', '"SECURITY"'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('laundering', .2 + i * .15), at('laundering', .45 + i * .15)); if (t <= 0) continue;
    text(stains[i], cw * .14, chh * (.38 + i * .14), { size: 2.4, align: 'center', fill: '#6b5a48', a: a * t * (1 - press) });
    text(clean[i], cw * .86, chh * (.38 + i * .14), { size: 2.4, align: 'center', fill: TERRA, a: a * t * press });
  }
  text('WORDS DO NOT KILL —', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BUT THEY EASE THE WORK OF KILLING', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('DRY CLEANING EXPRESS', fs(3), fs(4.5), { size: 3, a });
}
function sCastLead(P) {
  const a = win(P, at('castlead', 0), at('castlead', .25), at('dictionary', 0), at('dictionary', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const lit = ramp(P, at('castlead', .15), at('castlead', .9));
  for (let i = 0; i < 9; i++) {
    const t = clamp(lit * 9 - i, 0, 1);
    pgCandle(cw * (.22 + i * .07), chh * .66, fs(3.2), a, t);
  }
  pgBox(cw * .18, chh * .66, cw * .64, fs(1.2), STONE, a);
  pgFigure(cw * .82, chh * .84, fs(2.2), PALE, a);
  text('"MY FATHER LIT ME CANDLES…"', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('NAMED FROM A POEM BY BIALIK', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('OPERATION "CAST LEAD"', fs(3), fs(4.5), { size: 3, a });
}
function sDictionary(P) {
  const a = win(P, at('dictionary', 0), at('dictionary', .25), at('naming', 0), at('naming', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const bx = cw * .2, by = chh * .26, bw = cw * .6, bh = chh * .44;
  pgBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  text('WAR, n.', bx + fs(3), by + fs(6), { size: 3.4, fill: '#3a3a32', a, weight: 'bold' });
  text('an armed clash between armies;', bx + fs(3), by + fs(11), { size: 2.3, fill: '#3a3a32', a });
  text('a conflict between states…', bx + fs(3), by + fs(15), { size: 2.3, fill: '#3a3a32', a });
  const fade = ramp(P, at('dictionary', .3), at('dictionary', .8));
  for (let i = 0; i < 4; i++) pgFigure(cw * (.3 + i * .06), chh * .88, fs(2), OLIVE, a);
  for (let i = 0; i < 4; i++) pgFigure(cw * (.62 + i * .06), chh * .88, fs(2), STONE, a * (1 - fade * .85));
  text('WHICH ARMY IS FIGHTING US?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BARELY HALF A NATION — STILL, WAR', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE DICTIONARY OBJECTS', fs(3), fs(4.5), { size: 3, a });
}
function sNaming(P) {
  const a = win(P, at('naming', 0), at('naming', .25), at('victory', 0), at('victory', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const px = cw * .22, py = chh * .3, pw = cw * .56, ph = chh * .3;
  pgBox(px, py, pw, ph, '#8a6f4d', a);
  pgBox(px + fs(2), py + fs(2), pw - fs(4), ph - fs(4), '#a5875f', a);
  const etch = ramp(P, at('naming', .25), at('naming', .85));
  text('THE FIRST GAZA WAR ?', cw / 2, py + ph * .58, { size: 3.2, align: 'center', fill: '#3a2f22', a: a * etch });
  pgFigure(cw * .3, chh * .86, fs(2), OLIVE, a); pgFigure(cw * .5, chh * .86, fs(2), OLIVE, a); pgFigure(cw * .7, chh * .86, fs(2), OLIVE, a);
  text('A COMMITTEE WILL CONVENE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SURELY IT WILL NOT BE THE LAST', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('STILL NAMELESS', fs(3), fs(4.5), { size: 3, a });
}
function sVictory(P) {
  const a = win(P, at('victory', 0), at('victory', .25), at('enemy', 0), at('enemy', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const cols = [OLIVE, SKYBLUE, AMBER, TERRA];
  const goals = ['STOP THE ROCKETS', 'STOP THE SMUGGLING', 'THE TUNNELS', 'PRESSURE EGYPT'];
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.ellipse(cx, cy, cw * .16, chh * .1, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  dot(cx + cw * .17, cy - chh * .04, fs(1.8), OLIVE, a);
  pgLine(cx - cw * .15, cy, cx - cw * .24, cy - chh * .07, OLIVE, a, 4);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('victory', .15 + i * .18), at('victory', .35 + i * .18)); if (t <= 0) continue;
    text(goals[i], cw / 2, chh * (.7 + i * .07), { size: 2.3, align: 'center', fill: cols[i], a: a * t });
  }
  text('HEROISM · SACRIFICE · VICTORY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WIN OVER WHOM? JUST WIN.', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('GOALS CHANGE COLOR', fs(3), fs(4.5), { size: 3, a });
}
function sEnemy(P) {
  const a = win(P, at('enemy', 0), at('enemy', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  const grow = ramp(P, at('enemy', .15), at('enemy', .8));
  pgFigure(cw * .3, chh * .84, fs(2.4 + 2.4 * grow), AMBER, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('enemy', .3 + i * .12), at('enemy', .5 + i * .12)); if (t <= 0) continue;
    text('★', cw * (.26 + i * .045), chh * (.62 - .1 * grow), { size: 2.2, align: 'center', fill: AMBER, a: a * t });
  }
  pgHouse(cw * .6, chh * .56, cw * .22, chh * .24, '#4a5058', a);
  pgBox(cw * .64, chh * .44, cw * .03, chh * .1, RED, a * grow);
  text('"CHIEF OF STAFF"', cw * .3, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('A UNIVERSITY = A WEAPONS LAB?', cw * .71, chh * .2, { size: 2.5, align: 'center', fill: PALE, a });
  text('INFLATE THE ENEMY, SWEETEN THE VICTORY', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('UPGRADING THE ENEMY', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('songs', 0), at('songs', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.12 + i * .28);
    pgBox(x, chh * .32, cw * .22, chh * .28, '#3a4149', a);
    pgFigure(x + cw * .11, chh * .54, fs(2), PALE, a);
    pgLine(x + cw * .11 - fs(1.6), chh * .44, x + cw * .11 + fs(1.6), chh * .44, RED, a, 3);
  }
  const hush = ramp(P, at('silence', .3), at('silence', .8));
  pgFigure(cw * .5, chh * .86, fs(2.6), PALE, a);
  pgLine(cw * .5, chh * .72, cw * .5, chh * .66, PALE, a * hush, 3);
  text('EVERY SCREEN: THE SAME BRIEFING', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('IN WAR, SILENCE IS OBLIGATORY', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('KEEP SILENT', fs(3), fs(4.5), { size: 3, a });
}
function sSongs(P) {
  const a = win(P, at('songs', 0), at('songs', .25), at('distanced', 0), at('distanced', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  const bx = cw * .16, by = chh * .3;
  pgBox(bx, by, cw * .3, chh * .4, '#ffffff', a);
  text('♪', bx + cw * .08, by + chh * .16, { size: 5, align: 'center', fill: STONE, a });
  text('"NASSER IS WAITING', bx + cw * .15, by + chh * .3, { size: 2, align: 'center', fill: '#6b5a48', a });
  text('FOR RABIN…"', bx + cw * .15, by + chh * .36, { size: 2, align: 'center', fill: '#6b5a48', a });
  const t = ramp(P, at('songs', .25), at('songs', .8));
  pgBox(cw * .56, by, cw * .3, chh * .4, '#ffffff', a * t);
  text('♪', cw * .64, by + chh * .16, { size: 5, align: 'center', fill: TERRA, a: a * t });
  text('"HAMAS IS SCREAMING', cw * .71, by + chh * .3, { size: 2, align: 'center', fill: TERRA, a: a * t });
  text('AS EXPECTED"', cw * .71, by + chh * .36, { size: 2, align: 'center', fill: TERRA, a: a * t });
  text('WAR BREEDS SONGS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE FIRST SONG OF THIS WAR', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A NEW RHYME', fs(3), fs(4.5), { size: 3, a });
}
function sDistanced(P) {
  const a = win(P, at('distanced', 0), at('distanced', .25), at('euphemisms', 0), at('euphemisms', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', '#b8b0a0');
  pgLine(cw * .12, chh * .82, cw * .88, chh * .82, '#5a544a', a, 3);
  pgLine(cw * .12, chh * .86, cw * .88, chh * .86, '#5a544a', a, 3);
  const slide = ramp(P, at('distanced', .2), at('distanced', .85));
  pgHouse(cw * (.2 + .3 * slide), chh * .58, cw * .16, chh * .2, PALE, a);
  dot(cw * (.24 + .3 * slide), chh * .8, fs(1), DEEP, a); dot(cw * (.32 + .3 * slide), chh * .8, fs(1), DEEP, a);
  for (let i = 0; i < 4; i++) pgBox(cw * (.62 + i * .06), chh * (.76 - (i % 2) * .03), fs(2.4), fs(1.6), STONE, a * .8);
  pgLine(cw * .88, chh * .3, cw * .88, chh * .86, RED, a, 3);
  text('BORDER', cw * .88, chh * .26, { size: 2.4, align: 'center', fill: RED, a });
  text('"DISTANCED FROM THE BORDER"', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('MOST WERE ALREADY RUBBLE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('RAFAH · PHILADELPHI', fs(3), fs(4.5), { size: 3, a });
}
function sEuphemisms(P) {
  const a = win(P, at('euphemisms', 0), at('euphemisms', .25), at('humanitarian', 0), at('humanitarian', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const words = ['"LIBERATED"', '"ADMINISTRATIVE DETENTION"', '"NEIGHBOR PROCEDURE"', '"RULES OF ENGAGEMENT"', '"TICKING BOMBS"'];
  for (let i = 0; i < words.length; i++) {
    const t = ramp(P, at('euphemisms', .12 + i * .14), at('euphemisms', .3 + i * .14)); if (t <= 0) continue;
    const y = chh * (.3 + i * .12);
    pgBox(cw * (.2 + i * .05), y, cw * .55, chh * .09, PALE, a * t);
    text(words[i], cw * (.475 + i * .05), y + chh * .065, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('A LADDER OF RENAMED KILLINGS', cw / 2, chh * .17, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A DEAD SIX-YEAR-OLD = A "YOUTH"', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('DOUBLESPEAK', fs(3), fs(4.5), { size: 3, a });
}
function sHumanitarian(P) {
  const a = win(P, at('humanitarian', 0), at('humanitarian', .25), at('refugees', 0), at('refugees', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  pgBox(cw * .47, chh * .3, fs(1.2), chh * .4, '#5a544a', a);
  pgBox(cw * .3, chh * .3, cw * .4, chh * .12, OLIVE, a);
  text('HUMANITARIAN CORRIDOR', cw / 2, chh * .385, { size: 2.4, align: 'center', fill: PALE, a });
  pgBox(0, chh * .7, cw, chh * .06, STONE, a * .8);
  const walk = ramp(P, at('humanitarian', .2), at('humanitarian', .9));
  pgFigure(cw * (.2 + .25 * walk), chh * .9, fs(2), TERRA, a);
  pgFigure(cw * (.34 + .25 * walk), chh * .9, fs(1.5), TERRA, a);
  pgFigure(cw * (.72 - .1 * walk), chh * .9, fs(2), OLIVE, a);
  text('"ACTIVIST"', cw * (.72 - .1 * walk), chh * .58, { size: 2.2, align: 'center', fill: RED, a });
  text('A CORRIDOR TO NOWHERE', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('EVERY POSTMAN A TARGET?', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('"HUMANITARIAN"', fs(3), fs(4.5), { size: 3, a });
}
function sRefugees(P) {
  const a = ramp(P, at('refugees', 0), at('refugees', .3)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  pgHill(cw * .3, chh * .9, cw * .7, chh * .14, '#3a2f28', a);
  pgHill(cw * .78, chh * .9, cw * .6, chh * .11, '#33291f', a);
  const stamps = ramp(P, at('refugees', .2), at('refugees', .9));
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('refugees', .15 + i * .1), at('refugees', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + i * .13);
    pgFigure(x, chh * .84, fs(2), PALE, a * t);
    dot(x + fs(1.6), chh * .72, fs(1), AMBER, a * t);
  }
  text('REFUGEES', cw / 2, chh * .3, { size: 4.6, align: 'center', fill: PALE, a });
  text('× 2', cw * .66, chh * .3, { size: 3, align: 'center', fill: AMBER, a: a * clamp(stamps * 2 - .5, 0, 1) });
  text('× 3', cw * .74, chh * .3, { size: 3, align: 'center', fill: AMBER, a: a * clamp(stamps * 2 - 1.2, 0, 1) });
  text('TENS OF THOUSANDS, HOMELESS AGAIN', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('NOWHERE TO GO TO ESCAPE THE "WAR"', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sLaundering(P); sCastLead(P); sDictionary(P); sNaming(P); sVictory(P); sEnemy(P);
  sSilence(P); sSongs(P); sDistanced(P); sEuphemisms(P); sHumanitarian(P); sRefugees(P);
  paperTop(.6);
});
