/* story.js — Defying Gravity, Chapter 58 "Mileage, Folks!": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function teapot(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.1, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * .9, y - s * .3); ctx.lineTo(x + s * 1.7, y - s * .7); ctx.lineTo(x + s * 1, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.arc(x - s * 1.2, y, s * .5, 1.2, 4.2); ctx.stroke();
  ctx.fillRect(x - s * .25, y - s * 1, s * .5, s * .25); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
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
function gator(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.8, y); ctx.lineTo(x + s * 3, y - s * .15); ctx.lineTo(x + s * 1.8, y + s * .25); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .4, y + s * .4, s * .25, s * .5); ctx.fillRect(x + s * .6, y + s * .4, s * .25, s * .5); ctx.globalAlpha = 1;
}
function jar(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - s * .7, y - s * 1.1, s * 1.4, s * 2.2);
  ctx.fillStyle = AMBER; ctx.fillRect(x - s * .7, y + s * .2, s * 1.4, s * .9);
  ctx.fillStyle = GREY; ctx.fillRect(x - s * .8, y - s * 1.35, s * 1.6, s * .25); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('drafted', 0), at('drafted', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .3, chh * .28, cw * .4, chh * .42, a);
  figure(cw * .5, chh * .88, fs(2.2), PINK, a);
  text('HAVE DONE VERY POORLY THIS QUARTER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MARCH 19, 1966', fs(3), fs(4.5), { size: 3, a });
}

function sDrafted(P) {
  const a = win(P, at('drafted', 0), at('drafted', .25), at('shifts', 0), at('shifts', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  figure(cw * .5, chh * .8, fs(3.2), GLOW, a);
  const t = ramp(P, at('drafted', .2), at('drafted', .85));
  ring(cw * .5, chh * .48, fs(4 + 3 * t), GLOW, 2, a * (1 - t) * .7);
  text('CUTTING AWAY FROM NEARLY EVERYTHING', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A VERY DIFFERENT KIND OF ARMY', fs(3), fs(4.5), { size: 3, a });
}

function sShifts(P) {
  const a = win(P, at('shifts', 0), at('shifts', .25), at('ashtray', 0), at('ashtray', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  waves(chh * .78, a);
  figure(cw * .34, chh * .92, fs(2.4), PALE, a);
  figure(cw * .5, chh * .92, fs(2.4), AMBER, a);
  figure(cw * .66, chh * .92, fs(2.4), PINK, a);
  dot(cw * .82, chh * .18, fs(2.6), AMBER, a * .9);
  text('HE IS LOOKING AFTER US', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WORK DADDY IN SHIFTS', fs(3), fs(4.5), { size: 3, a });
}

function sAshtray(P) {
  const a = win(P, at('ashtray', 0), at('ashtray', .25), at('eagle', 0), at('eagle', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  fan(cw * .5, chh * .46, fs(3.2), ramp(P, at('ashtray', .1), at('ashtray', .95)), a);
  text('“WELL, I GUESS IT COULD PUSH AIR…”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AN ASHTRAY PRODUCT', fs(3), fs(4.5), { size: 3, a });
}

function sEagle(P) {
  const a = win(P, at('eagle', 0), at('eagle', .25), at('puscheck', 0), at('puscheck', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .42, chh * .55, cw * .16, chh * .3); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .62, chh * .48); ctx.lineTo(cw * .5, chh * .55); ctx.lineTo(cw * .38, chh * .48); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .94, fs(2.2), PALE, a);
  text('READY TO BE “CITIFIED” AGAIN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“I’LL MEET YOU AT THE EAGLE”', fs(3), fs(4.5), { size: 3, a });
}

function sPuscheck(P) {
  const a = win(P, at('puscheck', 0), at('puscheck', .25), at('drake', 0), at('drake', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  dot(cw * .82, chh * .18, fs(2.6), AMBER, a * .9);
  figure(cw * .42, chh * .82, fs(2.8), AMBER, a);
  figure(cw * .6, chh * .82, fs(2.8), GREY, a);
  const t = ramp(P, at('puscheck', .3), at('puscheck', .8));
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .45, chh * .64); ctx.lineTo(cw * .57, chh * .64); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('INSEPARABLE, A PACKAGE DEAL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PUSCHECK AND SPIRITO', fs(3), fs(4.5), { size: 3, a });
}

function sDrake(P) {
  const a = win(P, at('drake', 0), at('drake', .25), at('teapot', 0), at('teapot', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  hotel(cw * .5, chh * .52, fs(3.4), a);
  const t = ramp(P, at('drake', .25), at('drake', .8));
  dot(cw * .5, chh * .2, fs(1.2), AMBER, a * t);
  text('PRACTICALLY ON TOP OF WILLIAM PENN', cw / 2, chh * .12, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE PENTHOUSE, 26TH FLOOR', fs(3), fs(4.5), { size: 3, a });
}

function sTeapot(P) {
  const a = win(P, at('teapot', 0), at('teapot', .25), at('mileage', 0), at('mileage', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('teapot', .15), at('teapot', .9));
  car(cw * (.2 + .5 * t), chh * .76, fs(3), RED, a);
  teapot(cw * .82, chh * .42, fs(2.2), GREEN, a);
  text('OH-DARK-THIRTY, APRIL 21', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WHEREVER THAT TEAPOT LIVED, THAT WAS HOME', fs(3), fs(4.5), { size: 3, a });
}

function sMileage(P) {
  const a = win(P, at('mileage', 0), at('mileage', .25), at('oldben', 0), at('oldben', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.setLineDash([18, 14]); ctx.beginPath();
  ctx.moveTo(0, chh * .86); ctx.lineTo(cw, chh * .86); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  const t = ramp(P, at('mileage', .15), at('mileage', .9));
  car(cw * (.14 + .3 * t), chh * .8, fs(2.6), RED, a);
  text('500 MILES IN TWO DAYS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MILEAGE, FOLKS!', fs(3), fs(4.5), { size: 3, a });
}

function sOldben(P) {
  const a = win(P, at('oldben', 0), at('oldben', .25), at('crabs', 0), at('crabs', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .3, a);
  const t = ramp(P, at('oldben', .15), at('oldben', .9));
  gator(cw * (.3 + .35 * t), chh * .42, fs(3), GREEN, a);
  figure(cw * .42, chh * .82, fs(2), PINK, a);
  figure(cw * .56, chh * .82, fs(2), AMBER, a);
  text('SIX FEET OVERHEAD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('OLD BEN', fs(3), fs(4.5), { size: 3, a });
}

function sCrabs(P) {
  const a = win(P, at('crabs', 0), at('crabs', .25), at('sand', 0), at('sand', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .2, chh * .6, cw * .6, chh * .05); ctx.globalAlpha = 1;
  waves(chh * .82, a);
  for (let i = 0; i < 3; i++) dot(cw * (.38 + i * .12), chh * .56, fs(1), RED, a);
  figure(cw * .34, chh * .94, fs(2), AMBER, a);
  figure(cw * .5, chh * .94, fs(2), PALE, a);
  figure(cw * .66, chh * .94, fs(2), PINK, a);
  text('“I WONDER WHERE HARVEY IS…”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STEAMED CRABS ON THE ST. JOHNS', fs(3), fs(4.5), { size: 3, a });
}

function sSand(P) {
  const a = win(P, at('sand', 0), at('sand', .25), at('lion', 0), at('lion', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('sand', .15 + i * .15), at('sand', .3 + i * .15)); if (t <= 0) continue;
    jar(cw * (.22 + i * .18), chh * .58, fs(2.2), a * t);
  }
  text('HE VERY CAREFULLY COLLECTED SAND', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE “BARKING SAND” OF JUPITER SPRINGS', fs(3), fs(4.5), { size: 3, a });
}

function sLion(P) {
  const a = ramp(P, at('lion', 0), at('lion', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  hotel(cw * .5, chh * .5, fs(3.2), a);
  const t = ramp(P, at('lion', .2), at('lion', .8));
  dot(cw * .5, chh * .18, fs(1.4), AMBER, a * t);
  figure(cw * .5, chh * .92, fs(2.2), PINK, a);
  text('“I’LL BE ON THE NEXT TRAIN…”', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MEET ME AT THE LION', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLetter(P); sDrafted(P); sShifts(P); sAshtray(P); sEagle(P); sPuscheck(P); sDrake(P);
  sTeapot(P); sMileage(P); sOldben(P); sCrabs(P); sSand(P); sLion(P);
  paperTop(.6);
});
