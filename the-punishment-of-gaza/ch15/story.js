/* story.js — The Punishment of Gaza, "14. With Friends Like These": one scene per step, drawn from P alone. */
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

function sParade(P) {
  const a = win(P, at('parade', 0), at('parade', .25), at('pilgrimage', 0), at('pilgrimage', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgBox(cw * .2, chh * .78, cw * .6, chh * .1, RED, a * .8);
  const flags = ['#3a5a8c', '#e8b34b', '#6b7c4a', '#7d9bb3'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('parade', .12 + i * .12), at('parade', .32 + i * .12)); if (t <= 0) continue;
    const x = cw * (.24 + i * .17);
    pgLine(x, chh * .78, x, chh * .42, STONE, a * t, 3);
    pgBox(x, chh * .42, cw * .09, chh * .09, flags[i], a * t);
    pgFigure(x + cw * .045, chh * .78, fs(1.7), DEEP, a * t);
  }
  text('MARCH 2008 · THE PARADE OF GUESTS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('IF YOU HAVEN\'T BEEN HERE, YOU\'RE NOWHERE', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ALMOST EMBARRASSING', fs(3), fs(4.5), { size: 3, a });
}
function sPilgrimage(P) {
  const a = win(P, at('pilgrimage', 0), at('pilgrimage', .25), at('lemon', 0), at('lemon', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const stops = [['YAD VASHEM', cw * .2], ['WESTERN WALL', cw * .46], ['SDEROT', cw * .72]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('pilgrimage', .15 + i * .15), at('pilgrimage', .35 + i * .15)); if (t <= 0) continue;
    dot(stops[i][1], chh * .48, fs(2), TERRA, a * t);
    text(stops[i][0], stops[i][1], chh * .62, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
    if (i < 2) pgLine(stops[i][1], chh * .48, stops[i + 1][1], chh * .48, STONE, a * t, 2.5);
  }
  const skip = ramp(P, at('pilgrimage', .55), at('pilgrimage', .9));
  text('GAZA — NOT ON THE ITINERARY', cw * .5, chh * .8, { size: 2.6, align: 'center', fill: RED, a: a * skip });
  pgLine(cw * .3, chh * .82, cw * .7, chh * .82, RED, a * skip, 3);
  text('THE NEW PILGRIMAGE ROUTE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO ONE GOES TO GAZA', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ITINERARY', fs(3), fs(4.5), { size: 3, a });
}
function sLemon(P) {
  const a = win(P, at('lemon', 0), at('lemon', .25), at('illusion', 0), at('illusion', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const squeeze = ramp(P, at('lemon', .2), at('lemon', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#e8c84b'; ctx.beginPath();
  ctx.ellipse(cw * .42, chh * .44, fs(4.4 - 1.2 * squeeze), fs(3.4 - .8 * squeeze), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  text('SDEROT', cw * .42, chh * .46, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  pgBox(cw * .62, chh * .56, cw * .12, chh * .2, '#ffffff', a);
  pgBox(cw * .62, chh * (.76 - .14 * squeeze), cw * .12, chh * .14 * squeeze, '#e8c84b', a);
  for (let i = 0; i < 3; i++) pgLine(cw * (.46 + i * .05), chh * .5, cw * (.64 + i * .03), chh * .56, '#e8c84b', a * squeeze, 2.5);
  text('SQUEEZED FOR ALL IT IS WORTH', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A GLASS OF PRAISE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE INFORMATIONAL LEMON', fs(3), fs(4.5), { size: 3, a });
}
function sIllusion(P) {
  const a = win(P, at('illusion', 0), at('illusion', .25), at('opinion', 0), at('opinion', .25)); if (a <= 0) return;
  pgBg('#2a1f1a', DEEP);
  pgBox(cw * .2, chh * .3, cw * .6, chh * .34, '#e8b34b', a * .25);
  for (let i = 0; i < 5; i++) pgFigure(cw * (.3 + i * .1), chh * .62, fs(1.8), PALE, a);
  const dark = ramp(P, at('illusion', .3), at('illusion', .85));
  pgBox(0, chh * .7, cw, chh * .3, '#0d0908', a * (.4 + .6 * dark));
  for (let i = 0; i < 6; i++) dot(cw * (.16 + i * .14), chh * .82, fs(1.1), '#3a4149', a);
  text('A BRIGHT STAGE OF APPLAUSE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('A DARK, EMPTY AUDITORIUM', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE ILLUSION', fs(3), fs(4.5), { size: 3, a });
}
function sOpinion(P) {
  const a = win(P, at('opinion', 0), at('opinion', .25), at('friend', 0), at('friend', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(cw * .14, chh * .3, cw * .42, chh * .34, '#4a5058', a);
  pgHouse(cw * .2, chh * .42, cw * .12, chh * .14, '#3a4149', a);
  pgHouse(cw * .36, chh * .46, cw * .12, chh * .1, '#3a4149', a);
  text('GAZA', cw * .35, chh * .7, { size: 2.5, align: 'center', fill: PALE, a });
  pgBox(cw * .62, chh * .3, cw * .24, chh * .34, SKYBLUE, a * .7);
  dot(cw * .74, chh * .4, fs(2), '#e8b34b', a);
  pgTree(cw * .74, chh * .6, fs(2.6), OLIVE, a);
  text('SDEROT', cw * .74, chh * .7, { size: 2.5, align: 'center', fill: PALE, a });
  text('THE WORLD WATCHES TELEVISION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('BY COMPARISON, A RESORT', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('PUBLIC OPINION', fs(3), fs(4.5), { size: 3, a });
}
function sFriend(P) {
  const a = win(P, at('friend', 0), at('friend', .25), at('europe', 0), at('europe', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .3, chh * .82, fs(2.6), OLIVE, a);
  pgLine(cw * .3, chh * .66, cw * .38, chh * .56, OLIVE, a, 4);
  pgLine(cw * .3, chh * .66, cw * .22, chh * .56, OLIVE, a, 4);
  text('APPLAUSE', cw * .3, chh * .92, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  const point = ramp(P, at('friend', .25), at('friend', .8));
  pgFigure(cw * .7, chh * .82, fs(2.6), TERRA, a * point);
  pgLine(cw * .7, chh * .66, cw * .6, chh * .56, TERRA, a * point, 4);
  text('CRITICISM', cw * .7, chh * .92, { size: 2.4, align: 'center', fill: TERRA, a: a * point });
  text('BLIND FRIENDSHIP IS NOT FRIENDSHIP', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A TRUE FRIEND DARES TO CRITICIZE', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE TRUE FRIEND', fs(3), fs(4.5), { size: 3, a });
}
function sEurope(P) {
  const a = win(P, at('europe', 0), at('europe', .25), at('merkel', 0), at('merkel', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .62, chh * .3, cw * .16, chh * .12, '#3a5a8c', a);
  text('USA', cw * .7, chh * .38, { size: 2.3, align: 'center', fill: PALE, a });
  const fall = ramp(P, at('europe', .2), at('europe', .8));
  pgBox(cw * (.2 + .24 * fall), chh * .52, cw * .16, chh * .12, SKYBLUE, a);
  text('EUROPE', cw * (.28 + .24 * fall), chh * .6, { size: 2.1, align: 'center', fill: PALE, a });
  pgLine(cw * (.28 + .24 * fall), chh * .52, cw * .7, chh * .42, STONE, a * fall, 2.5);
  pgBox(cw * (.24 + .24 * fall), chh * .55, cw * .08, fs(.9), DEEP, a);
  text('EYES COVERED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FALLING IN LINE, AUTOMATICALLY', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('EUROPE THE BROKER?', fs(3), fs(4.5), { size: 3, a });
}
function sMerkel(P) {
  const a = win(P, at('merkel', 0), at('merkel', .25), at('sarkozy', 0), at('sarkozy', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .4, chh * .56, cw * .2, chh * .26, '#8a6f4d', a);
  pgFigure(cw * .5, chh * .56, fs(2.4), DEEP, a);
  pgBox(cw * .6, chh * .26, cw * .28, chh * .16, '#ffffff', a);
  const empty = ramp(P, at('merkel', .3), at('merkel', .8));
  text('...', cw * .74, chh * .36, { size: 4, align: 'center', fill: STONE, a: a * empty });
  text('THE KNESSET SPEECH', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"HISTORIC" — AND HOLLOW', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('ANGELA MERKEL', fs(3), fs(4.5), { size: 3, a });
}
function sSarkozy(P) {
  const a = win(P, at('sarkozy', 0), at('sarkozy', .25), at('carte', 0), at('carte', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .18);
    pgLine(x, chh * .8, x, chh * .42, STONE, a, 3);
    pgBox(x, chh * .42, cw * .08, chh * .07, SKYBLUE, a);
  }
  pgBox(cw * .6, chh * .58, cw * .2, chh * .14, '#ffffff', a);
  text('BOOK FAIR', cw * .7, chh * .66, { size: 2.1, align: 'center', fill: '#3a3a32', a });
  const ignore = ramp(P, at('sarkozy', .35), at('sarkozy', .85));
  pgBox(cw * .14, chh * .58, cw * .2, chh * .14, DEEP, a * ignore);
  text('GAZA', cw * .24, chh * .66, { size: 2.2, align: 'center', fill: '#e8b34b', a: a * ignore });
  text('FLAGS ON THE CHAMPS-ÉLYSÉES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE SIEGE UNMENTIONED', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('NICOLAS SARKOZY', fs(3), fs(4.5), { size: 3, a });
}
function sCarte(P) {
  const a = win(P, at('carte', 0), at('carte', .25), at('enemies', 0), at('enemies', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const hand = ramp(P, at('carte', .2), at('carte', .8));
  pgBox(cw * (.3 + .12 * hand), chh * .36, cw * .3, chh * .3, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * (.3 + .12 * hand), chh * .36, cw * .3, chh * .3); ctx.globalAlpha = 1;
  text('CARTE', cw * (.45 + .12 * hand), chh * .48, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BLANCHE', cw * (.45 + .12 * hand), chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  pgFigure(cw * .2, chh * .84, fs(2.2), OLIVE, a);
  pgFigure(cw * .82, chh * .84, fs(2.2), TERRA, a);
  text('TO KILL, DESTROY AND SETTLE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO MORE FEAR OF CRITICISM', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE BLANK CARD', fs(3), fs(4.5), { size: 3, a });
}
function sEnemies(P) {
  const a = ramp(P, at('enemies', 0), at('enemies', .3)); if (a <= 0) return;
  pgBg('#2a1f1a', DEEP);
  pgFigure(cw * .38, chh * .8, fs(2.8), PALE, a);
  pgFigure(cw * .62, chh * .8, fs(2.8), '#e8b34b', a);
  pgLine(cw * .42, chh * .64, cw * .58, chh * .64, PALE, a, 4);
  const dark = ramp(P, at('enemies', .3), at('enemies', .9));
  pgBox(cw * .68, chh * .3, cw * .24, chh * .3, '#0d0908', a * dark);
  text('GAZA', cw * .8, chh * .47, { size: 2.4, align: 'center', fill: '#e8b34b', a: a * dark });
  text('SWEET SPEECHES, SACCHARINE VISITS', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: PALE, a });
  text('WITH FRIENDS LIKE THESE...', cw / 2, chh * .94, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('ALMOST NO ENEMIES NEEDED', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sParade(P); sPilgrimage(P); sLemon(P); sIllusion(P); sOpinion(P); sFriend(P);
  sEurope(P); sMerkel(P); sSarkozy(P); sCarte(P); sEnemies(P);
  paperTop(.6);
});
