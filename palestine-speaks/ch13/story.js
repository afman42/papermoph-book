/* story.js — Palestine Speaks, "Ahmad Al-Qaraeen": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, w, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .06, y); ctx.lineTo(x + w * .5, y - h * .4); ctx.lineTo(x + w * 1.06, y);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .9);
}
function psTree(x, y, s, a) {
  psLine(x, y, x, y - s * 1.4, '#5a4632', Math.max(2, s * .22), a);
  dot(x - s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x + s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x, y - s * 2.1, s * .65, OLIVE, a);
}
function psSun(x, y, r, a) {
  dot(x, y, r, '#e8b34b', a);
  ring(x, y, r * 1.5, '#e8b34b', 2, a * .5);
}
function psDome(x, y, w, a) {
  psBox(x - w * .5, y, w, fs(3.2), STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(x, y, w * .32, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y - w * .36, fs(.6), '#e8b34b', a);
}
function psTruck(x, y, w, a) {
  psBox(x, y - w * .42, w * .62, w * .42, TERRA, a);
  psBox(x + w * .62, y - w * .3, w * .3, w * .3, OLIVE, a);
  psBox(x + w * .66, y - w * .28, w * .16, w * .12, PALE, a);
  dot(x + w * .16, y, w * .09, DEEP, a);
  dot(x + w * .76, y, w * .09, DEEP, a);
}
function psSmoke(x, y, s, a, t) {
  for (let i = 0; i < 5; i++) {
    const f = clamp(t - i * .12); if (f <= 0) continue;
    dot(x + Math.sin(i * 1.7) * s * .5, y - f * s * 2.2, s * (.25 + f * .3), STONE, a * f * .7);
  }
}

function sSilwan(P) {
  const a = win(P, at('silwan', 0), at('silwan', .25), at('roots', 0), at('roots', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psSun(cw * .86, chh * .18, fs(2.6), a);
  psDome(cw * .5, chh * .3, cw * .34, a);
  psLine(0, chh * .62, cw, chh * .62, STONE, 3, a * .6);
  const R = rng(13);
  for (let i = 0; i < 7; i++) {
    const x = cw * (.06 + i * .135), w = cw * .11, h = chh * (.1 + R() * .08);
    psHouse(x, chh * .78 - h, w, h, i % 2 ? '#cbb891' : PALE, a);
  }
  // rubble of the demolished playground
  const t = ramp(P, at('silwan', .5), at('silwan', .95));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.2 + i * .1), y = chh * .86;
    psLine(x, y, x + fs(2.4) * t, y - fs(1.4) * t, STONE, 2.5, a * t);
    psLine(x + fs(2.4) * t, y, x, y - fs(1.4) * t, STONE, 2.5, a * t);
  }
  psFigure(cw * .32, chh * .8, fs(1.1), TERRA, a * t);
  psFigure(cw * .58, chh * .8, fs(1.1), OLIVE, a * t);
  text('SILWAN · EAST JERUSALEM', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  chip('30,000 PEOPLE · ONE HILL', fs(3), fs(4.5), { size: 3, a });
}
function sRoots(P) {
  const a = win(P, at('roots', 0), at('roots', .25), at('tourist', 0), at('tourist', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  psHouse(cw * .34, chh * .55, cw * .32, chh * .26, PALE, a);
  psTree(cw * .22, chh * .81, fs(3.4), a);
  psTree(cw * .78, chh * .81, fs(3.4), a);
  // family line above the house
  const grow = ramp(P, at('roots', .2), at('roots', .9));
  psLine(cw * .5, chh * .55, cw * .5, chh * (.55 - .16 * grow), '#5a4632', 3, a * grow);
  const names = ['FATHER', "FATHER'S FATHER", 'AND BEFORE'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('roots', .3 + i * .16), at('roots', .45 + i * .16)); if (t <= 0) continue;
    const y = chh * (.4 - i * .06);
    dot(cw * .5, y, fs(1.2), TERRA, a * t);
    text(names[i], cw * .54, y + fs(.8), { size: 2.2, fill: '#6b5836', a: a * t });
  }
  text('"ALL OF MY DREAMS START FROM HERE"', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('BORN IN SILWAN · 1971', fs(3), fs(4.5), { size: 3, a });
}
function sTourist(P) {
  const a = win(P, at('tourist', 0), at('tourist', .25), at('factory', 0), at('factory', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  // the pool
  psBox(cw * .14, chh * .5, cw * .5, chh * .3, SKYBLUE, a * .85);
  psLine(cw * .14, chh * .5, cw * .64, chh * .5, STONE, 3, a);
  const shimmer = ramp(P, at('tourist', .2), at('tourist', .9));
  for (let i = 0; i < 4; i++) {
    const y = chh * (.56 + i * .055);
    psLine(cw * .18 + cw * .1 * shimmer * (i % 2 ? 1 : -1) * .3, y, cw * .42, y, PALE, 2, a * .6);
  }
  // boy with a tray of drinks
  psFigure(cw * .76, chh * .8, fs(2.2), TERRA, a);
  psBox(cw * .7, chh * .6, cw * .12, fs(.5), '#5a4632', a);
  dot(cw * .735, chh * .585, fs(.7), '#e8b34b', a);
  dot(cw * .78, chh * .585, fs(.7), OLIVE, a);
  text('DRINKS · ICE CREAM · SOUVENIRS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#6b5836', a });
  text('ENGLISH BEFORE SCHOOL', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('WORKING THE STREETS AT SIX', fs(3), fs(4.5), { size: 3, a });
}
function sFactory(P) {
  const a = win(P, at('factory', 0), at('factory', .25), at('blankcheck', 0), at('blankcheck', .25)); if (a <= 0) return;
  psBg('#ddd2b8', '#b8a97f');
  psBox(cw * .16, chh * .42, cw * .68, chh * .4, STONE, a);
  psBox(cw * .22, chh * .26, cw * .08, chh * .16, STONE, a);
  psBox(cw * .7, chh * .26, cw * .08, chh * .16, STONE, a);
  psSmoke(cw * .26, chh * .26, fs(3), a, ramp(P, at('factory', .1), at('factory', .6)));
  // metal bars becoming a tank silhouette
  const t = ramp(P, at('factory', .35), at('factory', .9));
  for (let i = 0; i < 3; i++) psBox(cw * (.24 + i * .1), chh * .74, cw * .07, fs(1.1), DEEP, a * t);
  psBox(cw * .6, chh * .68, cw * .18, chh * .1, DEEP, a * t);
  psBox(cw * .64, chh * .6, cw * .1, chh * .08, DEEP, a * t);
  psLine(cw * .74, chh * .63, cw * .86, chh * .63, DEEP, 3, a * t);
  psLine(cw * .6, chh * .8, cw * .78, chh * .8, DEEP, 3, a * t);
  psFigure(cw * .12, chh * .82, fs(2), TERRA, a);
  psLine(cw * .12, chh * .82, cw * .2, chh * .9, TERRA, 3, a * t);
  text('"FOR THE TANKS AND AIRPLANES"', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: DEEP, a });
  text('SO HE QUIT', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('TWO YEARS SHAPING METAL', fs(3), fs(4.5), { size: 3, a });
}
function sBlankcheck(P) {
  const a = win(P, at('blankcheck', 0), at('blankcheck', .25), at('pool', 0), at('pool', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  psHouse(cw * .6, chh * .5, cw * .26, chh * .3, PALE, a);
  // the blank check, handed over
  const t = ramp(P, at('blankcheck', .25), at('blankcheck', .85));
  const cx = lerp(cw * .14, cw * .42, t), cy = chh * .5;
  psBox(cx, cy, cw * .2, chh * .13, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cx, cy, cw * .2, chh * .13); ctx.globalAlpha = 1;
  text('ANY FIGURE', cx + cw * .1, cy + chh * .075, { size: 2.3, align: 'center', fill: DEEP, a });
  psFigure(cw * .12, chh * .8, fs(2.4), DEEP, a);
  psFigure(cw * .52, chh * .8, fs(2.4), TERRA, a);
  // refusal: a red slash over the check once it arrives
  psLine(cx, cy + chh * .13, cx + cw * .2, cy, RED, 4, a * ramp(P, at('blankcheck', .8), at('blankcheck', .95)));
  text('SETTLERS MOVE IN · 1991', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('HIS FATHER REFUSED', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('A BLANK CHECK FOR THE HOUSE', fs(3), fs(4.5), { size: 3, a });
}
function sPool(P) {
  const a = win(P, at('pool', 0), at('pool', .25), at('mover', 0), at('mover', .25)); if (a <= 0) return;
  psBg('#e5d9bd', '#c9b98d');
  psBox(cw * .2, chh * .44, cw * .6, chh * .32, SKYBLUE, a * .85);
  // fence + gate + guard
  const t = ramp(P, at('pool', .2), at('pool', .8));
  for (let i = 0; i < 9; i++) {
    const x = cw * (.16 + i * .085);
    psLine(x, chh * .8, x, chh * (.8 - .3 * t), DEEP, 2.5, a * t);
  }
  psLine(cw * .16, chh * (.8 - .3 * t), cw * .84, chh * (.8 - .3 * t), DEEP, 2.5, a * t);
  psFigure(cw * .5, chh * .78, fs(2.4), DEEP, a * t);
  psLine(cw * .5, chh * .66, cw * .58, chh * .56, DEEP, 3, a * t);
  psFigure(cw * .3, chh * .86, fs(1.9), TERRA, a);
  psFigure(cw * .7, chh * .86, fs(1.9), OLIVE, a);
  text('"PALESTINIANS AREN\'T ALLOWED"', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: RED, a: a * t });
  chip('THE POOL, NOW GUARDED', fs(3), fs(4.5), { size: 3, a });
}
function sMover(P) {
  const a = win(P, at('mover', 0), at('mover', .25), at('street', 0), at('street', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psSun(cw * .84, chh * .18, fs(2.6), a);
  psLine(0, chh * .82, cw, chh * .82, STONE, 3, a * .6);
  const drive = ramp(P, at('mover', .15), at('mover', .9));
  psTruck(lerp(cw * .08, cw * .5, drive), chh * .82, cw * .34, a);
  psBox(cw * .08 + cw * .06, chh * .5, cw * .12, chh * .12, '#5a4632', a * drive);
  psHouse(cw * .78, chh * .52, cw * .16, chh * .2, PALE, a);
  psFigure(cw * .82, chh * .8, fs(1.8), OLIVE, a);
  psFigure(cw * .88, chh * .8, fs(1.8), TERRA, a);
  psFigure(cw * .85, chh * .8, fs(1.2), SKYBLUE, a);
  text('MARRIAGE · TWO SONS · HIS OWN TRUCK', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('FOR MANY YEARS, LIFE WAS GOOD', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('A MOVER FOR EVERYONE', fs(3), fs(4.5), { size: 3, a });
}
function sStreet(P) {
  const a = win(P, at('street', 0), at('street', .25), at('shot', 0), at('shot', .25)); if (a <= 0) return;
  psBg('#3a4450', DEEP);
  psHouse(cw * .06, chh * .34, cw * .2, chh * .3, '#2c3540', a);
  psHouse(cw * .74, chh * .34, cw * .2, chh * .3, '#2c3540', a);
  dot(cw * .16, chh * .48, fs(1), '#e8b34b', a * .8);
  dot(cw * .84, chh * .48, fs(1), '#e8b34b', a * .8);
  psLine(0, chh * .82, cw, chh * .82, STONE, 3, a * .5);
  // crowd, two settlers, two small boys
  const t = ramp(P, at('street', .2), at('street', .9));
  psFigure(cw * .3, chh * .82, fs(2.2), PALE, a);
  psFigure(cw * .38, chh * .82, fs(2.2), PALE, a * .8);
  psFigure(cw * .62, chh * .82, fs(2.4), DEEP, a);
  psFigure(cw * .7, chh * .82, fs(2.4), DEEP, a);
  psFigure(cw * (.52 + .03 * t), chh * .82, fs(1.2), SKYBLUE, a);
  psFigure(cw * (.56 + .03 * t), chh * .82, fs(1.2), OLIVE, a);
  psFigure(cw * .14, chh * .82, fs(2.4), TERRA, a);
  text('RAMADAN EVENING · 11 SEPT 2009', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('HIS SONS ARE IN THE STREET', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * t });
  chip('SHOUTING OUTSIDE', fs(3), fs(4.5), { size: 3, a });
}
function sShot(P) {
  const a = win(P, at('shot', 0), at('shot', .25), at('hospital', 0), at('hospital', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  psLine(0, chh * .82, cw, chh * .82, STONE, 3, a * .5);
  psFigure(cw * .34, chh * .82, fs(2.6), TERRA, a);
  psFigure(cw * .44, chh * .82, fs(1.3), SKYBLUE, a);
  psFigure(cw * .68, chh * .82, fs(2.6), DEEP, a);
  // raised rifle, then the shot
  const aim = ramp(P, at('shot', .2), at('shot', .55));
  psLine(cw * .66, chh * .6, lerp(cw * .66, cw * .52, aim), lerp(chh * .42, chh * .58, aim), DEEP, 4, a);
  const fire = ramp(P, at('shot', .6), at('shot', .68));
  dot(lerp(cw * .52, cw * .44, fire), chh * .58, fs(.8), '#e8b34b', a * (1 - fire * .4));
  const fall = ramp(P, at('shot', .7), at('shot', .95));
  psLine(cw * .34, chh * .82, cw * (.34 - .08 * fall), chh * (.82 - .1 * fall), TERRA, 5, a * fall);
  psSmoke(cw * .34, chh * .62, fs(3), a, fall);
  dot(cw * .36, chh * .84, fs(1.6), RED, a * fall * .8);
  text('"WHY ARE YOU DOING THIS?"', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('YOU SENSE THE SMOKE INSIDE YOU', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: RED, a: a * fall });
  chip('TWO SHOTS', fs(3), fs(4.5), { size: 3, a });
}
function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('cane', 0), at('cane', .25)); if (a <= 0) return;
  psBg('#e8dcc3', '#cfc09a');
  psBox(cw * .3, chh * .2, cw * .4, chh * .44, PALE, a);
  psBox(cw * .46, chh * .28, cw * .08, chh * .08, RED, a);
  psBox(cw * .42, chh * .3, cw * .16, fs(1.6), RED, a);
  // the car, stopped twice
  const t = ramp(P, at('hospital', .15), at('hospital', .85));
  const cx = lerp(cw * .1, cw * .34, t);
  psBox(cx, chh * .74, cw * .24, chh * .09, SKYBLUE, a);
  psBox(cx + cw * .05, chh * .66, cw * .14, chh * .08, SKYBLUE, a);
  dot(cx + cw * .05, chh * .84, fs(1.3), DEEP, a);
  dot(cx + cw * .19, chh * .84, fs(1.3), DEEP, a);
  dot(cx + cw * .1, chh * .74, fs(1.1), RED, a * .9);
  psFigure(cw * .62, chh * .84, fs(2.2), DEEP, a * t);
  psFigure(cw * .7, chh * .84, fs(2.2), DEEP, a * t);
  text('STOPPED TWICE ON THE WAY', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('FIVE HOURS OF SURGERY', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('EIGHT UNITS OF BLOOD', fs(3), fs(4.5), { size: 3, a });
}
function sCane(P) {
  const a = win(P, at('cane', 0), at('cane', .25), at('nonviolence', 0), at('nonviolence', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  psLine(0, chh * .82, cw, chh * .82, STONE, 3, a * .6);
  // wheelchair → walker → cane
  const t = ramp(P, at('cane', .15), at('cane', .9));
  const stage = t < .4 ? 0 : t < .72 ? 1 : 2;
  psFigure(cw * .4, chh * .82, fs(2.6), TERRA, a);
  if (stage === 0) {
    ring(cw * .34, chh * .76, fs(2.2), DEEP, 3, a);
    ring(cw * .47, chh * .8, fs(1.2), DEEP, 3, a);
    psLine(cw * .36, chh * .68, cw * .46, chh * .68, DEEP, 3, a);
  } else if (stage === 1) {
    psLine(cw * .46, chh * .6, cw * .5, chh * .82, DEEP, 3, a);
    psLine(cw * .52, chh * .6, cw * .56, chh * .82, DEEP, 3, a);
    psLine(cw * .46, chh * .6, cw * .52, chh * .6, DEEP, 3, a);
  } else {
    psLine(cw * .47, chh * .58, cw * .5, chh * .82, '#5a4632', 3.5, a);
    psLine(cw * .47, chh * .58, cw * .45, chh * .55, '#5a4632', 3.5, a);
  }
  psFigure(cw * .68, chh * .82, fs(1.5), SKYBLUE, a);
  psFigure(cw * .76, chh * .82, fs(1.5), OLIVE, a);
  const labels = ['EIGHT MONTHS IN A WHEELCHAIR', 'THEN A WALKER', 'NOW A CANE · FIVE SURGERIES'];
  text(labels[stage], cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('"MY SONS NEED MORE FROM ME"', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('A WORKING BODY, LOST', fs(3), fs(4.5), { size: 3, a });
}
function sNonviolence(P) {
  const a = ramp(P, at('nonviolence', 0), at('nonviolence', .3)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psSun(cw * .5, chh * .3, fs(3.4), a);
  psHouse(cw * .36, chh * .52, cw * .28, chh * .28, PALE, a);
  psTree(cw * .24, chh * .8, fs(3.2), a);
  psTree(cw * .76, chh * .8, fs(3.2), a);
  psFigure(cw * .46, chh * .82, fs(2.4), TERRA, a);
  psFigure(cw * .55, chh * .82, fs(1.4), SKYBLUE, a);
  psFigure(cw * .61, chh * .82, fs(1.4), OLIVE, a);
  const t = ramp(P, at('nonviolence', .3), at('nonviolence', .9));
  psLine(cw * .46, chh * .62, lerp(cw * .46, cw * .56, t), chh * .68, TERRA, 3, a * t);
  text('ONE DAY IN JAIL · FILE CLOSED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: STONE, a });
  text('"IF YOU USE VIOLENCE, YOU WILL LOSE"', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: OLIVE, a: a * t });
}

scrollStory(P => {
  sSilwan(P); sRoots(P); sTourist(P); sFactory(P); sBlankcheck(P); sPool(P);
  sMover(P); sStreet(P); sShot(P); sHospital(P); sCane(P); sNonviolence(P);
  paperTop(.6);
});
