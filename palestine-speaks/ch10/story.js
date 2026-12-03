/* story.js — Palestine Speaks, Jamal Bakr: one scene per step, drawn from P alone. */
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
function psArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function psBoat(x, y, s, hull, a) {
  ctx.globalAlpha = a; ctx.fillStyle = hull; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * .7, y + s * .35); ctx.lineTo(x - s * .7, y + s * .35); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .15, y - s * .5, s * .3, s * .5);
  ctx.globalAlpha = 1;
}
function psSea(y, col, a, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) ctx.lineTo(x, y + Math.sin(x * .05 + t * 6) * fs(.7));
  ctx.stroke(); ctx.globalAlpha = 1;
}
function psFish(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s, y); ctx.lineTo(x + s * 1.5, y - s * .5); ctx.lineTo(x + s * 1.5, y + s * .5); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}

function sMarina(P) {
  const a = win(P, at('marina', 0), at('marina', .25), at('children', 0), at('children', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .72, cw, chh * .28, STONE, a);
  psSea(chh * .6, SKYBLUE, a, P);
  psBoat(cw * .3, chh * .6, fs(5), TERRA, a);
  psBoat(cw * .68, chh * .58, fs(6), PALE, a * .9);
  psFigure(cw * .3, chh * .78, fs(2.2), PALE, a);
  const haul = ramp(P, at('marina', .3), at('marina', .9));
  for (let i = 0; i < 5; i++) psFish(cw * (.6 + i * .04), chh * (.52 - haul * .06), fs(1.1), SAND, a * haul);
  text('GAZA CITY SEAPORT', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('WATCHING THE HAUL', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SAND, a });
  chip('JAMAL BAKR · FISHERMAN, 50', fs(3), fs(4.5), { size: 3, a });
}
function sChildren(P) {
  const a = win(P, at('children', 0), at('children', .25), at('before', 0), at('before', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBoat(cw * .5, chh * .66, fs(9), TERRA, a);
  psSea(chh * .7, SKYBLUE, a, P);
  psFigure(cw * .42, chh * .64, fs(3), PALE, a);
  psFigure(cw * .58, chh * .64, fs(2.4), SAND, a);
  const gen = ramp(P, at('children', .25), at('children', .9));
  for (let i = 0; i < 9; i++) dot(cw * (.14 + i * .09), chh * .86, fs(.9), i === 8 ? TERRA : OLIVE, a * gen);
  text('THIRTY-FIVE YEARS AT SEA', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('EIGHT DAUGHTERS · ONE SON', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SAND, a });
  chip('MY CHILDREN COME FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sBefore(P) {
  const a = win(P, at('before', 0), at('before', .25), at('shrinking', 0), at('shrinking', .25)); if (a <= 0) return;
  psBg('#1f2c3a', DEEP);
  psSea(chh * .45, SKYBLUE, a, P);
  psBoat(cw * .5, chh * .44, fs(8), PALE, a);
  const full = ramp(P, at('before', .2), at('before', .9));
  for (let i = 0; i < 12; i++) psFish(cw * (.18 + (i % 6) * .12), chh * (.56 + Math.floor(i / 6) * .1), fs(1.3), SAND, a * full);
  text('TWENTY NAUTICAL MILES', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('$500 IN A SINGLE DAY', cw / 2, chh * .86, { size: 3, align: 'center', fill: OLIVE, a });
  chip('BEFORE THE BLOCKADE', fs(3), fs(4.5), { size: 3, a });
}
function sShrinking(P) {
  const a = win(P, at('shrinking', 0), at('shrinking', .25), at('boats', 0), at('boats', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  const miles = [20, 12, 6, 3], cols = [OLIVE, SKYBLUE, TERRA, RED];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('shrinking', .15 + i * .16), at('shrinking', .35 + i * .16)); if (t <= 0) continue;
    const y = chh * (.3 + i * .15);
    psBox(cw * .16, y, cw * .68 * (miles[i] / 20) * t, chh * .07, cols[i], a * .85);
    text(miles[i] + ' MILES', cw * .16, y - fs(1), { size: 2.5, fill: PALE, a: a * t });
  }
  text('1993 → 2000 → 2007', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: SAND, a });
  chip('THE SHRINKING SEA', fs(3), fs(4.5), { size: 3, a });
}
function sBoats(P) {
  const a = win(P, at('boats', 0), at('boats', .25), at('empty', 0), at('empty', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psSea(chh * .62, SKYBLUE, a, P);
  psBoat(cw * .5, chh * .6, fs(11), TERRA, a);
  const lit = ramp(P, at('boats', .3), at('boats', .9));
  dot(cw * .5, chh * .47, fs(1.4), SAND, a * lit);
  ring(cw * .5, chh * .47, fs(2.5 + lit * 2), SAND, 1.5, a * lit * .7);
  psBox(cw * .44, chh * .52, cw * .12, chh * .06, SKYBLUE, a * lit);
  for (let i = 0; i < 3; i++) psFigure(cw * (.38 + i * .12), chh * .58, fs(1.9), PALE, a);
  text('LIGHTS · ICE · GPS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('TWENTY FEET · CREW OF FOUR', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: SAND, a });
  chip('THE BOATS', fs(3), fs(4.5), { size: 3, a });
}
function sEmpty(P) {
  const a = win(P, at('empty', 0), at('empty', .25), at('gunboats', 0), at('gunboats', .25)); if (a <= 0) return;
  psBg('#1f2c3a', DEEP);
  psSea(chh * .55, STONE, a, P);
  psBoat(cw * .5, chh * .53, fs(9), STONE, a);
  const pull = ramp(P, at('empty', .25), at('empty', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = SAND; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .55); ctx.lineTo(cw * (.62 + .14 * pull), chh * (.55 + .16 * pull));
  ctx.moveTo(cw * .62, chh * .55); ctx.lineTo(cw * (.7 + .14 * pull), chh * (.6 + .16 * pull));
  ctx.moveTo(cw * .62, chh * .55); ctx.lineTo(cw * (.78 + .14 * pull), chh * (.55 + .16 * pull)); ctx.stroke(); ctx.globalAlpha = 1;
  psFish(cw * .8, chh * .74, fs(1.2), STONE, a * pull * .6);
  text('EMPTY NETS OVER MUD', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('OWING THE GAS STATION', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: RED, a });
  chip('LOSING MONEY MOST DAYS', fs(3), fs(4.5), { size: 3, a });
}
function sGunboats(P) {
  const a = win(P, at('gunboats', 0), at('gunboats', .25), at('cousin', 0), at('cousin', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psSea(chh * .6, SKYBLUE, a, P);
  psBoat(cw * .3, chh * .58, fs(5), TERRA, a);
  for (let i = 0; i < 3; i++) psBoat(cw * (.58 + i * .14), chh * (.4 + i * .05), fs(4.5), '#3a4656', a);
  const close = ramp(P, at('gunboats', .3), at('gunboats', .9));
  psArrow(cw * .52, chh * .42, cw * (.4 - .02 * close), chh * .55, RED, a * close, 2.5);
  text('THREE GUNBOATS A DAY', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('MEGAPHONES · WATER CANNONS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: SAND, a });
  chip('EVERY DAY ON THE WATER', fs(3), fs(4.5), { size: 3, a });
}
function sCousin(P) {
  const a = win(P, at('cousin', 0), at('cousin', .25), at('khadeer', 0), at('khadeer', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psSea(chh * .58, SKYBLUE, a, P);
  psBoat(cw * .5, chh * .56, fs(6), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .25); ctx.lineTo(cw * .62, chh * .8); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  const shot = ramp(P, at('cousin', .4), at('cousin', .8));
  dot(cw * .56, chh * .5, fs(1.2), RED, a * shot);
  text('THREE-MILE LINE', cw * .62, chh * .2, { size: 2.6, align: 'center', fill: RED, a });
  text('NINETEEN · NEWLY ENGAGED', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: SAND, a });
  chip('EVERY DAY I EXPECT TO BE KILLED', fs(3), fs(4.5), { size: 3, a });
}
function sKhadeer(P) {
  const a = win(P, at('khadeer', 0), at('khadeer', .25), at('mast', 0), at('mast', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psSea(chh * .62, SKYBLUE, a, P);
  psBoat(cw * .35, chh * .6, fs(6), TERRA, a);
  psBoat(cw * .75, chh * .5, fs(5), '#3a4656', a);
  const hit = ramp(P, at('khadeer', .35), at('khadeer', .75));
  psArrow(cw * .68, chh * .52, cw * .42, chh * .6, RED, a * hit, 3);
  dot(cw * .4, chh * .6, fs(1 + hit * 1.6), TERRA, a * hit);
  for (let i = 0; i < 4; i++) psFigure(cw * (.28 + i * .06), chh * .72, fs(1.4), SAND, a * hit);
  text('28 NOVEMBER 2012', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('TWO MILES FROM THE MARINA', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: SAND, a });
  chip('THE NEW BOAT', fs(3), fs(4.5), { size: 3, a });
}
function sMast(P) {
  const a = win(P, at('mast', 0), at('mast', .25), at('seizures', 0), at('seizures', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psSea(chh * .66, SKYBLUE, a, P);
  psBoat(cw * .5, chh * .62, fs(9), '#3a4656', a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .62); ctx.lineTo(cw * .5, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  const held = ramp(P, at('mast', .25), at('mast', .9));
  psFigure(cw * .5, chh * .55, fs(2.2), SAND, a * held);
  ring(cw * .5, chh * .42, fs(1.2), RED, 2, a * held);
  text('HANDCUFFED THREE HOURS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('I GOT MY SOUL BACK', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: OLIVE, a });
  chip('THE SON WHO CAME HOME', fs(3), fs(4.5), { size: 3, a });
}
function sSeizures(P) {
  const a = win(P, at('seizures', 0), at('seizures', .25), at('fish', 0), at('fish', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(0, chh * .7, cw, chh * .3, STONE, a);
  psBoat(cw * .3, chh * .66, fs(5), STONE, a);
  psBox(cw * .58, chh * .5, cw * .16, chh * .14, SAND, a);
  psBox(cw * .76, chh * .54, cw * .1, chh * .1, OLIVE, a);
  const gone = ramp(P, at('seizures', .3), at('seizures', .9));
  text('$10,000', cw * .3, chh * (.5 - gone * .08), { size: 3, align: 'center', fill: RED, a: a * (1 - gone * .5) });
  text('FLOUR AND OIL AID', cw * .66, chh * .42, { size: 2.6, align: 'center', fill: SAND, a });
  text('$30 A DAY WOULD BE INCREDIBLE', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('BOATS SEIZED · NEVER RETURNED', fs(3), fs(4.5), { size: 3, a });
}
function sFish(P) {
  const a = ramp(P, at('fish', 0), at('fish', .3)); if (a <= 0) return;
  psBg('#1f2c3a', DEEP);
  psSea(chh * .5, SKYBLUE, a, P);
  psBoat(cw * .5, chh * .48, fs(8), TERRA, a);
  psFigure(cw * .5, chh * .46, fs(2.6), PALE, a);
  const swim = ramp(P, at('fish', .3), at('fish', .95));
  for (let i = 0; i < 3; i++) psFish(cw * (.25 + i * .22 + swim * .08), chh * (.66 + i * .06), fs(1.6), SAND, a * swim);
  text('I FEEL LIKE I’M A FISH', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('IF I LEAVE THE SEA, I WILL DIE', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: SAND, a });
  chip('HE WILL NOT LEAVE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMarina(P); sChildren(P); sBefore(P); sShrinking(P); sBoats(P); sEmpty(P);
  sGunboats(P); sCousin(P); sKhadeer(P); sMast(P); sSeizures(P); sFish(P);
  paperTop(.6);
});
