/* story.js — Defying Gravity, Chapter 57 "We Have Much To Decide": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', PINK = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function boat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .7); ctx.lineTo(x - s * 1.4, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .1, y - s * 1.8, s * .2, s * 1.8); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function box(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s, y - s * .7, s * 2, s * 1.4);
  ctx.strokeStyle = '#3a2c1c'; ctx.lineWidth = 2; ctx.strokeRect(x - s, y - s * .7, s * 2, s * 1.4);
  ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.stroke(); ctx.globalAlpha = 1;
}

function sSeminary(P) {
  const a = win(P, at('seminary', 0), at('seminary', .25), at('schedule', 0), at('schedule', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .3, cw * .44, chh * .36);
  ctx.fillStyle = '#39424d'; ctx.beginPath(); ctx.moveTo(cw * .24, chh * .3); ctx.lineTo(cw * .5, chh * .18); ctx.lineTo(cw * .76, chh * .3); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const t = ramp(P, at('seminary', .2), at('seminary', .85));
  figure(cw * (.5 + .28 * t), chh * (.66 + .2 * t), fs(2.4), PINK, a);
  box(cw * (.5 + .28 * t) + fs(2), chh * (.72 + .2 * t), fs(1.4), a);
  text('NO DEGREE, NO CERTIFICATE', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PACKED UP AND LEFT', fs(3), fs(4.5), { size: 3, a });
}

function sSchedule(P) {
  const a = win(P, at('schedule', 0), at('schedule', .25), at('teatime', 0), at('teatime', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('schedule', .15), at('schedule', .9));
  clockFace(cw * .5, chh * .42, fs(6), t * 2, GLOW, a);
  text('UP AT FIVE · LIGHTS OUT BY ELEVEN', cw / 2, chh * .7, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('STABLE DUTY · CLASSES · STUDY HALL', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE RIGOROUS SCHOOL DAY', fs(3), fs(4.5), { size: 3, a });
}

function sTeatime(P) {
  const a = win(P, at('teatime', 0), at('teatime', .25), at('reset', 0), at('reset', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  const t = ramp(P, at('teatime', .15), at('teatime', .9));
  clockFace(cw * .5, chh * .4, fs(5), .25 + t * .5, AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .74, cw * .4, chh * .06); ctx.globalAlpha = 1;
  dot(cw * .42, chh * .71, fs(.8), AMBER, a); dot(cw * .5, chh * .71, fs(.8), PALE, a); dot(cw * .58, chh * .71, fs(.8), GREEN, a);
  figure(cw * .5, chh * .92, fs(2.2), AMBER, a);
  text('NOT AWAKE UNTIL NINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TEA TIME — EVERYTHING STOPS', fs(3), fs(4.5), { size: 3, a });
}

function sReset(P) {
  const a = win(P, at('reset', 0), at('reset', .25), at('nassau', 0), at('nassau', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('reset', .15), at('reset', .9));
  clockFace(cw * .34, chh * .42, fs(4.5), t * 3, GLOW, a);
  clockFace(cw * .66, chh * .42, fs(4.5), t * .5, AMBER, a);
  text('MY CLOCK', cw * .34, chh * .62, { size: 2.6, align: 'center', fill: GLOW, a });
  text('HIS CLOCK', cw * .66, chh * .62, { size: 2.6, align: 'center', fill: AMBER, a });
  text('A DRIPPING FAUCET KILLS SPACE PROPULSION', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('RESET MY CLOCKS', fs(3), fs(4.5), { size: 3, a });
}

function sNassau(P) {
  const a = win(P, at('nassau', 0), at('nassau', .25), at('decker', 0), at('decker', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  fan(cw * .3, chh * .42, fs(2.6), ramp(P, at('nassau', .1), at('nassau', .95)), a);
  boat(cw * .72, chh * .58, fs(2.6), GREY, a);
  waves(chh * .72, a);
  figure(cw * .3, chh * .86, fs(2.2), AMBER, a);
  text('$100,000 CASH TO MOVE THE OPERATION', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('“NASSAU” HAS BEEN HERE AGAIN', fs(3), fs(4.5), { size: 3, a });
}

function sDecker(P) {
  const a = win(P, at('decker', 0), at('decker', .25), at('privy', 0), at('privy', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  doc(cw * .16, chh * .3, cw * .28, chh * .36, a);
  doc(cw * .56, chh * .3, cw * .28, chh * .36, a);
  const t = ramp(P, at('decker', .3), at('decker', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .48); ctx.lineTo(cw * (.44 + .12 * t), chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  text('PATENTS FOR STOCK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ELECTROKINETICS, INC.', fs(3), fs(4.5), { size: 3, a });
}

function sPrivy(P) {
  const a = win(P, at('privy', 0), at('privy', .25), at('morgan', 0), at('morgan', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .38, a);
  const t = ramp(P, at('privy', .3), at('privy', .8));
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .3); ctx.lineTo(cw * .64, chh * .64);
  ctx.moveTo(cw * .64, chh * .3); ctx.lineTo(cw * .36, chh * .64); ctx.stroke(); ctx.globalAlpha = 1;
  text('A WOMAN OF INDEPENDENT MEANS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“PAPER YOUR PRIVY”', fs(3), fs(4.5), { size: 3, a });
}

function sMorgan(P) {
  const a = win(P, at('morgan', 0), at('morgan', .25), at('decide', 0), at('decide', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .3, chh * .3, cw * .4, chh * .42, a);
  figure(cw * .5, chh * .88, fs(2.2), GLOW, a);
  text('A HERO OF OUR TIME', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RUSSIAN III, IN OHIO', fs(3), fs(4.5), { size: 3, a });
}

function sDecide(P) {
  const a = win(P, at('decide', 0), at('decide', .25), at('title', 0), at('title', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  boat(cw * .24, chh * .42, fs(2.2), GLOW, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .64, chh * .32, cw * .2, chh * .2); ctx.globalAlpha = 1;
  text('NASSAU', cw * .24, chh * .58, { size: 2.8, align: 'center', fill: GLOW, a });
  text('DECKER', cw * .74, chh * .58, { size: 2.8, align: 'center', fill: AMBER, a });
  const t = ramp(P, at('decide', .25), at('decide', .85));
  box(cw * .5, chh * .8, fs(1.8), a * t);
  box(cw * .38, chh * .84, fs(1.4), a * t);
  text('SHE ALWAYS KNOWS AHEAD OF TIME', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WE HAVE MUCH TO DECIDE', fs(3), fs(4.5), { size: 3, a });
}

function sTitle(P) {
  const a = win(P, at('title', 0), at('title', .25), at('philadelphia', 0), at('philadelphia', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  figure(cw * .5, chh * .82, fs(3), PINK, a);
  const t = ramp(P, at('title', .2), at('title', .8));
  text('ASSISTANT DIRECTOR TO THE DIRECTOR IN CHIEF', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a: a * (1 - t * .5) });
  text('X', cw / 2, chh * .44, { size: 6, align: 'center', fill: AMBER, a: a * t });
  text('THE BIGGER THE TITLE, THE LESS IMPORTANT THE JOB', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('JUST… “X.”', fs(3), fs(4.5), { size: 3, a });
}

function sPhiladelphia(P) {
  const a = ramp(P, at('philadelphia', 0), at('philadelphia', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  const t = ramp(P, at('philadelphia', .15), at('philadelphia', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .78); ctx.lineTo(cw * (.08 + .5 * t), chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .13);
    ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x, chh * .6, cw * .08, chh * .18); ctx.globalAlpha = 1;
    dot(x + cw * .04, chh * .66, fs(.6), AMBER, a);
  }
  text('EARLY MARCH: THE DIE IS CAST', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE MORGAN FACTOR', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSeminary(P); sSchedule(P); sTeatime(P); sReset(P); sNassau(P); sDecker(P);
  sPrivy(P); sMorgan(P); sDecide(P); sTitle(P); sPhiladelphia(P);
  paperTop(.6);
});
