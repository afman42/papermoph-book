/* story.js — The Punishment of Gaza, "12. The Lights Have All Been Turned Off": one scene per step, drawn from P alone. */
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
function pgLamp(x, y, lit, a) {
  pgLine(x, y - fs(6), x, y - fs(1.6), STONE, a, 2);
  dot(x, y, fs(1.7), lit > .5 ? '#e8b34b' : '#4a5058', a);
  if (lit > 0) dot(x, y, fs(3.2), '#e8b34b', a * lit * .35);
}

function sGloom(P) {
  const a = win(P, at('gloom', 0), at('gloom', .25), at('winograd', 0), at('winograd', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgBox(0, chh * .8, cw, chh * .2, '#0d0908', a);
  const out = ramp(P, at('gloom', .3), at('gloom', .9));
  pgLamp(cw * .3, chh * .44, 1 - out, a);
  pgLamp(cw * .5, chh * .44, 1 - out * .7, a);
  pgLamp(cw * .7, chh * .44, 1 - out * .4, a);
  text('FEBRUARY 2008 · ONE WEEK', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THREE MORE LIGHTS TURNED OFF', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE MORAL GLOOM', fs(3), fs(4.5), { size: 3, a });
}
function sWinograd(P) {
  const a = win(P, at('winograd', 0), at('winograd', .25), at('war', 0), at('war', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .3, chh * .28, cw * .4, chh * .48, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * .28, cw * .4, chh * .48); ctx.globalAlpha = 1;
  text('WINOGRAD', cw * .5, chh * .38, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('REPORT', cw * .5, chh * .44, { size: 3, align: 'center', fill: '#3a3a32', a });
  const blank = ramp(P, at('winograd', .3), at('winograd', .8));
  text('?', cw * .5, chh * .62, { size: 5, align: 'center', fill: RED, a: a * blank });
  text('THE FIRST QUESTION, UNASKED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WAS THE WAR JUSTIFIED?', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE WINOGRAD REPORT', fs(3), fs(4.5), { size: 3, a });
}
function sWar(P) {
  const a = win(P, at('war', 0), at('war', .25), at('court', 0), at('court', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const tip = ramp(P, at('war', .2), at('war', .85));
  const cx = cw * .5, cy = chh * .4;
  pgLine(cx, cy, cx, chh * .78, STONE, a, 4);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tip * .35);
  pgLine(-cw * .3, 0, cw * .3, 0, STONE, a, 4);
  ctx.restore();
  pgBox(cw * .14, chh * .34 + chh * .1 * tip, cw * .12, chh * .08, OLIVE, a);
  pgBox(cw * .74, chh * .34 - chh * .06 * tip, cw * .12, chh * .14, RED, a);
  text('TWO SOLDIERS', cw * .2, chh * .58, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('1,000 DEAD', cw * .8, chh * .58, { size: 2.4, align: 'center', fill: RED, a });
  text('"NOT CONCLUDED UNJUSTIFIED"', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WAR AS THE FIRST RESPONSE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE BALANCE TIPS', fs(3), fs(4.5), { size: 3, a });
}
function sCourt(P) {
  const a = win(P, at('court', 0), at('court', .25), at('needs', 0), at('needs', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .18, chh * .5, cw * .64, chh * .1, '#8a6f4d', a);
  for (let i = 0; i < 5; i++) pgFigure(cw * (.26 + i * .12), chh * .5, fs(1.6), DEEP, a);
  const dim = ramp(P, at('court', .25), at('court', .85));
  const labels = ['FUEL', 'WATER', 'POWER'];
  for (let i = 0; i < 3; i++) {
    const x = cw * (.26 + i * .24);
    pgBox(x - cw * .07, chh * .7, cw * .14, chh * .16, '#ffffff', a);
    pgBox(x - cw * .07, chh * (.7 + .16 * dim), cw * .14, chh * .16 * (1 - dim), SKYBLUE, a);
    text(labels[i], x, chh * .92, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  }
  text('THE SUPREME COURT RULES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"HUMANITARIAN NEEDS" MET', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE RULING', fs(3), fs(4.5), { size: 3, a });
}
function sNeeds(P) {
  const a = win(P, at('needs', 0), at('needs', .25), at('punishment', 0), at('punishment', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  pgHouse(cw * .16, chh * .5, cw * .3, chh * .3, '#4a5058', a);
  pgBox(cw * .26, chh * .58, fs(2.4), fs(2.4), '#e8b34b', a * .25);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('needs', .15 + i * .12), at('needs', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.56 + i * .1);
    pgFigure(x, chh * .86, fs(1.9), PALE, a * t);
    pgBox(x + fs(1.2), chh * .72, fs(1.6), fs(2.2), '#e07b2e', a * t);
  }
  text('JERRYCANS FROM EGYPT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('CHILDREN · THE INFIRM · THE ELDERLY', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE COLD DARK ROOM', fs(3), fs(4.5), { size: 3, a });
}
function sPunishment(P) {
  const a = win(P, at('punishment', 0), at('punishment', .25), at('law', 0), at('law', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .38;
  pgLine(cx, cy, cx, chh * .76, STONE, a, 4);
  pgLine(cx - cw * .3, cy, cx + cw * .3, cy, STONE, a, 4);
  pgBox(cx - cw * .36, cy + chh * .06, cw * .12, chh * .1, OLIVE, a);
  pgBox(cx + cw * .24, cy + chh * .06, cw * .12, chh * .1, RED, a);
  text('1.5 MILLION', cx - cw * .3, cy + chh * .24, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('QASSAMS', cx + cw * .3, cy + chh * .24, { size: 2.3, align: 'center', fill: RED, a });
  const stamp = ramp(P, at('punishment', .35), at('punishment', .8));
  ctx.save(); ctx.translate(cx, chh * .62); ctx.rotate(-.18);
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(-cw * .24, -fs(2.4), cw * .48, fs(4.8)); ctx.globalAlpha = 1;
  text('ARTICLE 33', 0, fs(1), { size: 2.8, align: 'center', fill: RED, a: a * stamp });
  ctx.restore();
  text('COLLECTIVE PUNISHMENT, AUTHORIZED', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('FORBIDDEN BY THE GENEVA CONVENTION', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE SCALE', fs(3), fs(4.5), { size: 3, a });
}
function sLaw(P) {
  const a = win(P, at('law', 0), at('law', .25), at('mazuz', 0), at('mazuz', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .14, chh * .3, cw * .32, chh * .18, '#ffffff', a);
  pgBox(cw * .54, chh * .3, cw * .32, chh * .18, '#ffffff', a);
  text('"WITHIN THE', cw * .3, chh * .38, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('FRAMEWORK OF LAW"', cw * .3, chh * .43, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('"FIGHTING', cw * .7, chh * .38, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('FOR ITS LIFE"', cw * .7, chh * .43, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  const crack = ramp(P, at('law', .3), at('law', .85));
  pgLine(cw * .24, chh * .3, cw * .34, chh * .48, RED, a * crack, 2.5);
  pgLine(cw * .64, chh * .3, cw * .74, chh * .48, RED, a * crack, 2.5);
  text('WHICH LAW?', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('NOT INTERNATIONAL LAW', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE SANCTIMONIOUS WORDS', fs(3), fs(4.5), { size: 3, a });
}
function sMazuz(P) {
  const a = win(P, at('mazuz', 0), at('mazuz', .25), at('suspicion', 0), at('suspicion', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .3, chh * .3, cw * .4, chh * .46, '#c9a86a', a);
  pgBox(cw * .3, chh * .3, cw * .16, chh * .06, '#b3924f', a);
  for (let i = 0; i < 13; i++) {
    const t = ramp(P, at('mazuz', .15 + i * .04), at('mazuz', .3 + i * .04)); if (t <= 0) continue;
    dot(cw * (.36 + (i % 5) * .07), chh * (.46 + Math.floor(i / 5) * .09), fs(.8), DEEP, a * t);
  }
  const late = ramp(P, at('mazuz', .55), at('mazuz', .9));
  ctx.save(); ctx.translate(cw * .5, chh * .68); ctx.rotate(-.12);
  text('TOO LATE', 0, 0, { size: 3, align: 'center', fill: RED, a: a * late });
  ctx.restore();
  text('THIRTEEN KILLED BY POLICE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO INVESTIGATION, SAYS MAZUZ', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CLOSED FILE', fs(3), fs(4.5), { size: 3, a });
}
function sSuspicion(P) {
  const a = win(P, at('suspicion', 0), at('suspicion', .25), at('elsewhere', 0), at('elsewhere', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .16, chh * .34, cw * .26, chh * .36, '#ffffff', a);
  pgBox(cw * .58, chh * .34, cw * .26, chh * .36, '#c9a86a', a);
  const open = ramp(P, at('suspicion', .2), at('suspicion', .7));
  pgBox(cw * .16, chh * .34, cw * .26 * (1 - open * .8), chh * .36, '#e3dbc8', a);
  text('OPENED', cw * .29, chh * .8, { size: 2.5, align: 'center', fill: OLIVE, a });
  text('CLOSED', cw * .71, chh * .8, { size: 2.5, align: 'center', fill: RED, a });
  text('?', cw * .5, chh * .28, { size: 5, align: 'center', fill: RED, a });
  text('HAD THE DEAD BEEN JEWISH?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE WELL-FOUNDED SUSPICION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TWO FILES', fs(3), fs(4.5), { size: 3, a });
}
function sElsewhere(P) {
  const a = win(P, at('elsewhere', 0), at('elsewhere', .25), at('dark', 0), at('dark', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgBox(cw * .485, chh * .3, cw * .03, chh * .56, STONE, a);
  const signs = [['SUPREME COURT', cw * .3], ['WINOGRAD', cw * .7], ['ATTORNEY GENERAL', cw * .3]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('elsewhere', .15 + i * .15), at('elsewhere', .35 + i * .15)); if (t <= 0) continue;
    const y = chh * (.34 + i * .13);
    pgBox(signs[i][1] - cw * .16, y, cw * .32, chh * .09, '#4a5058', a * t);
    text(signs[i][0], signs[i][1], y + chh * .06, { size: 2.1, align: 'center', fill: PALE, a: a * t * .8 });
  }
  text('WHO ELSE CAN THEY TURN TO?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('EVERY SIGNPOST DARK', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE SIGNPOSTS', fs(3), fs(4.5), { size: 3, a });
}
function sDark(P) {
  const a = ramp(P, at('dark', 0), at('dark', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  for (let i = 0; i < 6; i++) {
    const x = cw * (.1 + i * .15);
    pgHouse(x, chh * .56, cw * .11, chh * .22, '#3a4149', a);
    const lit = 1 - ramp(P, at('dark', .1 + i * .1), at('dark', .3 + i * .1));
    pgBox(x + cw * .035, chh * .63, fs(1.8), fs(1.8), '#e8b34b', a * lit);
  }
  pgBox(0, chh * .84, cw, chh * .16, '#0d0908', a);
  text('ONE WINDOW AFTER ANOTHER', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('THEIR LIGHTS HAVE ALL BEEN TURNED OFF', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE DARK STREET', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sGloom(P); sWinograd(P); sWar(P); sCourt(P); sNeeds(P); sPunishment(P);
  sLaw(P); sMazuz(P); sSuspicion(P); sElsewhere(P); sDark(P);
  paperTop(.6);
});
