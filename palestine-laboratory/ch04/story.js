/* story.js — The Palestine Laboratory, chapter 3 "Preventing an Outbreak of Peace": one scene per step, drawn from P alone. */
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
function plPhone(x, y, w, h, a) {
  plBox(x, y, w, h, DEEP, a);
  plBox(x + w * .08, y + h * .1, w * .84, h * .72, STEEL, a * .9);
  dot(x + w / 2, y + h * .92, fs(.5), PALE, a);
}

function sPizza(P) {
  const a = win(P, at('pizza', 0), at('pizza', .25), at('politicide', 0), at('politicide', .25)); if (a <= 0) return;
  plBg('#223140', DEEP);
  const t = ramp(P, at('pizza', .2), at('pizza', .8));
  plPhone(cw * .16, chh * .34, cw * .16, chh * .36, a);
  text('ORDER', cw * .24, chh * .52, { size: 2.6, align: 'center', fill: PALE, a });
  plDrone(cw * (.45 + .3 * t), chh * .3, fs(2.6), STEEL, a);
  plLine(cw * .32, chh * .5, cw * (.45 + .3 * t), chh * .34, SIGNAL, a * t, 2);
  plFigure(cw * .72, chh * .88, fs(2.2), SAND, a);
  ring(cw * .72, chh * .8, fs(2.4), SIGNAL, 2.5, a * t);
  text('A STRIKE, LIKE ORDERING PIZZA', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('2020 · THE TARGETING APP', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: STEEL, a });
  chip('ONE TAP', fs(3), fs(4.5), { size: 3, a });
}
function sPoliticide(P) {
  const a = win(P, at('politicide', 0), at('politicide', .25), at('archives', 0), at('archives', .25)); if (a <= 0) return;
  plBg('#1a2432', DEEP);
  const fade = ramp(P, at('politicide', .25), at('politicide', .9));
  for (let i = 0; i < 5; i++) {
    const f = 1 - fade * (i / 5);
    plFigure(cw * (.2 + i * .15), chh * .78, fs(2.4), SAND, a * f);
  }
  plBox(cw * .12, chh * .3, cw * .76, chh * .2, STEEL, a * .18);
  text('POLITICIDE', cw / 2, chh * .44, { size: 4.6, align: 'center', fill: PALE, a });
  text('DISSOLVING A PEOPLE AS A POLITICAL ENTITY', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: STEEL, a });
  text('KIMMERLING · 2003', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE GOAL, NAMED', fs(3), fs(4.5), { size: 3, a });
}
function sArchives(P) {
  const a = win(P, at('archives', 0), at('archives', .25), at('separation', 0), at('separation', .25)); if (a <= 0) return;
  plBg('#2a2f38', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('archives', .2 + i * .12), at('archives', .4 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .19), y = chh * .42;
    plBox(x, y, cw * .15, chh * .3, PALE, a * t);
    for (let j = 0; j < 4; j++) plBox(x + fs(1), y + fs(2) + j * fs(2.2), cw * .1, fs(.7), STONE, a * t * .8);
  }
  plBox(cw * .3, chh * .78, cw * .4, chh * .09, SIGNAL, a * .85);
  text('DECLASSIFIED', cw / 2, chh * .845, { size: 2.8, align: 'center', fill: PALE, a });
  text('"POPULATION EXCHANGE" · 1965', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('A FINAL GOAL, ON PAPER', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: STEEL, a });
  chip('THE ARCHIVES', fs(3), fs(4.5), { size: 3, a });
}
function sSeparation(P) {
  const a = win(P, at('separation', 0), at('separation', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  plBg('#26313d', DEEP);
  const rise = ramp(P, at('separation', .2), at('separation', .75));
  plWall(cw * .46, chh * (.86 - .44 * rise), cw * .08, chh * .44 * rise, STONE, a);
  for (let i = 0; i < 3; i++) plFigure(cw * (.16 + i * .08), chh * .86, fs(2), STEEL, a);
  for (let i = 0; i < 3; i++) plFigure(cw * (.68 + i * .08), chh * .86, fs(2), SAND, a * .8);
  plLine(cw * .1, chh * .86, cw * .9, chh * .86, STONE, a, 2);
  text('SEPARATION AS IDEOLOGY', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"SHRINKING THE CONFLICT" — SAME CONTROL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('APART, UNEQUAL', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('instawar', 0), at('instawar', .25)); if (a <= 0) return;
  plBg('#20303f', DEEP);
  plBox(0, chh * .8, cw, chh * .2, SAND, a * .35);
  const close = ramp(P, at('gaza', .2), at('gaza', .8));
  plWall(cw * .08, chh * .3, cw * .06, chh * .52, STONE, a);
  plWall(cw * .86, chh * .3, cw * .06, chh * .52, STONE, a);
  plWall(cw * .08, chh * .3, cw * .84 * close, chh * .05, STEEL, a);
  plDrone(cw * .5, chh * .18, fs(2.4), STEEL, a);
  for (let i = 0; i < 6; i++) plFigure(cw * (.24 + i * .09), chh * .86, fs(1.7), SAND, a);
  text('GAZA · 65 KM BARRIER · $1.11 BILLION', cw / 2, chh * .1, { size: 2.7, align: 'center', fill: PALE, a });
  text('2 MILLION PEOPLE, SEALED IN', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE PERFECT LABORATORY', fs(3), fs(4.5), { size: 3, a });
}
function sInstawar(P) {
  const a = win(P, at('instawar', 0), at('instawar', .25), at('march', 0), at('march', .25)); if (a <= 0) return;
  plBg('#1c2836', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('instawar', .18 + i * .14), at('instawar', .36 + i * .14)); if (t <= 0) continue;
    const x = cw * (.1 + i * .21), y = chh * (.36 + (i % 2) * .12);
    plBox(x, y, cw * .17, chh * .22, STEEL, a * t * .5);
    plBox(x, y, cw * .17, chh * .06, SIGNAL, a * t * .8);
    dot(x + cw * .085, y + chh * .14, fs(1.4), PALE, a * t);
  }
  plDrone(cw * .5, chh * .16, fs(2.2), STEEL, a);
  text('WAR AS SPECTACLE', cw / 2, chh * .24, { size: 3.1, align: 'center', fill: PALE, a });
  text('LIVE-TWEETED STRIKES · 2,000 SOLDIERS ONLINE', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('INSTAWAR', fs(3), fs(4.5), { size: 3, a });
}
function sMarch(P) {
  const a = win(P, at('march', 0), at('march', .25), at('guardian', 0), at('guardian', .25)); if (a <= 0) return;
  plBg('#33291f', '#1c140d');
  plBox(0, chh * .78, cw, chh * .22, SAND, a * .4);
  plWall(cw * .62, chh * .24, cw * .05, chh * .56, STONE, a);
  const drop = ramp(P, at('march', .3), at('march', .7));
  plDrone(cw * .42, chh * .2, fs(2.4), STEEL, a);
  for (let i = 0; i < 3; i++) {
    const yy = chh * (.28 + .3 * drop) + i * fs(1.6);
    dot(cw * (.38 + i * .04), yy, fs(.8), PALE, a * drop * .9);
  }
  for (let i = 0; i < 5; i++) plFigure(cw * (.14 + i * .08), chh * .86, fs(1.9), SAND, a);
  text('THE GREAT MARCH OF RETURN · 2018–2019', cw / 2, chh * .1, { size: 2.6, align: 'center', fill: PALE, a });
  text('223 KILLED · 8,000 SHOT · "SEA OF TEARS" DRONE', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: SIGNAL, a });
  chip('AT THE FENCE', fs(3), fs(4.5), { size: 3, a });
}
function sGuardian(P) {
  const a = win(P, at('guardian', 0), at('guardian', .25), at('forpost', 0), at('forpost', .25)); if (a <= 0) return;
  plBg('#241c22', DEEP);
  const fall = ramp(P, at('guardian', .2), at('guardian', .65));
  plBox(cw * .2, chh * .5, cw * .2, chh * .34, STONE, a);
  plBox(cw * .55, chh * .42, cw * .18, chh * .42, STONE, a * .8);
  plBox(cw * .28, chh * (.12 + .34 * fall), cw * .05, chh * .14, SIGNAL, a);
  plBox(cw * .62, chh * (.08 + .3 * fall), cw * .05, chh * .14, SIGNAL, a * .8);
  const burst = ramp(P, at('guardian', .6), at('guardian', .85));
  dot(cw * .3, chh * .52, fs(2.2 * burst), '#e8b34b', a * burst);
  text('MAY 2021 · ELEVEN DAYS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"BATTLE-TESTED OVER GAZA" — THEN SOLD ABROAD', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('GUARDIAN OF THE WALLS', fs(3), fs(4.5), { size: 3, a });
}
function sForpost(P) {
  const a = win(P, at('forpost', 0), at('forpost', .25), at('xtend', 0), at('xtend', .25)); if (a <= 0) return;
  plBg('#1d2a38', DEEP);
  const sweep = ramp(P, at('forpost', .2), at('forpost', .9));
  plDrone(cw * (.2 + .55 * sweep), chh * .24, fs(2.6), STEEL, a);
  ctx.globalAlpha = a * .25; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.moveTo(cw * (.2 + .55 * sweep), chh * .28);
  ctx.lineTo(cw * (.08 + .55 * sweep), chh * .8); ctx.lineTo(cw * (.34 + .55 * sweep), chh * .8);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  plBox(cw * .14, chh * .68, cw * .16, chh * .14, STONE, a);
  plBox(cw * .68, chh * .64, cw * .18, chh * .18, STONE, a * .8);
  text('FORPOST OVER SYRIA', cw / 2, chh * .12, { size: 3, align: 'center', fill: PALE, a });
  text('WATCHING IS NOT A "WEAPON" — THE LOOPHOLE', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('LICENSED TO MOSCOW', fs(3), fs(4.5), { size: 3, a });
}
function sXtend(P) {
  const a = win(P, at('xtend', 0), at('xtend', .25), at('unit8200', 0), at('unit8200', .25)); if (a <= 0) return;
  plBg('#222f3d', DEEP);
  const chase = ramp(P, at('xtend', .2), at('xtend', .8));
  plDrone(cw * (.2 + .4 * chase), chh * .34, fs(2), SIGNAL, a);
  plDrone(cw * (.34 + .4 * chase), chh * .4, fs(2.6), STEEL, a);
  ring(cw * (.2 + .4 * chase), chh * .36, fs(2.6 * chase), PALE, 2, a * chase);
  plFigure(cw * .2, chh * .86, fs(2.4), SAND, a);
  plBox(cw * .155, chh * .6, cw * .09, chh * .07, DEEP, a);
  text('VIRTUAL-REALITY DRONE HUNTING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('TWO YEARS OF TRAINING → FIVE MINUTES', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('XTEND', fs(3), fs(4.5), { size: 3, a });
}
function sUnit8200(P) {
  const a = win(P, at('unit8200', 0), at('unit8200', .25), at('dissent', 0), at('dissent', .25)); if (a <= 0) return;
  plBg('#141d29', DEEP);
  plBox(0, chh * .82, cw, chh * .18, SAND, a * .3);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.18 + i * .2), y = chh * .62;
    plBox(x - fs(.6), y, fs(1.2), chh * .18, STONE, a);
    ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
    ctx.ellipse(x, y, fs(3), fs(1.6), -.5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    const ping = ramp(P, at('unit8200', .2 + i * .15), at('unit8200', .6 + i * .15));
    ring(x, y - fs(2), fs(1 + 3 * ping), SKYBLUE, 2, a * ping * .7);
  }
  text('UNIT 8200 · URIM BASE, THE NEGEV', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('10,000 RECRUITS · EVERY CALL IN RANGE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE LISTENERS', fs(3), fs(4.5), { size: 3, a });
}
function sDissent(P) {
  const a = win(P, at('dissent', 0), at('dissent', .25), at('covid', 0), at('covid', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const sign = ramp(P, at('dissent', .25), at('dissent', .8));
  plBox(cw * .3, chh * .26, cw * .4, chh * .5, PALE, a);
  for (let i = 0; i < 5; i++) plBox(cw * .35, chh * (.34 + i * .07), cw * .3, fs(.8), STONE, a * .7);
  plLine(cw * .36, chh * .7, cw * (.36 + .24 * sign), chh * .7, SIGNAL, a, 3);
  text('43', cw * .5, chh * .5, { size: 5, align: 'center', fill: SIGNAL, a });
  text('THE REFUSAL LETTER · 2014', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"NO DISTINCTION: INNOCENT OR NOT"', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('DISSENT FROM INSIDE', fs(3), fs(4.5), { size: 3, a });
}
function sCovid(P) {
  const a = ramp(P, at('covid', 0), at('covid', .3)); if (a <= 0) return;
  plBg('#1a2531', DEEP);
  const seal = ramp(P, at('covid', .2), at('covid', .8));
  plBox(cw * .2, chh * .52, cw * .12, chh * .3, STONE, a);
  plBox(cw * .38, chh * .44, cw * .12, chh * .38, STONE, a * .9);
  plBox(cw * .56, chh * .56, cw * .12, chh * .26, STONE, a * .8);
  plWall(cw * .14, chh * .4, cw * .04, chh * .44, SIGNAL, a * seal);
  plWall(cw * .74, chh * .4, cw * .04, chh * .44, SIGNAL, a * seal);
  plDrone(cw * .46, chh * .2, fs(2.2), STEEL, a);
  dot(cw * .8, chh * .3, fs(1.6), SKYBLUE, a * .8);
  plLine(cw * .8, chh * .32, cw * .8, chh * .6, STEEL, a, 1.5);
  text('THE OCCUPATION COMES HOME', cw / 2, chh * .12, { size: 3, align: 'center', fill: PALE, a });
  text('SHIN BET TRACKING · SEALED TOWNS · EXPORTED TOOLS', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sPizza(P); sPoliticide(P); sArchives(P); sSeparation(P); sGaza(P); sInstawar(P);
  sMarch(P); sGuardian(P); sForpost(P); sXtend(P); sUnit8200(P); sDissent(P); sCovid(P);
  paperTop(.6);
});
