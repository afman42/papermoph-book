/* story.js — Palestine Speaks, "Abdelrahman Al-Ahmar": one scene per step, drawn from P alone. */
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
function psHouse(x, y, w, h, wall, roof, a) {
  psBox(x, y, w, h, wall, a);
  ctx.globalAlpha = a; ctx.fillStyle = roof; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .8);
}
function psTent(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psBars(x, y, w, h, n, a) {
  for (let i = 0; i < n; i++) psBox(x + i * (w / (n - 1)), y, cw * .015, h, STONE, a);
  psBox(x - cw * .02, y, w + cw * .05, chh * .025, STONE, a);
  psBox(x - cw * .02, y + h, w + cw * .05, chh * .025, STONE, a);
}
function psBook(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - s, y - s * .3); ctx.lineTo(x - s, y + s * .5); ctx.lineTo(x, y + s * .8);
  ctx.lineTo(x + s, y + s * .5); ctx.lineTo(x + s, y - s * .3); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}

function sCamp(P) {
  const a = win(P, at('camp', 0), at('camp', .25), at('teargas', 0), at('teargas', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .78, cw, chh * .22, STONE, a * .6);
  psTent(cw * .1, chh * .78, cw * .16, chh * .16, a * .9);
  psTent(cw * .3, chh * .78, cw * .14, chh * .14, a * .8);
  psHouse(cw * .52, chh * .6, cw * .16, chh * .18, '#cbbfa5', '#8a94a0', a);
  psHouse(cw * .72, chh * .63, cw * .13, chh * .15, '#cbbfa5', '#8a94a0', a * .9);
  // oil barrel fire
  psBox(cw * .44, chh * .7, cw * .05, chh * .09, '#5a4a3a', a);
  dot(cw * .465, chh * .68, fs(1.2), '#e8b34b', a);
  dot(cw * .465, chh * .66, fs(.8), TERRA, a);
  psFigure(cw * .4, chh * .82, fs(1.3), TERRA, a); psFigure(cw * .52, chh * .82, fs(1.3), OLIVE, a);
  psFigure(cw * .64, chh * .84, fs(1), DEEP, a);
  text('DEHEISHEH CAMP · BORN 1967', cw / 2, chh * .2, { size: 3, align: 'center', fill: DEEP, a });
  text("WE DIDN'T EVEN HAVE COCA COLA", cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE SAME AGE AS THE OCCUPATION', fs(3), fs(4.5), { size: 2.8, a });
}
function sTeargas(P) {
  const a = win(P, at('teargas', 0), at('teargas', .25), at('backpack', 0), at('backpack', .25)); if (a <= 0) return;
  psBg('#8a94a0', '#3d4a3a');
  psBox(0, chh * .8, cw, chh * .2, '#2c3540', a);
  // fence
  const fence = ramp(P, at('teargas', .3), at('teargas', .9));
  for (let i = 0; i < 9; i++) psBox(cw * (.08 + i * .1), chh * (.8 - .42 * fence), cw * .015, chh * .42 * fence, DEEP, a * .8);
  psBox(cw * .06, chh * (.8 - .42 * fence), cw * .88, chh * .02, DEEP, a * .8 * fence);
  // gas canisters + smoke
  for (let i = 0; i < 3; i++) {
    const x = cw * (.3 + i * .18), y = chh * .72;
    dot(x, y, fs(2.2), PALE, a * .35); dot(x + fs(2), y - fs(1.5), fs(1.6), PALE, a * .3);
    psBox(x - fs(.6), y + fs(1.5), fs(1.2), fs(2), '#c98a2e', a);
  }
  psFigure(cw * .2, chh * .84, fs(1.3), PALE, a); psFigure(cw * .62, chh * .84, fs(1.3), PALE, a);
  text('BUSES, BULLETS, TEAR GAS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('CURFEW AT SEVEN P.M.', cw / 2, chh * .92, { size: 3, align: 'center', fill: '#e8b34b', a: a * fence });
  chip('A TWENTY-FOOT FENCE', fs(3), fs(4.5), { size: 3, a });
}
function sBackpack(P) {
  const a = win(P, at('backpack', 0), at('backpack', .25), at('stones', 0), at('stones', .25)); if (a <= 0) return;
  psBg('#c9c2b0', '#8f8875');
  psBox(0, chh * .82, cw, chh * .18, '#6b7c4a', a * .5);
  // gutter water
  psBox(cw * .1, chh * .78, cw * .8, chh * .06, SKYBLUE, a * .7);
  const fall = ramp(P, at('backpack', .35), at('backpack', .85));
  // green backpack falling into gutter
  const bx = lerp(cw * .34, cw * .5, fall), by = lerp(chh * .5, chh * .76, fall);
  psBox(bx, by, cw * .1, chh * .13, OLIVE, a);
  psBox(bx + cw * .02, by + chh * .03, cw * .06, chh * .05, '#55663d', a);
  // wet books
  psBox(cw * .58, chh * .8, cw * .08, chh * .03, '#d8cfc0', a * fall);
  psBox(cw * .68, chh * .81, cw * .07, chh * .03, '#cbbfa5', a * fall);
  psFigure(cw * .22, chh * .8, fs(1.8), TERRA, a);
  psFigure(cw * .78, chh * .8, fs(1.8), DEEP, a); psFigure(cw * .84, chh * .8, fs(1.8), DEEP, a);
  text('HIS FIRST BACKPACK — GREEN', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: DEEP, a });
  text('BOOKS WET AND RUINED', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: RED, a: a * fall });
  chip('AGE FOURTEEN', fs(3), fs(4.5), { size: 3, a });
}
function sStones(P) {
  const a = win(P, at('stones', 0), at('stones', .25), at('arrest', 0), at('arrest', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .8, cw, chh * .2, STONE, a * .55);
  // wall with slogan marks
  psBox(cw * .55, chh * .42, cw * .36, chh * .36, '#cbbfa5', a);
  const grow = ramp(P, at('stones', .25), at('stones', .9));
  ctx.globalAlpha = a * grow; ctx.strokeStyle = DEEP; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .6, chh * .52); ctx.lineTo(cw * .86, chh * .52);
  ctx.moveTo(cw * .6, chh * .6); ctx.lineTo(cw * .8, chh * .6); ctx.stroke(); ctx.globalAlpha = 1;
  // flag pole
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .8); ctx.lineTo(cw * .3, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  psBox(cw * .3, chh * .34, cw * .16, chh * .05, DEEP, a * grow);
  psBox(cw * .3, chh * .39, cw * .16, chh * .05, PALE, a * grow);
  psBox(cw * .3, chh * .44, cw * .16, chh * .05, OLIVE, a * grow);
  psFigure(cw * .18, chh * .82, fs(1.4), TERRA, a); psFigure(cw * .42, chh * .82, fs(1.2), OLIVE, a);
  dot(cw * (.48 + .1 * grow), chh * (.55 - .1 * grow), fs(.7), STONE, a);
  text('FLAGS AND SLOGANS — ILLEGAL THEN', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: DEEP, a });
  text('IT WAS ALREADY INTIFADA', cw / 2, chh * .92, { size: 3, align: 'center', fill: TERRA, a });
  chip('THROWING STONES FROM AGE TEN', fs(3), fs(4.5), { size: 2.8, a });
}
function sArrest(P) {
  const a = win(P, at('arrest', 0), at('arrest', .25), at('interrogation', 0), at('interrogation', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  psBox(0, chh * .82, cw, chh * .18, '#e8e2d0', a * .85);
  // snowflakes
  const r = rng(42);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .7, fs(.5), PALE, a * .8);
  // five boys with bags on heads
  for (let i = 0; i < 5; i++) {
    const x = cw * (.22 + i * .13);
    psFigure(x, chh * .84, fs(1.5), '#8a94a0', a);
    psBox(x - fs(1), chh * .56, fs(2), fs(2.2), '#5a4a3a', a);
  }
  text('DECEMBER 11, 1984 — SNOW', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('FORTY-FIVE DAYS IN THE COLD', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: SKYBLUE, a });
  chip('AL-MUSKUBIYA', fs(3), fs(4.5), { size: 3, a });
}
function sInterrogation(P) {
  const a = win(P, at('interrogation', 0), at('interrogation', .25), at('damun', 0), at('damun', .25)); if (a <= 0) return;
  psBg('#232c36', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#1a212b', a);
  // chair + bound figure
  const cx = cw * .5;
  psBox(cx - cw * .08, chh * .62, cw * .16, chh * .03, STONE, a);
  psBox(cx - cw * .08, chh * .62, cw * .03, chh * .2, STONE, a);
  psBox(cx + cw * .05, chh * .62, cw * .03, chh * .2, STONE, a);
  psFigure(cx, chh * .64, fs(1.7), '#8a94a0', a);
  psBox(cx - fs(1.1), chh * .42, fs(2.2), fs(2.4), '#5a4a3a', a);
  // repeated question marks rising
  const grow = ramp(P, at('interrogation', .25), at('interrogation', .9));
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('interrogation', .25 + i * .18), at('interrogation', .5 + i * .18)); if (t <= 0) continue;
    text('WHAT DID YOU DO?', cw * (.5 + (i - 1) * .04), chh * (.36 - i * .07), { size: 2.6 - i * .2, align: 'center', fill: i === 0 ? RED : PALE, a: a * t });
  }
  // lawyer figure with light
  psFigure(cw * .8, chh * .84, fs(1.6), PALE, a * grow);
  dot(cw * .8, chh * .6, fs(2), '#e8b34b', a * grow * .5);
  text('TWO MONTHS OF INTERROGATION', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('LAWYER LEA TSEMEL ARRIVES', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('FOUR YEARS — MOTHER FAINTED', fs(3), fs(4.5), { size: 2.8, a });
}
function sDamun(P) {
  const a = win(P, at('damun', 0), at('damun', .25), at('ashkelon', 0), at('ashkelon', .25)); if (a <= 0) return;
  psBg('#3d4a5a', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#232c36', a);
  psBars(cw * .14, chh * .3, cw * .72, chh * .5, 7, a);
  // empty plates
  for (let i = 0; i < 3; i++) {
    const x = cw * (.32 + i * .18);
    ring(x, chh * .88, fs(2), STONE, 2.5, a);
  }
  const grow = ramp(P, at('damun', .3), at('damun', .9));
  // day counter 18
  text('DAY ' + Math.max(1, Math.round(18 * grow)), cw / 2, chh * .5, { size: 4.2, align: 'center', fill: '#e8b34b', a });
  psCheck(cw * .5, chh * .66, fs(1.6), OLIVE, a * grow);
  text('DAMUN PRISON · HUNGER STRIKE 1986', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('FOOD, BLANKETS, EXERCISE — WON', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: OLIVE, a: a * grow });
  chip('DREAMING OF A MUSTACHE', fs(3), fs(4.5), { size: 3, a });
}
function sAshkelon(P) {
  const a = win(P, at('ashkelon', 0), at('ashkelon', .25), at('solitary', 0), at('solitary', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#232c36', a);
  psBars(cw * .06, chh * .28, cw * .16, chh * .52, 3, a * .7);
  psBars(cw * .78, chh * .28, cw * .16, chh * .52, 3, a * .7);
  const grow = ramp(P, at('ashkelon', .25), at('ashkelon', .9));
  // lecture semicircle
  psFigure(cw * .5, chh * .52, fs(2), PALE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('ashkelon', .3 + i * .1), at('ashkelon', .5 + i * .1)); if (t <= 0) continue;
    const x = cw * (.28 + i * .11);
    psFigure(x, chh * .8, fs(1.3), OLIVE, a * t);
    psBook(x, chh * .72, fs(1.4), '#d8cfc0', a * t);
  }
  text('HISTORY · ECONOMICS · PHILOSOPHY · LANGUAGES', cw / 2, chh * .18, { size: 2.4, align: 'center', fill: PALE, a });
  text('A UNIVERSITY BEHIND BARS', cw / 2, chh * .93, { size: 3, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('ASHKELON — HARVARD OR OXFORD', fs(3), fs(4.5), { size: 2.8, a });
}
function sSolitary(P) {
  const a = win(P, at('solitary', 0), at('solitary', .25), at('shaking', 0), at('shaking', .25)); if (a <= 0) return;
  psBg('#1a212b', DEEP);
  // solitary cell
  psBox(cw * .36, chh * .32, cw * .28, chh * .48, '#232c36', a);
  psBars(cw * .42, chh * .4, cw * .16, chh * .32, 4, a);
  // fire protest flames
  const fire = ramp(P, at('solitary', .4), at('solitary', .85));
  dot(cw * .5, chh * (.72 - .04 * fire), fs(1 + 1.6 * fire), TERRA, a * fire);
  dot(cw * .5, chh * (.72 - .08 * fire), fs(.7 + 1.1 * fire), '#e8b34b', a * fire);
  dot(cw * .44, chh * .74, fs(.9 * fire + .1), TERRA, a * fire * .8);
  dot(cw * .56, chh * .74, fs(.9 * fire + .1), TERRA, a * fire * .8);
  // tent for Ktzi'ot
  psTent(cw * .76, chh * .8, cw * .16, chh * .16, a * .8);
  psFigure(cw * .2, chh * .84, fs(1.5), PALE, a);
  text('SOLITARY — THEN FIRE IN PROTEST', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text("KTZI'OT: JUST LIKE THE POPE", cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('48 HOSPITALIZED', fs(3), fs(4.5), { size: 3, a });
}
function sShaking(P) {
  const a = win(P, at('shaking', 0), at('shaking', .25), at('megiddo', 0), at('megiddo', .25)); if (a <= 0) return;
  psBg('#232c36', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#1a212b', a);
  // slanted chair
  const cx = cw * .44;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cx - cw * .08, chh * .58); ctx.lineTo(cx + cw * .1, chh * .68);
  ctx.moveTo(cx - cw * .06, chh * .6); ctx.lineTo(cx - cw * .06, chh * .82);
  ctx.moveTo(cx + cw * .08, chh * .66); ctx.lineTo(cx + cw * .08, chh * .82); ctx.stroke(); ctx.globalAlpha = 1;
  psFigure(cx, chh * .62, fs(1.7), '#8a94a0', a);
  psBox(cx - fs(1.1), chh * .4, fs(2.2), fs(2.4), '#5a4a3a', a);
  // motion arcs (shaking)
  const grow = ramp(P, at('shaking', .3), at('shaking', .85));
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a * grow * (1 - i * .25); ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.arc(cx, chh * .46, fs(3 + i * 1.6), -.6, .6); ctx.stroke(); ctx.globalAlpha = 1;
  }
  // hospital cross + lawyer
  psBox(cw * .74, chh * .36, cw * .12, chh * .16, PALE, a);
  psBox(cw * .785, chh * .395, cw * .03, chh * .09, RED, a);
  psBox(cw * .765, chh * .425, cw * .07, chh * .03, RED, a);
  psFigure(cw * .8, chh * .84, fs(1.6), PALE, a * grow);
  text('1995 — SHAKING, TWELVE DAYS BOUND', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('LAWYER ALLEGRA PACHECO', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('NO CHARGES AT ALL', fs(3), fs(4.5), { size: 3, a });
}
function sMegiddo(P) {
  const a = win(P, at('megiddo', 0), at('megiddo', .25), at('wedding', 0), at('wedding', .25)); if (a <= 0) return;
  psBg('#3d4a5a', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#232c36', a);
  // calendar renewals
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('megiddo', .2 + i * .13), at('megiddo', .4 + i * .13)); if (t <= 0) continue;
    const x = cw * (.12 + i * .14);
    psBox(x, chh * .3, cw * .11, chh * .14, PALE, a * t);
    psBox(x, chh * .3, cw * .11, chh * .035, TERRA, a * t);
    text('1 YR', x + cw * .055, chh * .41, { size: 2.2, align: 'center', fill: DEEP, a: a * t });
  }
  // pizza
  const grow = ramp(P, at('megiddo', .55), at('megiddo', .9));
  dot(cw * .5, chh * .66, fs(5), '#e8b34b', a * grow);
  dot(cw * .5, chh * .66, fs(4.2), '#e8c97a', a * grow);
  for (let i = 0; i < 6; i++) {
    const ang = i * 1.05;
    dot(cw * .5 + Math.cos(ang) * fs(2.4), chh * .66 + Math.sin(ang) * fs(2.4), fs(.8), RED, a * grow);
  }
  text('ADMINISTRATIVE DETENTION, RENEWED', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('75 PIZZA SLICES — 2 WEEKS SOLITARY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('MEGIDDO PRISON', fs(3), fs(4.5), { size: 3, a });
}
function sWedding(P) {
  const a = win(P, at('wedding', 0), at('wedding', .25), at('lawyer', 0), at('lawyer', .25)); if (a <= 0) return;
  psBg('#5a6572', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#232c36', a);
  // gavel / court win
  const winGrow = ramp(P, at('wedding', .2), at('wedding', .6));
  psCheck(cw * .2, chh * .42, fs(2), OLIVE, a * winGrow);
  text('1999: TORTURE RULED ILLEGAL', cw * .2, chh * .56, { size: 2.3, align: 'center', fill: PALE, a: a * winGrow });
  // two figures exchanging rings
  psFigure(cw * .52, chh * .82, fs(2), PALE, a);
  psFigure(cw * .64, chh * .82, fs(2), TERRA, a);
  const ringGrow = ramp(P, at('wedding', .45), at('wedding', .85));
  ring(cw * .58, chh * .58, fs(1.6), '#e8b34b', 3, a * ringGrow);
  dot(cw * .58, chh * .545, fs(.6), PALE, a * ringGrow);
  // pastry + cola
  dot(cw * .44, chh * .86, fs(1.1), '#d8a05a', a);
  psBox(cw * .7, chh * .78, cw * .03, chh * .07, RED, a);
  text('RINGS IN THE LAWYER\'S ROOM, 2001', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('BUT THE JUDGES HAD NO MERCY', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: RED, a: a * ringGrow });
  chip('ENGAGED — THEN ANOTHER YEAR', fs(3), fs(4.5), { size: 2.8, a });
}
function sLawyer(P) {
  const a = ramp(P, at('lawyer', 0), at('lawyer', .3)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  dot(cw * .82, chh * .2, fs(3), '#e8b34b', a);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .55);
  psHouse(cw * .12, chh * .56, cw * .18, chh * .26, PALE, TERRA, a);
  // lawyer figure with briefcase
  psFigure(cw * .44, chh * .84, fs(2.2), DEEP, a);
  psBox(cw * .48, chh * .72, cw * .07, chh * .06, '#5a4a3a', a);
  psBook(cw * .44, chh * .62, fs(1.8), TERRA, a);
  // children with shoes + backpacks
  const grow = ramp(P, at('lawyer', .3), at('lawyer', .9));
  psFigure(cw * .62, chh * .86, fs(1.2), OLIVE, a * grow);
  psFigure(cw * .7, chh * .86, fs(1), TERRA, a * grow);
  psFigure(cw * .77, chh * .86, fs(1.1), SKYBLUE, a * grow);
  psBox(cw * .6, chh * .68, cw * .045, chh * .06, OLIVE, a * grow);
  psBox(cw * .68, chh * .69, cw * .04, chh * .05, TERRA, a * grow);
  for (let i = 0; i < 4; i++) psBox(cw * (.84 + (i % 2) * .05), chh * (.8 - Math.floor(i / 2) * .045), cw * .04, chh * .03, i % 2 ? TERRA : SKYBLUE, a * grow);
  text('OUT SINCE 2004 — NOW A LAWYER', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: DEEP, a });
  text('BREAK THE CYCLE FOR QUDS', cw / 2, chh * .93, { size: 3, align: 'center', fill: OLIVE, a: a * grow });
  chip('17 YEARS INSIDE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sCamp(P); sTeargas(P); sBackpack(P); sStones(P); sArrest(P); sInterrogation(P);
  sDamun(P); sAshkelon(P); sSolitary(P); sShaking(P); sMegiddo(P); sWedding(P); sLawyer(P);
  paperTop(.6);
});
