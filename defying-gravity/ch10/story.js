/* story.js — Defying Gravity, chapter 8 "Some Kind Of Revelation": one scene per step, drawn from P alone. */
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
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(cw * r(), chh * r() * .6, fs(.35 + r() * .5), PALE, a * (.4 + .6 * r()));
}
function flash(x, y, r, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4; ctx.moveTo(x + Math.cos(ang) * r * .4, y + Math.sin(ang) * r * .4); ctx.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); }
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, r * .22, col, a);
}
function arrow(x, y, ang, len, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  ctx.moveTo(x, y); ctx.lineTo(x2, y2);
  ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sDream(P) {
  const a = win(P, at('dream', 0), at('dream', .2), at('caltech', 0), at('caltech', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 29, 36);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .66, cw * .6, chh * .06); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .66, fs(2.6), '#e8e2d0', a);
  text('Z', cw * .62, chh * .5, { size: 3, align: 'center', fill: GREY, a });
  text('Z', cw * .68, chh * .42, { size: 2.4, align: 'center', fill: GREY, a });
  text('1923', cw / 2, chh * .16, { size: 4, align: 'center', fill: AMBER, a });
  text('MAYBE IT CAME IN A DREAM', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: GREY, a });
  chip('A LANDMARK YEAR', fs(3), fs(4.5), { size: 3, a });
}
function sCaltech(P) {
  const a = win(P, at('caltech', 0), at('caltech', .25), at('pasadena', 0), at('pasadena', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .58, chh * .3, cw * .08, chh * .4); ctx.fillRect(cw * .84, chh * .3, cw * .08, chh * .4);
  ctx.fillRect(cw * .58, chh * .3, cw * .34, chh * .07); ctx.globalAlpha = 1;
  text('CALTECH', cw * .75, chh * .44, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  const go = ramp(P, at('caltech', .25), at('caltech', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .78); ctx.lineTo(cw * (.12 + .5 * go), chh * .78); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  figure(cw * (.12 + .5 * go), chh * .78, fs(2.8), '#e8e2d0', a);
  text('DOANE → FALL 1923', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GREY, a });
  chip('ACCEPTED AS A FRESHMAN', fs(3), fs(4.5), { size: 3, a });
}
function sPasadena(P) {
  const a = win(P, at('pasadena', 0), at('pasadena', .25), at('knew', 0), at('knew', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .38, cw * .36, chh * .32);
  ctx.beginPath(); ctx.moveTo(cw * .17, chh * .38); ctx.lineTo(cw * .38, chh * .26); ctx.lineTo(cw * .59, chh * .38); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .5, fs(1.3), AMBER, a); dot(cw * .46, chh * .5, fs(1.3), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#1d3244'; ctx.fillRect(cw * .62, chh * .62, cw * .38, chh * .38); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#c8ccd2'; ctx.beginPath();
  ctx.moveTo(cw * .7, chh * .72); ctx.lineTo(cw * .9, chh * .72); ctx.lineTo(cw * .86, chh * .78); ctx.lineTo(cw * .74, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('PASADENA', cw * .38, chh * .82, { size: 2.8, align: 'center', fill: AMBER, a });
  text('DEEP-SEA FISHING', cw * .8, chh * .88, { size: 2.5, align: 'center', fill: GLOW, a });
  chip('THE FAMILY MOVED WEST', fs(3), fs(4.5), { size: 3, a });
}
function sKnew(P) {
  const a = win(P, at('knew', 0), at('knew', .25), at('radiation', 0), at('radiation', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 37, 24);
  const t = ramp(P, at('knew', .25), at('knew', .7));
  flash(cw * .5, chh * .42, fs(7) * t + fs(1), a * t, GLOW);
  figure(cw * .5, chh * .8, fs(3.2), '#e8e2d0', a);
  text('“HE KNEW IT ALL AT ONCE”', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('NO PRECISE RECORD', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: GREY, a });
  chip('SOME KIND OF REVELATION', fs(3), fs(4.5), { size: 3, a });
}
function sRadiation(P) {
  const a = win(P, at('radiation', 0), at('radiation', .25), at('push', 0), at('push', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  dot(cw * .72, chh * .3, fs(4.5), AMBER, a * .95);
  ring(cw * .72, chh * .3, fs(5.6), AMBER, 2, a * .6);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .72); ctx.lineTo(cw * .62, chh * .42); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .22, chh * .7, cw * .2, chh * .1); ctx.globalAlpha = 1;
  const t = ramp(P, at('radiation', .3), at('radiation', .85));
  for (let i = 0; i < 3; i++) { const u = clamp(t * 1.3 - i * .15); dot(cw * (.68 - .3 * u), chh * (.34 + .3 * u), fs(.9), GLOW, a * u); }
  text('X-RAY SPECTROMETER', cw * .32, chh * .9, { size: 2.7, align: 'center', fill: GREY, a });
  text('RADIATION OTHER THAN LIGHT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('COULD IT BE GRAVITATION?', fs(3), fs(4.5), { size: 3, a });
}
function sPush(P) {
  const a = win(P, at('push', 0), at('push', .25), at('kitselman', 0), at('kitselman', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 43, 30);
  dot(cw * .5, chh * .5, fs(4), '#c8ccd2', a);
  const t = ramp(P, at('push', .25), at('push', .8));
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + .4;
    const x = cw * .5 + Math.cos(ang) * fs(11), y = chh * .5 + Math.sin(ang) * fs(11);
    arrow(x, y, ang + Math.PI, fs(4.5), a * t, GLOW);
  }
  text('A PUSH, NOT A PULL', cw / 2, chh * .88, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('PRESSURE ON ALL MATTER', fs(3), fs(4.5), { size: 3, a });
}
function sKitselman(P) {
  const a = win(P, at('kitselman', 0), at('kitselman', .25), at('stars', 0), at('stars', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .26, chh * .22, cw * .48, chh * .54); ctx.globalAlpha = 1;
  text('HELLO', cw / 2, chh * .38, { size: 3.6, align: 'center', fill: '#2b2520', a });
  text('STUPID', cw / 2, chh * .48, { size: 3.6, align: 'center', fill: '#2b2520', a });
  text('1962', cw / 2, chh * .62, { size: 2.8, align: 'center', fill: '#6a6258', a });
  text('BEAU KITSELMAN', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: GREY, a });
  chip('THE KITSELMAN ACCOUNT', fs(3), fs(4.5), { size: 3, a });
}
function sStars(P) {
  const a = win(P, at('stars', 0), at('stars', .25), at('cables', 0), at('cables', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 53, 44);
  figure(cw * .5, chh * .82, fs(3.4), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#c8ccd2'; ctx.beginPath();
  ctx.moveTo(cw * .78, chh * .3); ctx.lineTo(cw * .81, chh * .42); ctx.lineTo(cw * .75, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const cross = ramp(P, at('stars', .4), at('stars', .7));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .28); ctx.lineTo(cw * .84, chh * .44); ctx.moveTo(cw * .84, chh * .28); ctx.lineTo(cw * .72, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('“BRUTE AND AWKWARD”', cw * .78, chh * .54, { size: 2.6, align: 'center', fill: RED, a });
  text('ELECTRICITY INSTEAD', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('DREAMING OF THE STARS', fs(3), fs(4.5), { size: 3, a });
}
function sCables(P) {
  const a = win(P, at('cables', 0), at('cables', .25), at('failing', 0), at('failing', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .4, chh * .3, cw * .2, chh * .2); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .4, fs(1.6), GLOW, a);
  const jump = ramp(P, at('cables', .3), at('cables', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .74);
  for (let i = 1; i <= 24; i++) { const u = i / 24, x = cw * (.14 + .26 * u), y = chh * .74 + Math.sin(u * 12.5) * fs(2.4) * jump - chh * .2 * u; ctx.lineTo(x, y); }
  ctx.stroke(); ctx.beginPath();
  ctx.moveTo(cw * .86, chh * .74);
  for (let i = 1; i <= 24; i++) { const u = i / 24, x = cw * (.86 - .26 * u), y = chh * .74 + Math.sin(u * 12.5 + 2) * fs(2.4) * jump - chh * .2 * u; ctx.lineTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('X-RAY TUBE', cw / 2, chh * .18, { size: 3, align: 'center', fill: GREY, a });
  text('CABLES JUMPING LIKE SNAKES', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('TRANSPORT TO THE COSMOS?', fs(3), fs(4.5), { size: 3, a });
}
function sFailing(P) {
  const a = win(P, at('failing', 0), at('failing', .25), at('homelab', 0), at('homelab', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .14, chh * .62, cw * .72, chh * .05); ctx.globalAlpha = 1;
  const build = ramp(P, at('failing', .2), at('failing', .6)), undo = ramp(P, at('failing', .65), at('failing', .9));
  const k = build * (1 - undo);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  ctx.fillRect(cw * .34, chh * .62 - chh * .16 * k, cw * .08, chh * .16 * k);
  ctx.fillRect(cw * .5, chh * .62 - chh * .1 * k, cw * .2, chh * .1 * k); ctx.globalAlpha = 1;
  figure(cw * .78, chh * .62, fs(3), '#e8e2d0', a);
  const bell = ramp(P, at('failing', .6), at('failing', .75));
  dot(cw * .5, chh * .2, fs(2), RED, a * bell);
  ring(cw * .5, chh * .2, fs(3.2), RED, 2, a * bell * .8);
  text('THE BELL WOULD RING', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  chip('FAILING CHEMISTRY & PHYSICS', fs(3), fs(4.5), { size: 3, a });
}
function sHomelab(P) {
  const a = ramp(P, at('homelab', 0), at('homelab', .3)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .3, cw * .72, chh * .42); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .6, cw * .6, chh * .04); ctx.globalAlpha = 1;
  dot(cw * .32, chh * .5, fs(1.5), GLOW, a); dot(cw * .5, chh * .48, fs(1.8), AMBER, a); dot(cw * .68, chh * .5, fs(1.5), GREEN, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .32, chh * .5); ctx.lineTo(cw * .5, chh * .48); ctx.lineTo(cw * .68, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .6, fs(2.8), '#e8e2d0', a);
  text('BRAUN SCIENTIFIC · LOS ANGELES', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A LABORATORY OF HIS OWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDream(P); sCaltech(P); sPasadena(P); sKnew(P); sRadiation(P); sPush(P);
  sKitselman(P); sStars(P); sCables(P); sFailing(P); sHomelab(P);
  paperTop(.6);
});
