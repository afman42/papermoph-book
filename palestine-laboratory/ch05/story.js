/* story.js — The Palestine Laboratory, chapter 4 "Selling Israeli Occupation to the World": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#10161f', STEEL = '#7d9bb3', SIGNAL = '#c0392b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function plBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function plBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function plFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function plDrone(x, y, s, col, a) {
  plBox(x - s * 1.2, y - s * .18, s * 2.4, s * .36, col, a);
  dot(x, y, s * .4, col, a);
  dot(x, y + s * .45, s * .22, SIGNAL, a);
  plBox(x - s * 1.7, y - s * .42, s * .7, s * .12, col, a);
  plBox(x + s, y - s * .42, s * .7, s * .12, col, a);
}
function plWall(x, y, w, h, col, a) {
  plBox(x, y, w, h, col, a);
  for (let i = 0; i < 6; i++) plBox(x + w * (i / 6) + w * .02, y, w * .012, h, DEEP, a * .35);
}
function plLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function plSea(y, a) {
  plBox(0, y, cw, chh - y, '#274b63', a);
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = a * .5; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(cw * (.08 + i * .19), y + fs(2));
    ctx.quadraticCurveTo(cw * (.15 + i * .19), y + fs(1), cw * (.22 + i * .19), y + fs(2));
    ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function plBoat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 1.6, y); ctx.lineTo(x + s * 1.6, y); ctx.lineTo(x + s, y + s * .7); ctx.lineTo(x - s, y + s * .7);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sRobel(P) {
  const a = win(P, at('robel', 0), at('robel', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  plBg('#3a3226', '#1d1810');
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .4);
  const walk = ramp(P, at('robel', .2), at('robel', .85));
  plFigure(cw * (.18 + .5 * walk), chh * .86, fs(2.6), SAND, a);
  plBox(cw * (.3 + .5 * walk), chh * .62, cw * .07, chh * .1, PALE, a * .9);
  text('$3,500', cw * (.335 + .5 * walk), chh * .68, { size: 1.9, align: 'center', fill: SIGNAL, a });
  plBox(cw * .08, chh * .4, cw * .1, chh * .4, STONE, a * .7);
  plBox(cw * .84, chh * .34, cw * .1, chh * .46, STEEL, a * .6);
  text('TEL AVIV → KIGALI → JUBA → HAMBURG', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('PAID TO LEAVE', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: SIGNAL, a });
  chip('ROBEL', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('heron', 0), at('heron', .25)); if (a <= 0) return;
  plBg('#2c2417', '#171208');
  const rise = ramp(P, at('wall', .2), at('wall', .75));
  plBox(0, chh * .82, cw, chh * .18, SAND, a * .45);
  plWall(cw * .06, chh * (.82 - .5 * rise), cw * .88, chh * .5 * rise, STONE, a);
  for (let i = 0; i < 4; i++) plFigure(cw * (.2 + i * .17), chh * .93, fs(1.8), SAND, a * .85);
  dot(cw * .86, chh * .18, fs(3), '#e8b34b', a);
  text('THE EGYPT BORDER WALL · 2013', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('31,000 PEOPLE LEFT IN LIMBO', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('"INFILTRATORS"', fs(3), fs(4.5), { size: 3, a });
}
function sHeron(P) {
  const a = win(P, at('heron', 0), at('heron', .25), at('drown', 0), at('drown', .25)); if (a <= 0) return;
  plBg('#1d3247', DEEP);
  plSea(chh * .68, a);
  const fly = ramp(P, at('heron', .2), at('heron', .9));
  plDrone(cw * (.15 + .6 * fly), chh * .26, fs(3), STEEL, a);
  ctx.globalAlpha = a * .22; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.moveTo(cw * (.15 + .6 * fly), chh * .3);
  ctx.lineTo(cw * (.04 + .6 * fly), chh * .72); ctx.lineTo(cw * (.28 + .6 * fly), chh * .72);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  plBoat(cw * .62, chh * .74, fs(2.4), STONE, a);
  text('HERON OVER THE MEDITERRANEAN', cw / 2, chh * .13, { size: 3, align: 'center', fill: PALE, a });
  text('LIVE PICTURES TO WARSAW · 24 HOURS ALOFT', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('FRONTEX · MAY 2021', fs(3), fs(4.5), { size: 3, a });
}
function sDrown(P) {
  const a = win(P, at('drown', 0), at('drown', .25), at('contracts', 0), at('contracts', .25)); if (a <= 0) return;
  plBg('#16283a', DEEP);
  plSea(chh * .6, a);
  const sink = ramp(P, at('drown', .3), at('drown', .85));
  plDrone(cw * .5, chh * .2, fs(2.6), STEEL, a);
  plBoat(cw * .38, chh * (.66 + .1 * sink), fs(2.6), STONE, a * (1 - .5 * sink));
  for (let i = 0; i < 3; i++) dot(cw * (.3 + i * .07), chh * (.62 + .1 * sink), fs(.7), SAND, a * (1 - .4 * sink));
  plBoat(cw * .82, chh * .7, fs(3.2), SIGNAL, a);
  text('DRONES CANNOT RESCUE ANYONE', cw / 2, chh * .1, { size: 3, align: 'center', fill: PALE, a });
  text('COORDINATES → LIBYAN COAST GUARD → DETENTION', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: SIGNAL, a });
  chip('THE OPTION TO LET THEM DROWN', fs(3), fs(4.5), { size: 3, a });
}
function sContracts(P) {
  const a = win(P, at('contracts', 0), at('contracts', .25), at('deaths', 0), at('deaths', .25)); if (a <= 0) return;
  plBg('#22303e', DEEP);
  const firms = ['AIRBUS', 'IAI', 'ELBIT'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('contracts', .2 + i * .14), at('contracts', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.12 + i * .27), y = chh * .4;
    plBox(x, y, cw * .22, chh * .3, STEEL, a * t * .4);
    text(firms[i], x + cw * .11, y + chh * .17, { size: 2.6, align: 'center', fill: PALE, a: a * t });
    plDrone(x + cw * .11, y - chh * .06, fs(1.8), STEEL, a * t);
  }
  text('$91 MILLION OF DRONE DEALS · 2020', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('60% OF THE GLOBAL DRONE MARKET', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('SIGNED', fs(3), fs(4.5), { size: 3, a });
}
function sDeaths(P) {
  const a = win(P, at('deaths', 0), at('deaths', .25), at('billions', 0), at('billions', .25)); if (a <= 0) return;
  plBg('#101d2b', DEEP);
  plSea(chh * .66, a);
  const count = ramp(P, at('deaths', .2), at('deaths', .85));
  const r = rng(7);
  for (let i = 0; i < 24; i++) {
    const t = ramp(P, at('deaths', .2 + i * .025), at('deaths', .35 + i * .025)); if (t <= 0) continue;
    dot(cw * (.08 + r() * .84), chh * (.7 + r() * .2), fs(.55), PALE, a * t * .8);
  }
  text('22,748', cw / 2, chh * .34, { size: 6, align: 'center', fill: SIGNAL, a });
  text('DEAD IN THE MEDITERRANEAN SINCE 2014', cw / 2, chh * .46, { size: 2.6, align: 'center', fill: PALE, a });
  text('848 OF THEM CHILDREN', cw / 2, chh * .55, { size: 2.6, align: 'center', fill: STEEL, a: a * count });
  chip('THE TOLL', fs(3), fs(4.5), { size: 3, a });
}
function sBillions(P) {
  const a = win(P, at('billions', 0), at('billions', .25), at('fortress', 0), at('fortress', .25)); if (a <= 0) return;
  plBg('#1c2836', DEEP);
  const years = [['2006', .08], ['2020', .55], ['2021', .72], ['2027', .95]];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('billions', .2 + i * .14), at('billions', .42 + i * .14)); if (t <= 0) continue;
    const x = cw * (.16 + i * .2), h = chh * .48 * years[i][1] * t;
    plBox(x, chh * .8 - h, cw * .12, h, i === 3 ? SIGNAL : STEEL, a * t);
    text(years[i][0], x + cw * .06, chh * .88, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  }
  text('FRONTEX: €6 MILLION → €543 MILLION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('€34.9 BILLION PLEDGED BY 2027', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('FOLLOW THE MONEY', fs(3), fs(4.5), { size: 3, a });
}
function sFortress(P) {
  const a = win(P, at('fortress', 0), at('fortress', .25), at('lobby', 0), at('lobby', .25)); if (a <= 0) return;
  plBg('#1a2431', DEEP);
  plWall(cw * .12, chh * .3, cw * .76, chh * .5, STEEL, a * .5);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .17);
    plBox(x, chh * .24, cw * .05, chh * .1, SIGNAL, a);
    dot(x + cw * .025, chh * .29, fs(.6), PALE, a);
  }
  const scan = ramp(P, at('fortress', .25), at('fortress', .85));
  ring(cw * .5, chh * .55, fs(2 + 3 * scan), SKYBLUE, 2, a * .8);
  plFigure(cw * .5, chh * .86, fs(2.2), SAND, a);
  text('THE DIGITAL FORTRESS', cw / 2, chh * .14, { size: 3.1, align: 'center', fill: PALE, a });
  text('AI LIE DETECTORS · SOUND CANNONS · PHONE EXTRACTION', cw / 2, chh * .95, { size: 2.3, align: 'center', fill: SIGNAL, a });
  chip('TESTED ON FOREIGNERS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sLobby(P) {
  const a = win(P, at('lobby', 0), at('lobby', .25), at('greece', 0), at('greece', .25)); if (a <= 0) return;
  plBg('#202a36', DEEP);
  plBox(cw * .2, chh * .52, cw * .6, chh * .1, STONE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('lobby', .2 + i * .1), at('lobby', .38 + i * .1)); if (t <= 0) continue;
    plFigure(cw * (.26 + i * .12), chh * .5, fs(1.9), i % 2 ? STEEL : SAND, a * t);
  }
  plBox(cw * .34, chh * .3, cw * .32, chh * .12, PALE, a * .9);
  text('108 FIRMS', cw / 2, chh * .375, { size: 2.6, align: 'center', fill: SIGNAL, a });
  text('17 CLOSED-DOOR MEETINGS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('AND A MIGRATION LABORATORY IN NIGER', cw / 2, chh * .88, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('THE LOBBY', fs(3), fs(4.5), { size: 3, a });
}
function sGreece(P) {
  const a = win(P, at('greece', 0), at('greece', .25), at('germany', 0), at('germany', .25)); if (a <= 0) return;
  plBg('#1d3049', DEEP);
  plSea(chh * .74, a);
  plBox(cw * .1, chh * .44, cw * .3, chh * .3, SAND, a * .6);
  plWall(cw * .1, chh * .36, cw * .3, chh * .08, SIGNAL, a * .8);
  plBox(cw * .58, chh * .5, cw * .3, chh * .24, SAND, a * .45);
  plDrone(cw * .72, chh * .28, fs(2.4), STEEL, a);
  for (let i = 0; i < 3; i++) plFigure(cw * (.18 + i * .07), chh * .86, fs(1.6), PALE, a);
  text('GREECE: THE SHOWCASE', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('$1.65 BILLION ELBIT DEAL · 41,000 PUSHBACKS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('"SHIELD OF EUROPE"', fs(3), fs(4.5), { size: 3, a });
}
function sGermany(P) {
  const a = win(P, at('germany', 0), at('germany', .25), at('jews', 0), at('jews', .25)); if (a <= 0) return;
  plBg('#26222a', DEEP);
  plBox(cw * .3, chh * .3, cw * .4, chh * .44, STONE, a * .8);
  plBox(cw * .46, chh * .2, cw * .08, chh * .12, STONE, a * .8);
  dot(cw * .5, chh * .48, fs(1.6), '#e8b34b', a);
  plLine(cw * .5, chh * .5, cw * .5, chh * .66, '#e8b34b', a, 3);
  for (let i = 0; i < 4; i++) plFigure(cw * (.16 + i * .06), chh * .88, fs(1.7), STEEL, a * .8);
  plFigure(cw * .8, chh * .88, fs(2), SIGNAL, a);
  text('GERMANY: ATONEMENT AS ALLIANCE', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: PALE, a });
  text('A VIGIL BANNED · 170 ARRESTED IN BERLIN', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE LOYAL PARTNER', fs(3), fs(4.5), { size: 3, a });
}
function sJews(P) {
  const a = win(P, at('jews', 0), at('jews', .25), at('ukraine', 0), at('ukraine', .25)); if (a <= 0) return;
  plBg('#221d26', DEEP);
  const leave = ramp(P, at('jews', .3), at('jews', .85));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.2 + i * .14) + (i < 2 ? cw * .18 * leave : 0);
    plFigure(x, chh * .8, fs(2.2), i < 2 ? STEEL : SAND, a);
  }
  plBox(cw * .82, chh * .4, cw * .06, chh * .42, PALE, a * .7);
  text('3,027 ANTISEMITIC INCIDENTS · GERMANY 2021', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('41% OF YOUNG JEWS CONSIDERED LEAVING', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: SIGNAL, a });
  text('FEW CHOOSE ISRAEL', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: STEEL, a });
  chip('THE STRAIN', fs(3), fs(4.5), { size: 3, a });
}
function sUkraine(P) {
  const a = ramp(P, at('ukraine', 0), at('ukraine', .3)); if (a <= 0) return;
  plBg('#1e2a3a', DEEP);
  const shop = ramp(P, at('ukraine', .25), at('ukraine', .85));
  plDrone(cw * (.24 + .3 * shop), chh * .3, fs(2.8), STEEL, a);
  plBox(cw * .6, chh * .44, cw * .2, chh * .3, STEEL, a * .5);
  plLine(cw * .64, chh * .44, cw * .76, chh * .3, SIGNAL, a, 4);
  plBox(cw * .14, chh * .6, cw * .24, chh * .16, SIGNAL, a * shop);
  text('€100 BILLION', cw * .26, chh * .7, { size: 2.5, align: 'center', fill: PALE, a });
  text('WAR RETURNS TO EUROPE · 2022', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('"WAR IS HELL — BUT GOOD FOR BUSINESS"', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sRobel(P); sWall(P); sHeron(P); sDrown(P); sContracts(P); sDeaths(P); sBillions(P);
  sFortress(P); sLobby(P); sGreece(P); sGermany(P); sJews(P); sUkraine(P);
  paperTop(.6);
});
