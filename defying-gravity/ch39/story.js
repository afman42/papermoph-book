/* story.js — Defying Gravity, Chapter 37 "Missing Fingers And “Reliable Sources”": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function hand(x, y, s, col, a, missing) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.1, s * 1.3, 0, 0, 7); ctx.fill();
  const offs = [-.75, -.25, .25, .75];
  for (let i = 0; i < 4; i++) { if (missing && i === 1) continue; ctx.fillRect(x + offs[i] * s - s * .14, y - s * (2.1 + (i === 1 ? .25 : 0)), s * .28, s * 1.1); }
  ctx.globalAlpha = 1;
}
function camera(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.5, y - s * .9, s * 3, s * 1.8);
  ctx.fillRect(x - s * .4, y - s * 1.3, s * .8, s * .4); ctx.globalAlpha = 1;
  ring(x, y, s * .55, DEEP, 3, a); dot(x, y, s * .3, GLOW, a);
}

function sRiddle(P) {
  const a = win(P, at('riddle', 0), at('riddle', .25), at('sources', 0), at('sources', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  const t = ramp(P, at('riddle', .2), at('riddle', .85));
  text('?', cw * .38, chh * .46, { size: 6 + 2 * t, align: 'center', fill: AMBER, a });
  text('?', cw * .62, chh * .46, { size: 6 + 2 * (1 - t), align: 'center', fill: GLOW, a });
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('HAVE YOU GUESSED THE RIDDLE YET?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RIDDLES THAT HAVE NO ANSWERS', fs(3), fs(4.5), { size: 3, a });
}

function sSources(P) {
  const a = win(P, at('sources', 0), at('sources', .25), at('hearsay', 0), at('hearsay', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sources', .2 + i * .15), at('sources', .4 + i * .15));
    figure(cw * (.3 + i * .2), chh * .78, fs(2.4), i === 1 ? AMBER : GREY, a * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = DEEP; ctx.fillRect(cw * (.3 + i * .2) - fs(1), chh * .78 - fs(4.6), fs(2), fs(1.2)); ctx.globalAlpha = 1;
  }
  text('NUMBER · GENDER · MEANS — UNDISCLOSED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“RELIABLE SOURCES”', fs(3), fs(4.5), { size: 3, a });
}

function sHearsay(P) {
  const a = win(P, at('hearsay', 0), at('hearsay', .25), at('curtain', 0), at('curtain', .25)); if (a <= 0) return;
  bg('#14141c', DEEP);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .5, chh * .8, fs(2.4), AMBER, a);
  figure(cw * .8, chh * .8, fs(2.4), GREY, a);
  const t = ramp(P, at('hearsay', .2), at('hearsay', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .8, chh * .5); ctx.lineTo(cw * (.8 - .3 * t), chh * .5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .5); ctx.lineTo(cw * (.5 - .3 * t), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('SOMEBODY I DON’T KNOW → SOMEBODY I DO', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HEARSAY', fs(3), fs(4.5), { size: 3, a });
}

function sCurtain(P) {
  const a = win(P, at('curtain', 0), at('curtain', .25), at('finger', 0), at('finger', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 4);
  figure(cw * .5, chh * .82, fs(2.4), AMBER, a);
  const t = ramp(P, at('curtain', .3), at('curtain', .9));
  ctx.globalAlpha = a * t * .85; ctx.fillStyle = '#0a0f1a'; ctx.fillRect(cw * .3, chh * .24, cw * .4, chh * .5); ctx.globalAlpha = 1;
  text('MARCH 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BEHIND THE CURTAIN', fs(3), fs(4.5), { size: 3, a });
}

function sFinger(P) {
  const a = win(P, at('finger', 0), at('finger', .25), at('germany', 0), at('germany', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const t = ramp(P, at('finger', .25), at('finger', .8));
  hand(cw * .5, chh * .55, fs(3), '#e8e2d0', a, t > .4);
  ring(cw * .5, chh * .55, fs(5.5), RED, 2, a * .6);
  text('MID-1940S PHOTOGRAPHS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ONLY THREE FINGERS', fs(3), fs(4.5), { size: 3, a });
}

function sGermany(P) {
  const a = win(P, at('germany', 0), at('germany', .25), at('hostage', 0), at('hostage', .25)); if (a <= 0) return;
  bg('#141a14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a2c'; ctx.fillRect(cw * .34, chh * .36, cw * .32, chh * .28); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) ring(cw * (.42 + i * .08), chh * .5, fs(1.4), GLOW, 2, a);
  const t = ramp(P, at('germany', .25), at('germany', .85));
  figure(cw * (.2 + .15 * t), chh * .86, fs(2.2), PALE, a);
  figure(cw * (.8 - .15 * t), chh * .86, fs(2.2), GREY, a);
  text('SPRING 1945', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HUNTING CIPHER MACHINES', fs(3), fs(4.5), { size: 3, a });
}

function sHostage(P) {
  const a = win(P, at('hostage', 0), at('hostage', .25), at('spielberg', 0), at('spielberg', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  figure(cw * .5, chh * .8, fs(2.6), AMBER, a);
  const t = ramp(P, at('hostage', .25), at('hostage', .85));
  hand(cw * .5, chh * .42, fs(2), '#e8e2d0', a, t > .5);
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .3); ctx.lineTo(cw * .56, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  text('THREE KILLED · ONE SENT BACK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“PIECE BY PIECE”', fs(3), fs(4.5), { size: 3, a });
}

function sSpielberg(P) {
  const a = win(P, at('spielberg', 0), at('spielberg', .25), at('clipping', 0), at('clipping', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP); stars(a, 7);
  camera(cw * .5, chh * .48, fs(3), PALE, a);
  const t = ramp(P, at('spielberg', .3), at('spielberg', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .36); ctx.lineTo(cw * (.36 + .28 * t), chh * (.36 + .24 * t));
  ctx.moveTo(cw * .64, chh * .36); ctx.lineTo(cw * (.64 - .28 * t), chh * (.36 + .24 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('JUNE 2004', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOT TOWNSEND BROWN', fs(3), fs(4.5), { size: 3, a });
}

function sClipping(P) {
  const a = win(P, at('clipping', 0), at('clipping', .25), at('photo', 0), at('photo', .25)); if (a <= 0) return;
  bg('#1c1a14', DEEP);
  doc(cw * .28, chh * .26, cw * .44, chh * .44, a);
  const t = ramp(P, at('clipping', .3), at('clipping', .85));
  text('FINGER AMPUTATED', cw / 2, chh * .42, { size: 3.2, align: 'center', fill: '#3a3a3a', a: a * t });
  text('DECEMBER 24, 1936', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A LATHE AT THE WISE FOUNDRY', fs(3), fs(4.5), { size: 3, a });
}

function sPhoto(P) {
  const a = win(P, at('photo', 0), at('photo', .25), at('meeting', 0), at('meeting', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .3, chh * .22, cw * .4, chh * .48); ctx.globalAlpha = 1;
  hand(cw * .5, chh * .5, fs(2.4), '#8a94a0', a, false);
  const t = ramp(P, at('photo', .3), at('photo', .85));
  text('1937?', cw / 2, chh * .8, { size: 3.4, align: 'center', fill: RED, a: a * t });
  text('ALL FOUR FINGERS INTACT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WHICH ACCOUNT IS WRONG?', fs(3), fs(4.5), { size: 3, a });
}

function sMeeting(P) {
  const a = win(P, at('meeting', 0), at('meeting', .25), at('bermuda', 0), at('bermuda', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  figure(cw * .3, chh * .8, fs(2.4), PALE, a);
  figure(cw * .7, chh * .8, fs(2.4), GREY, a);
  const t = ramp(P, at('meeting', .2), at('meeting', .85));
  text('?', cw * (.5 + .06 * Math.sin(t * 6.28)), chh * .4, { size: 4, align: 'center', fill: AMBER, a });
  text('JUNE 5, 2006 · 8:00 AM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“I CAN’T TELL YOU”', fs(3), fs(4.5), { size: 3, a });
}

function sBermuda(P) {
  const a = win(P, at('bermuda', 0), at('bermuda', .25), at('loomis', 0), at('loomis', .25)); if (a <= 0) return;
  bg('#0e1c26', DEEP);
  waves(chh * .72, a);
  const t = ramp(P, at('bermuda', .2), at('bermuda', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .6, cw * .3, chh * .1, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * (.42 - .06 * t), fs(2.6), AMBER, a * .9);
  text('SPRING 1934', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOT ZANESVILLE — BERMUDA', fs(3), fs(4.5), { size: 3, a });
}

function sLoomis(P) {
  const a = ramp(P, at('loomis', 0), at('loomis', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 11);
  figure(cw * .38, chh * .82, fs(2.6), AMBER, a);
  figure(cw * .62, chh * .82, fs(2.6), PALE, a);
  const t = ramp(P, at('loomis', .25), at('loomis', .85));
  ring(cw * .5, chh * .42, fs(3 + 2 * t), GLOW, 2, a * .7);
  dot(cw * .5, chh * .42, fs(1.2), GLOW, a);
  text('TUXEDO PARK · WHITEHALL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TAKEN OVER BY ALFRED LOOMIS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRiddle(P); sSources(P); sHearsay(P); sCurtain(P); sFinger(P); sGermany(P);
  sHostage(P); sSpielberg(P); sClipping(P); sPhoto(P); sMeeting(P); sBermuda(P); sLoomis(P);
  paperTop(.6);
});
