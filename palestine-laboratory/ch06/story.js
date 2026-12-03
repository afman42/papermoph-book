/* story.js — The Palestine Laboratory, chapter 5 "The Enduring Appeal of Israeli Domination": one scene per step, drawn from P alone. */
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
function plHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sGhetto(P) {
  const a = win(P, at('ghetto', 0), at('ghetto', .25), at('rhodesia', 0), at('rhodesia', .25)); if (a <= 0) return;
  plBg('#202a38', DEEP);
  const close = ramp(P, at('ghetto', .25), at('ghetto', .8));
  plWall(cw * .24, chh * .3, cw * .52, chh * .46, STONE, a * .35);
  plBox(cw * (.24 + .1 * close), chh * .3, cw * .02, chh * .46, STEEL, a);
  plBox(cw * (.74 - .1 * close), chh * .3, cw * .02, chh * .46, STEEL, a);
  plFigure(cw * .5, chh * .66, fs(2.4), PALE, a);
  dot(cw * .5, chh * .2, fs(2.2), '#e8b34b', a * .8);
  text('A DEMOCRACY — FOR SOME', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('"ONE MUST BE JEWISH TO ENJOY FULL RIGHTS"', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE CONTRADICTION', fs(3), fs(4.5), { size: 3, a });
}
function sRhodesia(P) {
  const a = win(P, at('rhodesia', 0), at('rhodesia', .25), at('alliance', 0), at('alliance', .25)); if (a <= 0) return;
  plBg('#332a1c', '#1a1409');
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .4);
  plHill(cw * .3, chh * .82, cw * .5, chh * .14, STONE, a * .6);
  plHill(cw * .78, chh * .82, cw * .45, chh * .11, STONE, a * .45);
  const train = ramp(P, at('rhodesia', .25), at('rhodesia', .8));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('rhodesia', .2 + i * .13), at('rhodesia', .42 + i * .13)); if (t <= 0) continue;
    plFigure(cw * (.3 + i * .13), chh * .9, fs(2), i === 0 ? STEEL : SAND, a * t);
  }
  plLine(cw * .3, chh * .78, cw * .38, chh * .7, STEEL, a * train, 3);
  text('RHODESIA · THE 1960s', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('TRAINING REBELS, COURTING AFRICA', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE CALCULATION', fs(3), fs(4.5), { size: 3, a });
}
function sAlliance(P) {
  const a = win(P, at('alliance', 0), at('alliance', .25), at('nuclear', 0), at('nuclear', .25)); if (a <= 0) return;
  plBg('#1d2836', DEEP);
  const meet = ramp(P, at('alliance', .25), at('alliance', .8));
  plFigure(cw * (.24 + .14 * meet), chh * .72, fs(3), STEEL, a);
  plFigure(cw * (.76 - .14 * meet), chh * .72, fs(3), SAND, a);
  plBox(cw * .36, chh * .4, cw * .28, chh * .2, PALE, a * .9);
  text('1975', cw / 2, chh * .53, { size: 3.4, align: 'center', fill: SIGNAL, a });
  plBox(cw * .36, chh * .44, cw * .28, chh * .03, SIGNAL, a * meet);
  text('THE SECRET PACT', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: PALE, a });
  text('ISRAEL × APARTHEID SOUTH AFRICA', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('OUTPOSTS TOGETHER', fs(3), fs(4.5), { size: 3, a });
}
function sNuclear(P) {
  const a = win(P, at('nuclear', 0), at('nuclear', .25), at('bantustans', 0), at('bantustans', .25)); if (a <= 0) return;
  plBg('#141c28', DEEP);
  plBox(0, chh * .82, cw, chh * .18, SAND, a * .3);
  const glow = ramp(P, at('nuclear', .3), at('nuclear', .8));
  plBox(cw * .38, chh * .52, cw * .24, chh * .3, STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .52, cw * .12, chh * .05, 0, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .66, fs(1.2 + 1.4 * glow), '#e8b34b', a * glow);
  plBox(cw * .14, chh * .64, cw * .12, chh * .18, STONE, a * .6);
  plBox(cw * .74, chh * .64, cw * .12, chh * .18, STONE, a * .6);
  text('DIMONA — NEVER INSPECTED', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('200+ WARHEADS · "NUCLEAR AMBIGUITY"', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE BOMB, UNMENTIONED', fs(3), fs(4.5), { size: 3, a });
}
function sBantustans(P) {
  const a = win(P, at('bantustans', 0), at('bantustans', .25), at('kashmir', 0), at('kashmir', .25)); if (a <= 0) return;
  plBg('#2a2418', '#161208');
  const r = rng(11);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('bantustans', .2 + i * .08), at('bantustans', .4 + i * .08)); if (t <= 0) continue;
    const x = cw * (.1 + r() * .68), y = chh * (.34 + r() * .42), w = cw * (.08 + r() * .08);
    plBox(x, y, w, chh * .12, SAND, a * t * .8);
    ctx.globalAlpha = a * t; ctx.strokeStyle = SIGNAL; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, chh * .12); ctx.globalAlpha = 1;
  }
  text('BANTUSTANS → ENCLAVES', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('165 PALESTINIAN ENCLAVES IN THE WEST BANK', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE MODEL, ADMIRED', fs(3), fs(4.5), { size: 3, a });
}
function sKashmir(P) {
  const a = win(P, at('kashmir', 0), at('kashmir', .25), at('india', 0), at('india', .25)); if (a <= 0) return;
  plBg('#1e2c3c', DEEP);
  plHill(cw * .25, chh * .84, cw * .6, chh * .3, STEEL, a * .5);
  plHill(cw * .72, chh * .84, cw * .65, chh * .38, STEEL, a * .35);
  plHill(cw * .5, chh * .84, cw * .5, chh * .2, STONE, a * .6);
  plDrone(cw * .5, chh * .22, fs(2.6), PALE, a);
  plBox(cw * .42, chh * .62, cw * .16, chh * .12, PALE, a * .9);
  text('370', cw / 2, chh * .7, { size: 2.8, align: 'center', fill: SIGNAL, a });
  plLine(cw * .43, chh * .63, cw * .57, chh * .73, SIGNAL, a, 3);
  text('KASHMIR · AUTONOMY REVOKED 2019', cw / 2, chh * .12, { size: 2.8, align: 'center', fill: PALE, a });
  text('"IF THE ISRAELI PEOPLE CAN DO IT, WE CAN ALSO DO IT"', cw / 2, chh * .94, { size: 2.3, align: 'center', fill: STEEL, a });
  chip('HERONS OVER THE HIMALAYAS', fs(3), fs(4.5), { size: 3, a });
}
function sIndia(P) {
  const a = win(P, at('india', 0), at('india', .25), at('bhasin', 0), at('bhasin', .25)); if (a <= 0) return;
  plBg('#26313d', DEEP);
  const pct = ramp(P, at('india', .25), at('india', .8));
  plBox(cw * .16, chh * .44, cw * .68, chh * .16, STEEL, a * .35);
  plBox(cw * .16, chh * .44, cw * .68 * .43 * pct, chh * .16, SIGNAL, a);
  text('43%', cw / 2, chh * .56, { size: 4, align: 'center', fill: PALE, a });
  plDrone(cw * .3, chh * .26, fs(2.2), STEEL, a);
  plDrone(cw * .72, chh * .26, fs(2.2), STEEL, a * .8);
  plBox(cw * .24, chh * .72, cw * .12, chh * .14, STONE, a);
  plBox(cw * .62, chh * .72, cw * .12, chh * .14, STONE, a * .8);
  text('ISRAELI ARMS EXPORTS TO INDIA · 2015–2020', cw / 2, chh * .14, { size: 2.6, align: 'center', fill: PALE, a });
  text('BULLDOZERS · TRAINING · FAUDA', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE EMBRACE', fs(3), fs(4.5), { size: 3, a });
}
function sBhasin(P) {
  const a = win(P, at('bhasin', 0), at('bhasin', .25), at('china', 0), at('china', .25)); if (a <= 0) return;
  plBg('#222a34', DEEP);
  plBox(cw * .14, chh * .4, cw * .18, chh * .34, STONE, a);
  plBox(cw * .14, chh * .34, cw * .18, chh * .08, STONE, a * .8);
  plBox(cw * .44, chh * .48, cw * .14, chh * .26, STONE, a * .7);
  plFigure(cw * .72, chh * .84, fs(2.4), SAND, a);
  plBox(cw * .66, chh * .58, cw * .12, chh * .08, PALE, a * .9);
  const shut = ramp(P, at('bhasin', .4), at('bhasin', .8));
  dot(cw * .72, chh * .34, fs(1.4), SKYBLUE, a * (1 - shut));
  plLine(cw * .68, chh * .3, cw * .76, chh * .38, SIGNAL, a * shut, 3);
  plLine(cw * .76, chh * .3, cw * .68, chh * .38, SIGNAL, a * shut, 3);
  text('SRINAGAR: BUNKERS AND SHUTDOWNS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('"ANOTHER GAZA STRIP" — THE FEAR', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('THE EDITOR\'S VIEW', fs(3), fs(4.5), { size: 3, a });
}
function sChina(P) {
  const a = win(P, at('china', 0), at('china', .25), at('hypocrisy', 0), at('hypocrisy', .25)); if (a <= 0) return;
  plBg('#1c2430', DEEP);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .2);
    plBox(x, chh * .3, cw * .04, chh * .4, STONE, a);
    dot(x + cw * .02, chh * .34, fs(1), SIGNAL, a);
    const scan = ramp(P, at('china', .2 + i * .12), at('china', .5 + i * .12));
    ring(x + cw * .02, chh * .34, fs(1 + 2.5 * scan), SKYBLUE, 2, a * scan * .6);
  }
  for (let i = 0; i < 4; i++) plFigure(cw * (.2 + i * .19), chh * .88, fs(1.9), SAND, a * .85);
  text('XINJIANG · 12 MILLION UYGHURS', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('SAME TOOLS, SAME METHODS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: STEEL, a });
  chip('THE MIRROR', fs(3), fs(4.5), { size: 3, a });
}
function sHypocrisy(P) {
  const a = win(P, at('hypocrisy', 0), at('hypocrisy', .25), at('arizona', 0), at('arizona', .25)); if (a <= 0) return;
  plBg('#232c38', DEEP);
  plBox(cw * .1, chh * .34, cw * .34, chh * .36, SIGNAL, a * .75);
  plBox(cw * .56, chh * .34, cw * .34, chh * .36, STEEL, a * .5);
  text('ENEMY', cw * .27, chh * .54, { size: 3, align: 'center', fill: PALE, a });
  text('ALLY', cw * .73, chh * .54, { size: 3, align: 'center', fill: PALE, a });
  plDrone(cw * .27, chh * .26, fs(1.8), PALE, a);
  plDrone(cw * .73, chh * .26, fs(1.8), PALE, a);
  text('ONE TECHNOLOGY, TWO VERDICTS', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('CONDEMNED IN BEIJING · CONTRACTED FROM TEL AVIV', cw / 2, chh * .9, { size: 2.4, align: 'center', fill: SIGNAL, a });
  chip('HYPOCRISY WRIT LARGE', fs(3), fs(4.5), { size: 3, a });
}
function sArizona(P) {
  const a = win(P, at('arizona', 0), at('arizona', .25), at('solidarity', 0), at('solidarity', .25)); if (a <= 0) return;
  plBg('#3a2d1d', '#1c140a');
  plBox(0, chh * .78, cw, chh * .22, SAND, a * .5);
  dot(cw * .84, chh * .18, fs(3), '#e8b34b', a);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.24 + i * .24);
    plBox(x - fs(.5), chh * .34, fs(1), chh * .44, STONE, a);
    plBox(x - fs(1.6), chh * .3, fs(3.2), fs(1.8), STEEL, a);
    dot(x, chh * .33, fs(.6), SIGNAL, a);
  }
  const walk = ramp(P, at('arizona', .25), at('arizona', .85));
  plFigure(cw * (.14 + .3 * walk), chh * .92, fs(1.8), SAND, a);
  text('ARIZONA · ELBIT TOWERS ON TOHONO O\'ODHAM LAND', cw / 2, chh * .12, { size: 2.5, align: 'center', fill: PALE, a });
  text('DESERT DEATHS UP 643% · 2006–2020', cw / 2, chh * .97, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE PALESTINE–MEXICO BORDER', fs(3), fs(4.5), { size: 3, a });
}
function sSolidarity(P) {
  const a = win(P, at('solidarity', 0), at('solidarity', .25), at('trump', 0), at('trump', .25)); if (a <= 0) return;
  plBg('#2c2a20', '#15130c');
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .35);
  const join = ramp(P, at('solidarity', .25), at('solidarity', .8));
  plFigure(cw * (.3 + .08 * join), chh * .84, fs(2.6), STEEL, a);
  plFigure(cw * (.7 - .08 * join), chh * .84, fs(2.6), SAND, a);
  plLine(cw * (.38 + .08 * join), chh * .66, cw * (.62 - .08 * join), chh * .66, '#e8b34b', a * join, 3);
  dot(cw * .5, chh * .3, fs(2.6), '#e8b34b', a * .8);
  text('2017: A VISIT, A WARNING', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('"OUR PALESTINIAN RELATIVES" — NDN COLLECTIVE, 2022', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: STEEL, a });
  chip('SOLIDARITY', fs(3), fs(4.5), { size: 3, a });
}
function sTrump(P) {
  const a = ramp(P, at('trump', 0), at('trump', .3)); if (a <= 0) return;
  plBg('#2a2016', '#140d06');
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .45);
  const build = ramp(P, at('trump', .2), at('trump', .8));
  plWall(cw * .08, chh * .34, cw * .84 * build, chh * .42, STONE, a);
  for (let i = 0; i < 5; i++) plBox(cw * (.14 + i * .16), chh * .28, fs(.8), chh * .08, SIGNAL, a * build);
  plDrone(cw * .5, chh * .16, fs(2.2), STEEL, a);
  plBox(cw * .3, chh * .82, cw * .4, chh * .07, '#274b63', a * .9);
  text('SHOOT THE LEG · ELECTRIFY THE FENCE · SNAKES', cw / 2, chh * .08, { size: 2.5, align: 'center', fill: PALE, a });
  text('MANAGED, NOT HEARD — EVERYWHERE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sGhetto(P); sRhodesia(P); sAlliance(P); sNuclear(P); sBantustans(P); sKashmir(P);
  sIndia(P); sBhasin(P); sChina(P); sHypocrisy(P); sArizona(P); sSolidarity(P); sTrump(P);
  paperTop(.6);
});
