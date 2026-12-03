/* story.js — Defying Gravity, Chapter 63 "The Mole, The Bug, And The Prairie Chicken": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a, redacted) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    ctx.globalAlpha = a * .85; ctx.fillStyle = (redacted && i % 2 === 0) ? '#111111' : GREY;
    ctx.fillRect(x + w * .12, y + h * (.12 + i * .14), w * .76, Math.max(2, h * .06)); ctx.globalAlpha = 1;
  }
}
function building(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.4, y - s * 2.2, s * 2.8, s * 4.4); ctx.globalAlpha = 1;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.8 + c * .8), y + s * (-1.6 + r * .8), s * .14, AMBER, a * .85);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - s * 2.6, y - s * .6, s * 5.2, s * .8);
  ctx.fillStyle = PALE; ctx.fillRect(x - s * 1.2, y - s * 1.4, s * 2, s * .8);
  ctx.beginPath(); ctx.moveTo(x - s * 2.6, y + s * .2); ctx.lineTo(x + s * 2.6, y + s * .2); ctx.lineTo(x + s * 1.9, y + s * .9); ctx.lineTo(x - s * 1.9, y + s * .9); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function saucer(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y, s * 2, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y - s * .45, s * .9, s * .5, 0, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = -1; i <= 1; i++) dot(x + i * s, y + s * .1, s * .16, AMBER, a);
}
function carousel(x, y, s, spin, a) {
  ring(x, y - s * 1.4, s * 1.6, AMBER, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x - s * 1.8, y - s * 1.4); ctx.lineTo(x, y - s * 2.8); ctx.lineTo(x + s * 1.8, y - s * 1.4); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    dot(x + Math.cos(ang) * s * 1.2, y - s * .6 + Math.sin(ang) * s * .3, s * .3, PALE, a);
  }
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(x - s * .12, y - s * 2.8, s * .24, s * 2.4); ctx.globalAlpha = 1;
}
function bug(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(x, y, s * .8, s * .55, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y, s * .22, PALE, a);
  ring(x, y, s * 1.3, RED, 1.5, a * .7); ring(x, y, s * 1.9, RED, 1.5, a * .4);
}
function chicken(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y, s * 1.1, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + s * .9, y - s * .7, s * .45, 0, 7); ctx.fill();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x + s * 1.3, y - s * .7); ctx.lineTo(x + s * 1.8, y - s * .55); ctx.lineTo(x + s * 1.3, y - s * .4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = AMBER; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x - s * .3, y + s * .7); ctx.lineTo(x - s * .3, y + s * 1.4); ctx.moveTo(x + s * .3, y + s * .7); ctx.lineTo(x + s * .3, y + s * 1.4); ctx.stroke(); ctx.globalAlpha = 1;
}
function boat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a3a'; ctx.beginPath();
  ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x + s * 1.8, y); ctx.lineTo(x + s * 1.2, y + s * .7); ctx.lineTo(x - s * 1.2, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath(); ctx.moveTo(x, y - s * 1.8); ctx.lineTo(x, y); ctx.lineTo(x + s * 1.1, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sFiles(P) {
  const a = win(P, at('files', 0), at('files', .25), at('foia', 0), at('foia', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .46, a, true);
  text('DECLASSIFIED, BUT NOT THE CONTENTS', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('REDACTION', fs(3), fs(4.5), { size: 3, a });
}
function sFoia(P) {
  const a = win(P, at('foia', 0), at('foia', .25), at('destroyed', 0), at('destroyed', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .22, chh * .3, cw * .22, chh * .34, a, false);
  doc(cw * .56, chh * .3, cw * .22, chh * .34, a, true);
  text('1999 · THEN DECEMBER 2004', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A FRESH FOIA REQUEST', fs(3), fs(4.5), { size: 3, a });
}
function sDestroyed(P) {
  const a = win(P, at('destroyed', 0), at('destroyed', .25), at('archives', 0), at('archives', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  doc(cw * .36, chh * .3, cw * .28, chh * .38, a, true);
  const t = ramp(P, at('destroyed', .3), at('destroyed', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .3); ctx.lineTo(cw * .64, chh * .68); ctx.moveTo(cw * .64, chh * .3); ctx.lineTo(cw * .36, chh * .68); ctx.stroke(); ctx.globalAlpha = 1;
  text('DESTROYED JANUARY 18, 1990', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FILE 6548896 · “TRANSFERRED”', fs(3), fs(4.5), { size: 3, a });
}
function sArchives(P) {
  const a = win(P, at('archives', 0), at('archives', .25), at('mame', 0), at('mame', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  building(cw * .28, chh * .54, fs(3), '#2c3a44', a);
  building(cw * .72, chh * .54, fs(3), '#39424d', a);
  const t = ramp(P, at('archives', .2), at('archives', .9));
  figure(cw * (.28 + .44 * Math.abs(Math.sin(t * 3.14))), chh * .92, fs(2.2), AMBER, a);
  text('“THAT FILE IS NOT HERE”', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DESTROYED FEBRUARY 15, 2002', fs(3), fs(4.5), { size: 3, a });
}
function sMame(P) {
  const a = win(P, at('mame', 0), at('mame', .25), at('joe1', 0), at('joe1', .25)); if (a <= 0) return;
  bg('#181614', DEEP);
  doc(cw * .36, chh * .28, cw * .28, chh * .38, a, false);
  plane2(cw * .5, chh * .82, a);
  text('DECEMBER 23, 1948 · ZANESVILLE NEWS', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('MAME’S PASSING', fs(3), fs(4.5), { size: 3, a });
}
function plane2(x, y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y, fs(3), fs(.7), 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - fs(2.6), y); ctx.lineTo(x - fs(3.4), y - fs(1.2)); ctx.lineTo(x - fs(2), y - fs(.2)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function sJoe1(P) {
  const a = win(P, at('joe1', 0), at('joe1', .25), at('fuchs', 0), at('fuchs', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  const t = ramp(P, at('joe1', .2), at('joe1', .8));
  dot(cw * .5, chh * .46, fs(1 + 4 * t), AMBER, a * (.5 + .5 * t));
  dot(cw * .5, chh * .46, fs(.7 + 2 * t), PALE, a * t);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3826'; ctx.fillRect(0, chh * .76, cw, chh * .24); ctx.globalAlpha = 1;
  text('AUGUST 29, 1949', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('“JOE 1”', fs(3), fs(4.5), { size: 3, a });
}
function sFuchs(P) {
  const a = win(P, at('fuchs', 0), at('fuchs', .25), at('cambridge', 0), at('cambridge', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  figure(cw * .3, chh * .86, fs(2.6), GLOW, a);
  figure(cw * .7, chh * .86, fs(2.6), RED, a);
  const t = ramp(P, at('fuchs', .25), at('fuchs', .85));
  doc(cw * (.34 + .3 * t), chh * .5, cw * .08, chh * .12, a, false);
  text('STALIN KNEW BEFORE TRUMAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('KLAUS FUCHS', fs(3), fs(4.5), { size: 3, a });
}
function sCambridge(P) {
  const a = win(P, at('cambridge', 0), at('cambridge', .25), at('stuff', 0), at('stuff', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  for (let i = 0; i < 5; i++) figure(cw * (.2 + i * .15), chh * .82, fs(2.4), i === 2 ? RED : GREY, a);
  text('PHILBY · BURGESS · MACLEAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CAMBRIDGE FIVE', fs(3), fs(4.5), { size: 3, a });
}
function sStuff(P) {
  const a = win(P, at('stuff', 0), at('stuff', .25), at('seclusion', 0), at('seclusion', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a3a'; ctx.fillRect(cw * .3, chh * .5, cw * .4, chh * .22); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cw * .3, chh * .61); ctx.lineTo(cw * .7, chh * .61); ctx.stroke(); ctx.globalAlpha = 1;
  waves(chh * .86, a);
  text('“UNDER THE DARKEST OF CONDITIONS”', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE “STUFF” · 1942', fs(3), fs(4.5), { size: 3, a });
}
function sSeclusion(P) {
  const a = win(P, at('seclusion', 0), at('seclusion', .25), at('gadgets', 0), at('gadgets', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  ship(cw * .5, chh * .62, fs(3.2), a);
  waves(chh * .84, a);
  figure(cw * .5, chh * .44, fs(2.2), AMBER, a);
  saucer(cw * .72, chh * .3, fs(2), a);
  text('THREE WEEKS IN SECLUSION', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PEARL HARBOR · ADMIRAL RADFORD', fs(3), fs(4.5), { size: 3, a });
}
function sGadgets(P) {
  const a = win(P, at('gadgets', 0), at('gadgets', .25), at('accounts', 0), at('accounts', .25)); if (a <= 0) return;
  bg('#1c1620', DEEP);
  carousel(cw * .3, chh * .62, fs(3), ramp(P, at('gadgets', .1), at('gadgets', .95)), a);
  saucer(cw * .72, chh * .44, fs(2.6), a);
  text('A TOY CARNIVAL RIDE?', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PROPULSION · “THE SET”', fs(3), fs(4.5), { size: 3, a });
}
function sAccounts(P) {
  const a = win(P, at('accounts', 0), at('accounts', .25), at('mole', 0), at('mole', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  doc(cw * .16, chh * .3, cw * .18, chh * .32, a, false);
  doc(cw * .42, chh * .26, cw * .18, chh * .32, a, true);
  doc(cw * .68, chh * .3, cw * .18, chh * .32, a, false);
  text('THREE CONFLICTING VERSIONS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('COOK · REYNOLDS · KITSELMAN', fs(3), fs(4.5), { size: 3, a });
}
function sMole(P) {
  const a = win(P, at('mole', 0), at('mole', .25), at('desk', 0), at('desk', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  building(cw * .5, chh * .5, fs(3.4), '#2c3a44', a);
  bug(cw * .62, chh * .42, fs(1.6), a);
  figure(cw * .34, chh * .9, fs(2.2), GREY, a);
  text('RIGHT OFF ADMIRALS’ DESKS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE MOLE · THE BUG', fs(3), fs(4.5), { size: 3, a });
}
function sDesk(P) {
  const a = win(P, at('desk', 0), at('desk', .25), at('chicken', 0), at('chicken', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .24, chh * .68, cw * .52, chh * .08); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .66, fs(2.6), AMBER, a);
  figure(cw * .62, chh * .66, fs(2.6), GREY, a);
  const t = ramp(P, at('desk', .4), at('desk', .8));
  dot(cw * .47, chh * .66 - fs(1.5) * (1 - t), fs(.7), AMBER, a);
  text('“TANTAMOUNT TO TREASON!”', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A FIST ON RADFORD’S DESK', fs(3), fs(4.5), { size: 3, a });
}
function sChicken(P) {
  const a = ramp(P, at('chicken', 0), at('chicken', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  chicken(cw * .3, chh * .6, fs(3), a);
  waves(chh * .84, a);
  boat(cw * .68, chh * .68, fs(2.6), a);
  doc(cw * .6, chh * .26, cw * .2, chh * .26, a, true);
  text('A MODEL BOAT, CLASSIFIED SECRET', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE PRAIRIE-CHICKEN ROUTINE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFiles(P); sFoia(P); sDestroyed(P); sArchives(P); sMame(P); sJoe1(P); sFuchs(P); sCambridge(P);
  sStuff(P); sSeclusion(P); sGadgets(P); sAccounts(P); sMole(P); sDesk(P); sChicken(P);
  paperTop(.6);
});
