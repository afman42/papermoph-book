/* story.js — Palestine Speaks, chapter 8 "Ghassan Andoni": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function psHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function psCow(x, y, s, col, a) {
  psBox(x - s * 1.1, y - s * 1.1, s * 2.2, s * 1.1, col, a);
  psBox(x + s * 1.1, y - s * 1.5, s * .7, s * .8, col, a);
  psBox(x - s * .9, y, s * .25, s * .8, col, a); psBox(x + s * .6, y, s * .25, s * .8, col, a);
  dot(x + s * 1.45, y - s * 1.1, s * .1, DEEP, a);
}

function sBeitsahour(P) {
  const a = win(P, at('beitsahour', 0), at('beitsahour', .25), at('border', 0), at('border', .25)); if (a <= 0) return;
  psBg('#f2e9d5', SAND);
  psHill(cw * .3, chh * .8, cw * .7, chh * .16, STONE, a * .55);
  psHill(cw * .75, chh * .8, cw * .6, chh * .13, STONE, a * .4);
  psHouse(cw * .42, chh * .48, cw * .16, chh * .2, PALE, a);
  psLine(cw * .5, chh * .48, cw * .5, chh * .34, TERRA, a, 3);
  psLine(cw * .47, chh * .4, cw * .53, chh * .4, TERRA, a, 3);
  dot(cw * .82, chh * .18, fs(1.6), '#e8b34b', a);
  psLine(cw * .82, chh * .11, cw * .82, chh * .25, '#e8b34b', a, 2);
  psLine(cw * .75, chh * .18, cw * .89, chh * .18, '#e8b34b', a, 2);
  text('BEIT SAHOUR · BORN 1956', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE SHEPHERDS\' TOWN', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('EAST OF BETHLEHEM', fs(3), fs(4.5), { size: 3, a });
}
function sBorder(P) {
  const a = win(P, at('border', 0), at('border', .25), at('quran', 0), at('quran', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  psLine(cw * .5, chh * .26, cw * .5, chh * .82, STONE, a, 3);
  psHouse(cw * .12, chh * .5, cw * .22, chh * .22, PALE, a);
  psHouse(cw * .2, chh * .56, cw * .16, chh * .16, PALE, a * .8);
  for (let i = 0; i < 3; i++) psBox(cw * (.6 + i * .11), chh * (.58 + (i % 2) * .05), cw * .09, chh * .14, '#8a8474', a);
  const sway = ramp(P, at('border', .3), at('border', .9));
  psFigure(lerp(cw * .38, cw * .62, sway), chh * .86, fs(1.8), TERRA, a);
  text('AMMAN · TWO WAYS OF LIFE', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"DO I BELONG HERE OR THERE?"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('ON THE BORDER', fs(3), fs(4.5), { size: 3, a });
}
function sQuran(P) {
  const a = win(P, at('quran', 0), at('quran', .25), at('shelling', 0), at('shelling', .25)); if (a <= 0) return;
  psBg('#efe6d0', SAND);
  const bx = cw * .5, by = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .18, by - chh * .1); ctx.lineTo(bx - cw * .18, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .18, by - chh * .1); ctx.lineTo(bx + cw * .18, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psLine(bx, by, bx, by + chh * .2, STONE, a, 2);
  psFigure(cw * .5, chh * .9, fs(1.8), TERRA, a);
  psFigure(cw * .82, chh * .88, fs(2.4), DEEP, a);
  text('THE ONLY CHRISTIAN KID', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ARGUING VERSES WITH THE TEACHER', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: OLIVE, a });
  chip('RELIGION CLASS', fs(3), fs(4.5), { size: 3, a });
}
function sShelling(P) {
  const a = win(P, at('shelling', 0), at('shelling', .25), at('civilwar', 0), at('civilwar', .25)); if (a <= 0) return;
  psBg('#d9d3c4', '#b8b0a0');
  psBox(0, chh * .76, cw, chh * .24, OLIVE, a * .55);
  const boom = ramp(P, at('shelling', .2), at('shelling', .7));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.18 + i * .2), y = chh * (.24 + (i % 2) * .12);
    dot(x, y, fs(1.6) * boom, '#e07b2e', a * boom);
    dot(x, y, fs(.8) * boom, RED, a * boom);
  }
  dot(cw * .5, chh * .82, fs(1.1), TERRA, a);
  psBox(cw * .46, chh * .82, cw * .09, chh * .04, TERRA, a);
  const bird = ramp(P, at('shelling', .6), at('shelling', .95));
  dot(cw * .66, chh * .7 - bird * chh * .1, fs(.8), SKYBLUE, a * bird);
  psLine(cw * .66, chh * .7 - bird * chh * .1, cw * .7, chh * .66 - bird * chh * .1, SKYBLUE, a * bird, 2);
  text('1967 · THE SHELLING BEGINS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('HE DOVE INTO A FIELD', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AGE ELEVEN', fs(3), fs(4.5), { size: 3, a });
}
function sCivilwar(P) {
  const a = win(P, at('civilwar', 0), at('civilwar', .25), at('detention', 0), at('detention', .25)); if (a <= 0) return;
  psBg('#232a33', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4149'; ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .84); ctx.quadraticCurveTo(cw * .5, chh * .22, cw * .86, chh * .84); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .84); ctx.quadraticCurveTo(cw * .5, chh * .44, cw * .7, chh * .84); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) psFigure(cw * (.38 + i * .06), chh * .84, fs(1.2), PALE, a * .9);
  text('BLACK SEPTEMBER · 1970', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('TWO NIGHTS IN THE CELLAR CAVE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('A CIVIL WAR', fs(3), fs(4.5), { size: 3, a });
}
function sDetention(P) {
  const a = win(P, at('detention', 0), at('detention', .25), at('terrorist', 0), at('terrorist', .25)); if (a <= 0) return;
  psBg('#f0dfba', '#e3cd9a');
  dot(cw * .84, chh * .16, fs(3), '#e8b34b', a);
  for (let i = 0; i < 6; i++) psLine(cw * (.12 + i * .15), chh * .38, cw * (.12 + i * .15), chh * .62, STONE, a, 2);
  psLine(cw * .1, chh * .44, cw * .9, chh * .44, STONE, a, 2);
  psLine(cw * .1, chh * .56, cw * .9, chh * .56, STONE, a, 2);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('detention', .2 + i * .08), at('detention', .35 + i * .08)); if (t <= 0) continue;
    psFigure(cw * (.2 + i * .15), chh * .84, fs(1.7), '#6b5a3e', a * t);
  }
  text('FOURTEEN DAYS IN THE DESERT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CHECKING SHOULDERS FOR RIFLE MARKS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('AGE FOURTEEN', fs(3), fs(4.5), { size: 3, a });
}
function sTerrorist(P) {
  const a = win(P, at('terrorist', 0), at('terrorist', .25), at('baghdad', 0), at('baghdad', .25)); if (a <= 0) return;
  psBg('#2a3138', DEEP);
  for (let i = 0; i < 5; i++) psLine(cw * (.2 + i * .15), chh * .3, cw * (.2 + i * .15), chh * .78, '#5a636e', a, 3);
  psFigure(cw * .5, chh * .78, fs(1.3), '#e8b34b', a);
  psFigure(cw * .3, chh * .8, fs(2.6), PALE, a); psFigure(cw * .7, chh * .8, fs(2.6), PALE, a);
  text('ARRESTED · 1972 · AGE SIXTEEN', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('"IT\'S LIKE A TINY TERRORIST"', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('FOUR MONTHS IN PRISON', fs(3), fs(4.5), { size: 3, a });
}
function sBaghdad(P) {
  const a = win(P, at('baghdad', 0), at('baghdad', .25), at('lebanon', 0), at('lebanon', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  psHouse(cw * .14, chh * .5, cw * .3, chh * .26, PALE, a);
  const cx = cw * .68, cy = chh * .48;
  dot(cx, cy, fs(1.4), TERRA, a);
  ring(cx, cy, fs(4.4), SKYBLUE, 2, a);
  ring(cx, cy, fs(4.4), OLIVE, 2, a * .7);
  dot(cx + fs(4.4), cy, fs(.8), SKYBLUE, a); dot(cx - fs(3.1), cy - fs(3.1), fs(.8), OLIVE, a); dot(cx - fs(3.1), cy + fs(3.1), fs(.8), TERRA, a);
  text('PHYSICS IN BAGHDAD', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"PARADISE"', cw / 2, chh * .9, { size: 3, align: 'center', fill: OLIVE, a });
  chip('SCIENCE FOR ANSWERS', fs(3), fs(4.5), { size: 3, a });
}
function sLebanon(P) {
  const a = win(P, at('lebanon', 0), at('lebanon', .25), at('interrogation', 0), at('interrogation', .25)); if (a <= 0) return;
  psBg('#d9d3c4', '#a8a090');
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a; ctx.fillStyle = '#7a7264'; ctx.beginPath();
    const x = cw * (.14 + i * .18);
    ctx.moveTo(x, chh * .78); ctx.lineTo(x + cw * .07, chh * .56); ctx.lineTo(x + cw * .14, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 3; i++) psBox(cw * (.68 + i * .09), chh * (.5 - i * .04), cw * .07, chh * (.28 + i * .04), '#5a5548', a);
  psFigure(cw * .55, chh * .84, fs(2.2), TERRA, a);
  text('LEBANON · 1976', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('GUARDING THE CAMPS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('"YOU DON\'T SHUT UP IN TIMES OF WAR"', fs(3), fs(4.5), { size: 3, a });
}
function sInterrogation(P) {
  const a = win(P, at('interrogation', 0), at('interrogation', .25), at('disobedience', 0), at('disobedience', .25)); if (a <= 0) return;
  psBg('#1c232e', DEEP);
  psLine(cw * .5, chh * .24, cw * .5, chh * .86, '#5a636e', a, 6);
  psFigure(cw * .5, chh * .84, fs(2.2), PALE, a);
  psLine(cw * .5, chh * .6, cw * .5, chh * .34, PALE, a, 3);
  psBox(cw * .465, chh * .44, cw * .07, chh * .09, '#3a3132', a);
  ring(cw * .5, chh * .33, fs(1), '#e8b34b', 2.5, a);
  text('FIVE DAYS STANDING', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('CUFFED TO A PIPE · A SACK OVER HIS HEAD', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('AL-MUSKUBIYA', fs(3), fs(4.5), { size: 3, a });
}
function sDisobedience(P) {
  const a = win(P, at('disobedience', 0), at('disobedience', .25), at('cows', 0), at('cows', .25)); if (a <= 0) return;
  psBg('#f2e9d5', SAND);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('disobedience', .2 + i * .07), at('disobedience', .4 + i * .07)); if (t <= 0) continue;
    const x = cw * (.16 + i * .11), y = chh * (.3 + t * .34);
    psBox(x, y, cw * .07, chh * .1, SKYBLUE, a * t * .85);
  }
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3;
    psFigure(cw * .5 + Math.cos(ang) * cw * .16, chh * .82 + Math.sin(ang) * chh * .04, fs(1.4), OLIVE, a);
  }
  text('FIRST INTIFADA · 1987', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ID CARDS THROWN OUT · TAX STRIKE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('TOTAL CIVIL DISOBEDIENCE', fs(3), fs(4.5), { size: 3, a });
}
function sCows(P) {
  const a = win(P, at('cows', 0), at('cows', .25), at('jailed', 0), at('jailed', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  psHill(cw * .5, chh * .78, cw * .8, chh * .2, STONE, a * .6);
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .78); ctx.quadraticCurveTo(cw * .5, chh * .5, cw * .64, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psCow(cw * .46, chh * .72, fs(2), '#ffffff', a); psCow(cw * .58, chh * .74, fs(1.7), '#d8cfc0', a);
  psCow(cw * .22, chh * .86, fs(2.2), '#ffffff', a); psCow(cw * .8, chh * .86, fs(2.2), '#d8cfc0', a);
  const heli = ramp(P, at('cows', .3), at('cows', .85));
  psBox(cw * (.2 + .4 * heli), chh * .22, cw * .09, chh * .045, DEEP, a);
  psLine(cw * (.16 + .4 * heli), chh * .2, cw * (.34 + .4 * heli), chh * .2, DEEP, a, 3);
  text('EIGHTEEN WANTED COWS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"HAVE YOU SEEN THIS COW?"', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('MILK FOR FREE', fs(3), fs(4.5), { size: 3, a });
}
function sJailed(P) {
  const a = win(P, at('jailed', 0), at('jailed', .25), at('ism', 0), at('ism', .25)); if (a <= 0) return;
  psBg('#2a3138', DEEP);
  for (let i = 0; i < 6; i++) psLine(cw * (.14 + i * .145), chh * .28, cw * (.14 + i * .145), chh * .8, '#5a636e', a, 3);
  psFigure(cw * .5, chh * .78, fs(2.2), PALE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('jailed', .3 + i * .12), at('jailed', .42 + i * .12));
    dot(cw * (.14 + i * .24), chh * .2, fs(1.3), '#ffffff', a * t * (1 - t) * 4 * .25);
  }
  text('NINE TIMES IN JAIL', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('ABOUT FOUR YEARS IN ALL', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('DAY ARREST', fs(3), fs(4.5), { size: 3, a });
}
function sIsm(P) {
  const a = win(P, at('ism', 0), at('ism', .25), at('quiet', 0), at('quiet', .25)); if (a <= 0) return;
  psBg('#e3ecf2', SAND);
  psBox(cw * .7, chh * .58, cw * .2, chh * .1, DEEP, a);
  psBox(cw * .76, chh * .5, cw * .1, chh * .08, DEEP, a);
  psLine(cw * .86, chh * .54, cw * .95, chh * .5, DEEP, a, 4);
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('ism', .2 + i * .06), at('ism', .35 + i * .06)); if (t <= 0) continue;
    psFigure(cw * (.1 + i * .065), chh * .84, fs(1.7), i % 3 ? OLIVE : TERRA, a * t);
  }
  const flag = ramp(P, at('ism', .55), at('ism', .9));
  psLine(cw * .38, chh * .84, cw * .38, chh * .44, STONE, a, 3);
  psBox(cw * .38, chh * .44, cw * .1 * flag, chh * .07, OLIVE, a * flag);
  text('INTERNATIONAL SOLIDARITY MOVEMENT', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('SOME 7,000 INTERNATIONALS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SECOND INTIFADA · 2000', fs(3), fs(4.5), { size: 3, a });
}
function sQuiet(P) {
  const a = ramp(P, at('quiet', 0), at('quiet', .3)); if (a <= 0) return;
  const rise = ramp(P, at('quiet', .2), at('quiet', .9));
  psBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .4 * rise), fs(4.5), '#e8b34b', a);
  psHouse(cw * .12, chh * .52, cw * .24, chh * .24, PALE, a);
  psFigure(cw * .62, chh * .86, fs(2.2), TERRA, a);
  psTree(cw * .82, chh * .88, fs(4), OLIVE, a);
  text('BACK TO THE UNIVERSITY', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"HOPE MOVED US · DESPERATION MOVED US"', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sBeitsahour(P); sBorder(P); sQuran(P); sShelling(P); sCivilwar(P); sDetention(P);
  sTerrorist(P); sBaghdad(P); sLebanon(P); sInterrogation(P); sDisobedience(P); sCows(P);
  sJailed(P); sIsm(P); sQuiet(P);
  paperTop(.6);
});
