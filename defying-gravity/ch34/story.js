/* story.js — Defying Gravity, Chapter 32 "Reflections on Biscayne Bay": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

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
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 1.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.2); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function sailboat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0';
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x + s * 1.8, y); ctx.lineTo(x + s * 1.2, y + s * .6); ctx.lineTo(x - s * 1.2, y + s * .6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2.6); ctx.lineTo(x + s * 1.5, y - s * .2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.moveTo(x - s * .15, y - s * 2.4); ctx.lineTo(x - s * .15, y - s * .2); ctx.lineTo(x - s * 1.1, y - s * .2); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}

function sSister(P) {
  const a = win(P, at('sister', 0), at('sister', .25), at('runaway', 0), at('runaway', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  house(cw * .3, chh * .52, fs(3.2), '#2c3a44', a);
  // pool
  ctx.globalAlpha = a; ctx.fillStyle = '#1c3a4a'; ctx.fillRect(cw * .58, chh * .52, cw * .32, chh * .2); ctx.globalAlpha = 1;
  const ripple = ramp(P, at('sister', .2), at('sister', .9));
  ring(cw * .74, chh * .62, fs(1.5) + fs(2) * ripple, GLOW, 2, a * (1 - ripple * .6));
  figure(cw * .3, chh * .86, fs(2.4), GREY, a);
  text('AFTER THAT SUMMER,', cw * .5, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NEVER PEACE IN THE HOUSE', cw * .5, chh * .26, { size: 3, align: 'center', fill: GREY, a });
  chip('THE LOSS THAT MADE HIM', fs(3), fs(4.5), { size: 3, a });
}
function sRunaway(P) {
  const a = win(P, at('runaway', 0), at('runaway', .25), at('spy', 0), at('spy', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#232c38'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const walk = ramp(P, at('runaway', .15), at('runaway', .9));
  figure(cw * (.14 + .5 * walk), chh * .86, fs(2.8), AMBER, a);
  house(cw * .86, chh * .8, fs(2.2), '#2c3a44', a * .8);
  text('TWO YEARS GONE', cw * .5, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“I COULD SURVIVE OUT THERE”', cw * .5, chh * .3, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE RUNAWAY', fs(3), fs(4.5), { size: 3, a });
}
function sSpy(P) {
  const a = win(P, at('spy', 0), at('spy', .25), at('dawn', 0), at('dawn', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  // diploma scroll
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .34, chh * .36, cw * .32, chh * .2); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .47, chh * .36, cw * .06, chh * .2); ctx.globalAlpha = 1;
  const eye = ramp(P, at('spy', .3), at('spy', .7));
  ctx.globalAlpha = a * eye; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .72, fs(7), fs(3.6), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .72, fs(1.6), GLOW, a * eye);
  text('DIPLOMA · COLLEGE · “SPY”', cw * .5, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A PLAN TO COME HOME', fs(3), fs(4.5), { size: 3, a });
}
function sDawn(P) {
  const a = win(P, at('dawn', 0), at('dawn', .25), at('sanctum', 0), at('sanctum', .25)); if (a <= 0) return;
  bg('#1c2436', DEEP);
  const rise = ramp(P, at('dawn', .2), at('dawn', .8));
  dot(cw * .72, chh * (.7 - .3 * rise), fs(4.4), AMBER, a * .9);
  figure(cw * .34, chh * .86, fs(3), AMBER, a);
  // two horizons
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .62); ctx.lineTo(cw * .94, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('RESOLVED — AND SOMETHING ELSE', cw * .5, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('CLOSING IN FROM ANOTHER HORIZON', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HOMESTEAD · CHRISTMAS 1964', fs(3), fs(4.5), { size: 3, a });
}
function sSanctum(P) {
  const a = win(P, at('sanctum', 0), at('sanctum', .25), at('sirwilliam', 0), at('sirwilliam', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  // lamp
  dot(cw * .5, chh * .3, fs(2), AMBER, a * .9);
  ring(cw * .5, chh * .3, fs(3.6), AMBER, 2, a * .5);
  figure(cw * .38, chh * .84, fs(3), '#e8e2d0', a); figure(cw * .62, chh * .84, fs(3), AMBER, a);
  clockFace(cw * .5, chh * .52, fs(2.6), ramp(P, at('sanctum', .2), at('sanctum', .9)) * 2, GREY, a);
  text('“DANGEROUS BUSINESS”', cw * .5, chh * .12, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE INNER SANCTUM, PAST DAWN', fs(3), fs(4.5), { size: 3, a });
}
function sSirwilliam(P) {
  const a = win(P, at('sirwilliam', 0), at('sirwilliam', .25), at('sailboat', 0), at('sailboat', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  figure(cw * .5, chh * .82, fs(3.2), '#e8e2d0', a);
  figure(cw * .24, chh * .82, fs(3), GREY, a); figure(cw * .76, chh * .82, fs(3), GREY, a);
  // sunglasses
  ctx.globalAlpha = a; ctx.fillStyle = DEEP;
  ctx.fillRect(cw * .24 - fs(1.1), chh * .82 - fs(5.1), fs(2.2), fs(.6));
  ctx.fillRect(cw * .76 - fs(1.1), chh * .82 - fs(5.1), fs(2.2), fs(.6)); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .9, fs(2.2), AMBER, a);
  text('“DANGER, DANGER!”', cw * .5, chh * .16, { size: 3.2, align: 'center', fill: RED, a });
  text('A LAMB INTO THE DEN', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SIR WILLIAM VISITS THE LAB', fs(3), fs(4.5), { size: 3, a });
}
function sSailboat(P) {
  const a = win(P, at('sailboat', 0), at('sailboat', .25), at('probing', 0), at('probing', .25)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#1c3a4a'; ctx.fillRect(0, chh * .62, cw, chh * .38); ctx.globalAlpha = 1;
  const tack = ramp(P, at('sailboat', .15), at('sailboat', .9));
  sailboat(cw * (.26 + .44 * tack), chh * (.56 - .03 * Math.sin(tack * 6.28)), fs(2.8), a);
  text('“LET HER RIP”', cw * .5, chh * .18, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('WIND AND SALT AIR', cw * .5, chh * .28, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('THE DAY-SAILOR ON BISCAYNE BAY', fs(3), fs(4.5), { size: 3, a });
}
function sProbing(P) {
  const a = win(P, at('probing', 0), at('probing', .25), at('notknow', 0), at('notknow', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  figure(cw * .34, chh * .84, fs(3), AMBER, a); figure(cw * .66, chh * .84, fs(3), '#e8e2d0', a);
  const qs = ['FAMILY?', 'GRADES?', 'WRESTLING?', 'RUSSIAN?'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('probing', .2 + i * .14), at('probing', .35 + i * .14)); if (t <= 0) continue;
    text(qs[i], cw * .5, chh * (.24 + i * .11), { size: 2.7, align: 'center', fill: GLOW, a: a * t });
  }
  text('HE POURED OUT EVERYTHING', cw * .5, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AN INTERVIEW HE DIDN’T KNOW ABOUT', fs(3), fs(4.5), { size: 3, a });
}
function sNotknow(P) {
  const a = win(P, at('notknow', 0), at('notknow', .25), at('timetravel', 0), at('timetravel', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  // car silhouette
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .22, chh * .58, cw * .56, chh * .14);
  ctx.fillRect(cw * .32, chh * .46, cw * .36, chh * .12); ctx.globalAlpha = 1;
  dot(cw * .34, chh * .74, fs(1.8), DEEP, a); dot(cw * .66, chh * .74, fs(1.8), DEEP, a);
  const dim = ramp(P, at('notknow', .3), at('notknow', .75));
  ctx.globalAlpha = a * dim; ctx.fillStyle = AMBER; ctx.fillRect(cw * .36, chh * .49, cw * .1, chh * .06); ctx.globalAlpha = 1;
  text('“SHE NEEDS…', cw * .5, chh * .2, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('NOT TO KNOW”', cw * .5, chh * .31, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('THE DRIVE HOME', fs(3), fs(4.5), { size: 3, a });
}
function sTimetravel(P) {
  const a = win(P, at('timetravel', 0), at('timetravel', .25), at('list', 0), at('list', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  const spin = ramp(P, at('timetravel', .15), at('timetravel', .9));
  clockFace(cw * .5, chh * .44, fs(6), -spin * 3, GLOW, a);
  figure(cw * .26, chh * .88, fs(2.6), '#e8e2d0', a); figure(cw * .74, chh * .88, fs(2.6), AMBER, a);
  text('“IS TIME TRAVEL POSSIBLE?”', cw * .5, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“YES. IN YOUR LIFETIME.”', cw * .5, chh * .24, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE BOMBSHELL', fs(3), fs(4.5), { size: 3, a });
}
function sList(P) {
  const a = ramp(P, at('list', 0), at('list', .3)); if (a <= 0) return;
  bg('#101c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .34, chh * .26, cw * .32, chh * .42); ctx.globalAlpha = 1;
  const lines = ramp(P, at('list', .25), at('list', .75));
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  for (let i = 0; i < 4; i++) if (lines > i * .22) ctx.fillRect(cw * .39, chh * (.33 + i * .08), cw * .22, chh * .025);
  ctx.globalAlpha = 1;
  const sign = ramp(P, at('list', .55), at('list', .85));
  ctx.globalAlpha = a * sign; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .4, chh * .62); ctx.quadraticCurveTo(cw * .5, chh * .56, cw * .6, chh * .63); ctx.stroke(); ctx.globalAlpha = 1;
  text('“IS THERE A LIST?”', cw * .5, chh * .14, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('NO GOING HOME AGAIN', cw * .5, chh * .82, { size: 2.9, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sSister(P); sRunaway(P); sSpy(P); sDawn(P); sSanctum(P); sSirwilliam(P);
  sSailboat(P); sProbing(P); sNotknow(P); sTimetravel(P); sList(P);
  paperTop(.6);
});
