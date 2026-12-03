/* story.js — Defying Gravity, Chapter 28 "A “Deeper Draft Vessel”": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function sub(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.4, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function anchor(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.arc(x, y - s * 1.1, s * .35, 0, 7); ctx.moveTo(x, y - s * .75); ctx.lineTo(x, y + s);
  ctx.moveTo(x - s * .6, y - s * .35); ctx.lineTo(x + s * .6, y - s * .35);
  ctx.moveTo(x - s * .8, y + s * .5); ctx.quadraticCurveTo(x, y + s * 1.15, x + s * .8, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sVegas(P) {
  const a = win(P, at('vegas', 0), at('vegas', .25), at('tubs', 0), at('tubs', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 3);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('FIRST MEETING, AFTER FOUR MONTHS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LAS VEGAS, APRIL 2003', fs(3), fs(4.5), { size: 3, a });
}

function sTubs(P) {
  const a = win(P, at('tubs', 0), at('tubs', .25), at('fountain', 0), at('fountain', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('ALL THAT REMAINS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TWO RUBBERMAID TUBS', fs(3), fs(4.5), { size: 3, a });
}

function sFountain(P) {
  const a = win(P, at('fountain', 0), at('fountain', .25), at('waters', 0), at('waters', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('fountain', .2), at('fountain', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('FIVE YEARS OLD, 1910', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STARTLES STAID TERRACE, 1910', fs(3), fs(4.5), { size: 3, a });
}

function sWaters(P) {
  const a = win(P, at('waters', 0), at('waters', .25), at('separation', 0), at('separation', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('waters', .2), at('waters', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('A RABBIT THEY WOULD RATHER NOT CHASE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WATERS OF A DEEPER SORT', fs(3), fs(4.5), { size: 3, a });
}

function sSeparation(P) {
  const a = win(P, at('separation', 0), at('separation', .25), at('deeper', 0), at('deeper', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('separation', .2), at('separation', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('BARELY A YEAR INTO THE WAR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SEPARATION, FALL 1942', fs(3), fs(4.5), { size: 3, a });
}

function sDeeper(P) {
  const a = win(P, at('deeper', 0), at('deeper', .25), at('paranoia', 0), at('paranoia', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('deeper', .3), at('deeper', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('WE NEED THAT MAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A DEEPER DRAFT THAN THE NAVY', fs(3), fs(4.5), { size: 3, a });
}

function sParanoia(P) {
  const a = win(P, at('paranoia', 0), at('paranoia', .25), at('redirect', 0), at('redirect', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('DO NOT THINK ABOUT AN ELEPHANT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DO NOT THINK ABOUT AN ELEPHANT', fs(3), fs(4.5), { size: 3, a });
}

function sRedirect(P) {
  const a = win(P, at('redirect', 0), at('redirect', .25), at('breadcrumbs', 0), at('breadcrumbs', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('SOLID GROUND, MUDDY EDGES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CATCH, PAUSE, REDIRECT', fs(3), fs(4.5), { size: 3, a });
}

function sBreadcrumbs(P) {
  const a = win(P, at('breadcrumbs', 0), at('breadcrumbs', .25), at('benign', 0), at('benign', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('breadcrumbs', .2), at('breadcrumbs', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('IF NOT DOWNRIGHT FATAL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BREADCRUMBS IN THE FOREST', fs(3), fs(4.5), { size: 3, a });
}

function sBenign(P) {
  const a = win(P, at('benign', 0), at('benign', .25), at('visitor', 0), at('visitor', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('benign', .2), at('benign', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('ON THE PERIPHERY, NOT THE HEART', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A BENIGN DESTINATION', fs(3), fs(4.5), { size: 3, a });
}

function sVisitor(P) {
  const a = ramp(P, at('visitor', 0), at('visitor', .3)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('visitor', .2), at('visitor', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('FORTUNATELY OR UNFORTUNATELY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ONLY ONE WAY TO FIND OUT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sVegas(P); sTubs(P); sFountain(P); sWaters(P); sSeparation(P); sDeeper(P); sParanoia(P); sRedirect(P); sBreadcrumbs(P); sBenign(P); sVisitor(P);
  paperTop(.6);
});
