/* story.js — The Palestine Laboratory, Conclusion: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#10161f', STEEL = '#7d9bb3', SIGNAL = '#c0392b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function plBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function plBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function plLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function plFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function plHouse(x, y, w, h, col, a) {
  plBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = SIGNAL; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function plDrone(x, y, s, col, a) {
  plBox(x - s, y - s * .18, s * 2, s * .36, col, a);
  plLine(x - s, y, x - s * 1.5, y - s * .5, col, a, 2.5);
  plLine(x + s, y, x + s * 1.5, y - s * .5, col, a, 2.5);
  plLine(x - s * 1.9, y - s * .5, x - s * 1.1, y - s * .5, col, a, 3);
  plLine(x + s * 1.1, y - s * .5, x + s * 1.9, y - s * .5, col, a, 3);
  dot(x, y + s * .3, s * .22, SIGNAL, a);
}
function plHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sLevy(P) {
  const a = win(P, at('levy', 0), at('levy', .25), at('pacification', 0), at('pacification', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .26, chh * .26, cw * .48, chh * .42, PALE, a);
  for (let i = 0; i < 5; i++) plBox(cw * .3, chh * (.31 + i * .065), cw * .4, chh * .032, STONE, a * .8);
  plDrone(cw * .5, chh * .8, fs(1.8), STEEL, a);
  plLine(cw * .5, chh * .68, cw * .5, chh * .76, SIGNAL, a, 2.5);
  text('LEVY · 2022', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('DRONES CANNOT BUY SUPPORT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE LESSON OF UKRAINE', fs(3), fs(4.5), { size: 3, a });
}
function sPacification(P) {
  const a = win(P, at('pacification', 0), at('pacification', .25), at('climate', 0), at('climate', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .45);
  plDrone(cw * .3, chh * .36, fs(2.2), STEEL, a);
  plDrone(cw * .68, chh * .3, fs(1.6), STEEL, a * .8);
  const t = ramp(P, at('pacification', .3), at('pacification', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .22);
    plBox(x, chh * .66, cw * .13, chh * .13, '#2a3947', a * t);
    plLine(x + cw * .065, chh * .66, cw * .3, chh * .42, '#e8b34b', a * t * .7, 1.5);
  }
  text('"GLOBAL PACIFICATION INDUSTRY"', cw / 2, chh * .15, { size: 2.7, align: 'center', fill: PALE, a });
  text('TESTED HERE · SOLD EVERYWHERE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('HALPER\'S TERM', fs(3), fs(4.5), { size: 3, a });
}
function sClimate(P) {
  const a = win(P, at('climate', 0), at('climate', .25), at('settlers2050', 0), at('settlers2050', .25)); if (a <= 0) return;
  plBg('#3a2e22', '#1c1410');
  dot(cw * .82, chh * .2, fs(3.6), '#e8b34b', a);
  const rise = ramp(P, at('climate', .2), at('climate', .85));
  plBox(cw * .12, chh * .78 - chh * .3 * rise, cw * .76, chh * .3 * rise, STONE, a);
  plDrone(cw * .3, chh * .34, fs(1.7), STEEL, a);
  ring(cw * .3, chh * .44, fs(3), SIGNAL, 1.5, a * rise);
  text('$68 BILLION BY 2025', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('HIGHER WALLS · BIOMETRIC BORDERS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE CLIMATE MARKET', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers2050(P) {
  const a = win(P, at('settlers2050', 0), at('settlers2050', .25), at('elastic', 0), at('elastic', .25)); if (a <= 0) return;
  plBg('#e9dfc8', SAND);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('settlers2050', .15 + i * .09), at('settlers2050', .3 + i * .09)); if (t <= 0) continue;
    const x = cw * (.1 + i * .15), y = chh * (.7 - (i % 2) * .05);
    plHill(x, y + chh * .1, cw * .17, chh * .09, STONE, a * t * .6);
    plHouse(x - cw * .035, y - chh * .1 * t, cw * .07, chh * .09 * t, PALE, a * t);
  }
  text('1.1 MILLION BY 2050', cw / 2, chh * .17, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('YET UNDER 47% OF THE WHOLE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE PROJECTION', fs(3), fs(4.5), { size: 3, a });
}
function sElastic(P) {
  const a = win(P, at('elastic', 0), at('elastic', .25), at('hazony', 0), at('hazony', .25)); if (a <= 0) return;
  plBg('#efe6d0', SAND);
  const creep = ramp(P, at('elastic', .2), at('elastic', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = SIGNAL; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .3);
  ctx.quadraticCurveTo(cw * (.3 + .2 * creep), chh * (.5 + .1 * creep), cw * (.5 + .15 * creep), chh * .45);
  ctx.quadraticCurveTo(cw * (.68 + .1 * creep), chh * .4, cw * .9, chh * (.55 + .12 * creep));
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) plHouse(cw * (.2 + i * .24), chh * .68, cw * .1, chh * .11, PALE, a);
  text('ELASTIC FRONTIERS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CREEPING AROUND VILLAGES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('WEIZMAN', fs(3), fs(4.5), { size: 3, a });
}
function sHazony(P) {
  const a = win(P, at('hazony', 0), at('hazony', .25), at('said', 0), at('said', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .3, chh * .24, cw * .4, chh * .46, PALE, a);
  text('THE VIRTUE', cw * .5, chh * .38, { size: 3, align: 'center', fill: DEEP, a });
  text('OF NATIONALISM', cw * .5, chh * .46, { size: 3, align: 'center', fill: DEEP, a });
  text('2019', cw * .5, chh * .54, { size: 2.4, align: 'center', fill: STONE, a });
  const t = ramp(P, at('hazony', .3), at('hazony', .7));
  plBox(cw * .36, chh * .58, cw * .28, chh * .05, SIGNAL, a * t);
  text('PALESTINIANS: ONCE', cw * .5, chh * .615, { size: 2.2, align: 'center', fill: PALE, a: a * t });
  text('MAJORITY RULE · MINORITY CARVE-OUTS', cw / 2, chh * .15, { size: 2.6, align: 'center', fill: PALE, a });
  text('A FRIGHTENING PICTURE FOR MINORITIES', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('HAZONY', fs(3), fs(4.5), { size: 3, a });
}
function sSaid(P) {
  const a = win(P, at('said', 0), at('said', .25), at('incitement', 0), at('incitement', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plFigure(cw * .42, chh * .78, fs(3), PALE, a);
  const sh = ramp(P, at('said', .25), at('said', .8));
  ctx.globalAlpha = a * sh * .45; ctx.fillStyle = '#05080d';
  ctx.fillRect(cw * .52, chh * .4, fs(2.2), chh * .38); ctx.globalAlpha = 1;
  dot(cw * .52 + fs(1.1), chh * .36, fs(1.3), '#05080d', a * sh * .45);
  text('EDWARD SAID · 1986', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"WE\'RE A SHADOW"', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('NO MILITARY OPTION', fs(3), fs(4.5), { size: 3, a });
}
function sIncitement(P) {
  const a = win(P, at('incitement', 0), at('incitement', .25), at('transfer', 0), at('transfer', .25)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  plBox(cw * .38, chh * .58, cw * .24, chh * .2, '#2a3947', a);
  plFigure(cw * .5, chh * .58, fs(2.6), PALE, a);
  const t = ramp(P, at('incitement', .3), at('incitement', .7));
  ring(cw * .74, chh * .4, fs(3), SIGNAL, 3, a * t);
  dot(cw * .74, chh * .4, fs(2), SIGNAL, a * t);
  text('THE BUTTON', cw * .74, chh * .55, { size: 2.4, align: 'center', fill: SIGNAL, a: a * t });
  text('"REMEMBER \'48"', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('ANOTHER NAKBA, THREATENED ALOUD', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('FROM THE PODIUM', fs(3), fs(4.5), { size: 3, a });
}
function sTransfer(P) {
  const a = win(P, at('transfer', 0), at('transfer', .25), at('divest', 0), at('divest', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const grow = ramp(P, at('transfer', .2), at('transfer', .85));
  plBox(cw * .18, chh * .72 - chh * .3 * grow, cw * .26, chh * .3 * grow, SIGNAL, a * .85);
  text('~50%', cw * .31, chh * .36, { size: 3.6, align: 'center', fill: PALE, a });
  text('BACK TRANSFER', cw * .31, chh * .82, { size: 2.4, align: 'center', fill: SIGNAL, a });
  plBox(cw * .56, chh * .4, cw * .28, chh * .2, PALE, a);
  text('NOV 2022', cw * .7, chh * .48, { size: 2.8, align: 'center', fill: DEEP, a });
  text('FAR-RIGHT COALITION', cw * .7, chh * .55, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('PEW · 2016', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('THE THREAT ESCALATES', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE POLLS', fs(3), fs(4.5), { size: 3, a });
}
function sDivest(P) {
  const a = win(P, at('divest', 0), at('divest', .25), at('choice', 0), at('choice', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .22, chh * .26, cw * .56, chh * .42, PALE, a);
  text('UN LIST · 2020', cw * .5, chh * .36, { size: 3, align: 'center', fill: DEEP, a });
  const names = ['AIRBNB', 'BOOKING.COM', 'MOTOROLA'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('divest', .2 + i * .12), at('divest', .35 + i * .12)); if (t <= 0) continue;
    text(names[i], cw * .5, chh * (.44 + i * .07), { size: 2.4, align: 'center', fill: '#3a3a32', a: a * t });
    plLine(cw * .32, chh * (.435 + i * .07), cw * .68, chh * (.435 + i * .07), SIGNAL, a * t, 2);
  }
  text('NORWAY · NEW ZEALAND DIVEST', cw / 2, chh * .15, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE TIDE MAY BE TURNING', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('CRACKS APPEAR', fs(3), fs(4.5), { size: 3, a });
}
function sChoice(P) {
  const a = ramp(P, at('choice', 0), at('choice', .3)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  const grow = ramp(P, at('choice', .2), at('choice', .9));
  plBox(cw * .14, chh * .36, cw * .3, chh * .22, '#2a3947', a);
  text('ZIONISM', cw * .29, chh * .49, { size: 3, align: 'center', fill: PALE, a });
  plBox(cw * .56, chh * .36, cw * .3, chh * .22, '#2a3947', a);
  text('LIBERAL VALUES', cw * .71, chh * .49, { size: 2.6, align: 'center', fill: PALE, a });
  plLine(cw * .44, chh * .47, cw * .56, chh * .47, SIGNAL, a * grow, 4);
  text('?', cw * .5, chh * .42, { size: 5, align: 'center', fill: SIGNAL, a: a * grow });
  text('MACK\'S HOPE · THE CLOSING CHOICE', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE END', cw / 2, chh * .9, { size: 4, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sLevy(P); sPacification(P); sClimate(P); sSettlers2050(P); sElastic(P); sHazony(P);
  sSaid(P); sIncitement(P); sTransfer(P); sDivest(P); sChoice(P);
  paperTop(.6);
});
