/* story.js — Basic Internet Security, chapter 2 "Why Use a Manual on Internet Security?": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function shield(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * .8, y - r * .5); ctx.lineTo(x + r * .8, y + r * .3);
  ctx.quadraticCurveTo(x + r * .8, y + r * .9, x, y + r); ctx.quadraticCurveTo(x - r * .8, y + r * .9, x - r * .8, y + r * .3);
  ctx.lineTo(x - r * .8, y - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function book(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x, y - h * .4); ctx.quadraticCurveTo(x - w * .3, y - h * .55, x - w * .5, y - h * .4);
  ctx.lineTo(x - w * .5, y + h * .5); ctx.quadraticCurveTo(x - w * .25, y + h * .35, x, y + h * .5);
  ctx.quadraticCurveTo(x + w * .25, y + h * .35, x + w * .5, y + h * .5);
  ctx.lineTo(x + w * .5, y - h * .4); ctx.quadraticCurveTo(x + w * .3, y - h * .55, x, y - h * .4); ctx.fill(); ctx.globalAlpha = 1;
}

function sInfancy(P) {
  const a = win(P, at('infancy', 0), at('infancy', .2), at('everywhere', 0), at('everywhere', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = [[.28, .3], [.5, .2], [.72, .3], [.38, .55], [.62, .55]];
  pts.forEach((p, i) => {
    const t = ramp(P, at('infancy', .1 + i * .1), at('infancy', .3 + i * .1)); if (t <= 0) return;
    if (i > 0) link(cw * pts[i - 1][0], chh * pts[i - 1][1], cw * p[0], chh * p[1], GLOW, a * t * .6);
    node(cw * p[0], chh * p[1], fs(1.2), GLOW, a * t);
    figure(cw * p[0], chh * p[1] + fs(4.2), fs(1.4), PALE, a * t * .8);
  });
  text('1980s · UNIVERSITIES', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('IMPLICIT TRUST', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BUILT WITHOUT SECURITY FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sEverywhere(P) {
  const a = win(P, at('everywhere', 0), at('everywhere', .25), at('gap', 0), at('gap', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const r = rng(42);
  for (let i = 0; i < 14; i++) {
    const x = cw * (.1 + r() * .8), y = chh * (.18 + r() * .5);
    node(x, y, fs(.8), GLOW, a * .7);
    if (i > 0) link(x, y, cw * .5, chh * .42, GLOW, a * .25);
  }
  envelope(cw * .5, chh * .42, fs(7), AMBER, a);
  const bolt = ramp(P, at('everywhere', .45), at('everywhere', .85));
  lock(cw * .68, chh * .58, fs(2.2), GREEN, a * bolt);
  text('PUBLIC + PRIVATE LIFE', cw / 2, chh * .8, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SECURITY ADDED AFTERWARDS', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: AMBER, a: a * bolt });
  chip('NOW IT CARRIES CONFIDENTIAL LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sGap(P) {
  const a = win(P, at('gap', 0), at('gap', .25), at('manual', 0), at('manual', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .6, fs(3), PALE, a);
  text('?', cw * .5, chh * .22, { size: 6, align: 'center', fill: AMBER, a });
  const items = [['WIRELESS LOGIN', .2], ['HOTEL LAPTOP', .5], ['CENSORED MAIL', .8]];
  items.forEach((it, i) => {
    const t = ramp(P, at('gap', .3 + i * .15), at('gap', .5 + i * .15)); if (t <= 0) return;
    const x = cw * it[1], y = chh * .82;
    if (i === 0) { ring(x, y, fs(2), AMBER, 2, a * t); ring(x, y, fs(3.4), AMBER, 1.5, a * t * .6); dot(x, y, fs(.5), AMBER, a * t); }
    if (i === 1) { ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - fs(3), y - fs(2), fs(6), fs(4)); ctx.globalAlpha = 1; }
    if (i === 2) envelope(x, y, fs(5), AMBER, a * t);
    text(it[0], x, y + fs(5), { size: 2.2, align: 'center', fill: GREY, a: a * t });
  });
  chip('ORDINARY WORRIES, LITTLE KNOW-HOW', fs(3), fs(4.5), { size: 3, a });
}
function sManual(P) {
  const a = win(P, at('manual', 0), at('manual', .25), at('absolute', 0), at('absolute', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  book(cw * .38, chh * .5, fs(16), '#2c3a44', a);
  text('BASIC', cw * .38, chh * .78, { size: 2.8, align: 'center', fill: GLOW, a });
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('manual', .3 + i * .15), at('manual', .5 + i * .15)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = i === 2 ? AMBER : GLOW;
    ctx.fillRect(cw * (.62 + i * .08), chh * (.72 - i * .12), cw * .07, chh * (.1 + i * .12)); ctx.globalAlpha = 1;
  }
  text('SOPHISTICATED', cw * .74, chh * .32, { size: 2.6, align: 'center', fill: AMBER, a });
  text('NOT THAT DIFFICULT', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('A MANUAL TO FILL THE GAP', fs(3), fs(4.5), { size: 3, a });
}
function sAbsolute(P) {
  const a = win(P, at('absolute', 0), at('absolute', .25), at('assess', 0), at('assess', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  shield(cw * .5, chh * .46, fs(8), GREY, a);
  const crack = ramp(P, at('absolute', .35), at('absolute', .8));
  ctx.globalAlpha = a * crack; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .46, chh * .42); ctx.lineTo(cw * .54, chh * .5); ctx.lineTo(cw * .5, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .16, chh * .8, fs(2), RED, a); figure(cw * .84, chh * .8, fs(3), RED, a);
  text('ABSOLUTE SECURITY', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('DOES NOT EXIST', cw / 2, chh * .24, { size: 3, align: 'center', fill: RED, a });
  chip('RELATIVE TO YOUR ADVERSARIES', fs(3), fs(4.5), { size: 3, a });
}
function sAssess(P) {
  const a = win(P, at('assess', 0), at('assess', .25), at('undirected', 0), at('undirected', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const turn = ramp(P, at('assess', .2), at('assess', .85));
  ring(cw * .3, chh * .5, fs(6), PALE, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  const ang = turn * 2.2 - .6;
  ctx.moveTo(cw * .3, chh * .5); ctx.lineTo(cw * .3 + Math.cos(ang) * fs(6), chh * .5 + Math.sin(ang) * fs(6));
  ctx.moveTo(cw * .3, chh * .5); ctx.lineTo(cw * .3 + Math.cos(ang + 2.4) * fs(6), chh * .5 + Math.sin(ang + 2.4) * fs(6));
  ctx.moveTo(cw * .3, chh * .5); ctx.lineTo(cw * .3 + Math.cos(ang + 4.4) * fs(6), chh * .5 + Math.sin(ang + 4.4) * fs(6)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .5, fs(1.4), PALE, a);
  ['CHOOSE', 'INSTALL', 'TEST'].forEach((s, i) => {
    const t = ramp(P, at('assess', .3 + i * .15), at('assess', .5 + i * .15)); if (t <= 0) return;
    const y = chh * (.36 + i * .14);
    ctx.globalAlpha = a * t; ctx.fillStyle = GREEN; ctx.fillRect(cw * .58, y - fs(1.6), fs(2), fs(2)); ctx.globalAlpha = 1;
    text(s, cw * .64, y + fs(.8), { size: 3, fill: PALE, a: a * t });
  });
  text('LIKE DRIVING A CAR', cw * .3, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ASSESS, THEN TAKE CONTROL', fs(3), fs(4.5), { size: 3, a });
}
function sUndirected(P) {
  const a = win(P, at('undirected', 0), at('undirected', .25), at('guide', 0), at('guide', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const r = rng(7);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('undirected', .15 + i * .06), at('undirected', .3 + i * .06)); if (t <= 0) continue;
    const x = cw * (.12 + r() * .76), y = chh * (.2 + r() * .45);
    if (i % 2) envelope(x, y, fs(3.4), RED, a * t * .9); else dot(x, y, fs(1), RED, a * t);
  }
  figure(cw * .3, chh * .88, fs(2.2), PALE, a); figure(cw * .5, chh * .88, fs(2.2), PALE, a); figure(cw * .7, chh * .88, fs(2.2), PALE, a);
  text('AUTOMATED · ANYONE CAN BE HIT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: RED, a });
  chip('UNDIRECTED THREATS', fs(3), fs(4.5), { size: 3, a });
}
function sGuide(P) {
  const a = win(P, at('guide', 0), at('guide', .25), at('directed', 0), at('directed', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .12, chh * .2, cw * .76, chh * .6); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#5a2e2a'; ctx.fillRect(cw * .58, chh * .2, cw * .3, chh * .6); ctx.globalAlpha = 1;
  const grow = ramp(P, at('guide', .3), at('guide', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .72); ctx.lineTo(cw * (.18 + .3 * grow), chh * (.72 - .34 * grow)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .18, chh * .72, fs(1), GREEN, a);
  text('WRONG NEIGHBOURHOOD', cw * .73, chh * .5, { size: 2.4, align: 'center', fill: RED, a });
  text('SAFE ROUTE', cw * .32, chh * .3, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('THIS BOOK IS YOUR CITY GUIDE', fs(3), fs(4.5), { size: 3, a });
}
function sDirected(P) {
  const a = win(P, at('directed', 0), at('directed', .25), at('insiders', 0), at('insiders', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  figure(cw * .5, chh * .72, fs(3), PALE, a);
  const lockOn = ramp(P, at('directed', .25), at('directed', .7));
  ring(cw * .5, chh * .48, fs(7) * (1.3 - .3 * lockOn), RED, 2.5, a * lockOn);
  ctx.globalAlpha = a * lockOn; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5 - fs(8), chh * .48); ctx.lineTo(cw * .5 - fs(4), chh * .48);
  ctx.moveTo(cw * .5 + fs(4), chh * .48); ctx.lineTo(cw * .5 + fs(8), chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .82, chh * .3, fs(2), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .66, chh * .36, cw * .14, chh * .08); ctx.globalAlpha = 1;
  text('TRUST ME…', cw * .73, chh * .42, { size: 2.2, align: 'center', fill: PALE, a });
  text('PROFESSIONALS ATTACK PEOPLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: RED, a });
  chip('DIRECTED THREATS AIM AT YOU', fs(3), fs(4.5), { size: 3, a });
}
function sInsiders(P) {
  const a = win(P, at('insiders', 0), at('insiders', .25), at('states', 0), at('states', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cx - fs(5), cy - fs(3), fs(10), fs(6)); ctx.globalAlpha = 1;
  const held = ramp(P, at('insiders', .4), at('insiders', .8));
  lock(cx, cy, fs(2), GREEN, a * held);
  [['CO-WORKER', .16, .3], ['BOSS', .84, .3], ['FRIEND', .2, .78], ['SPOUSE', .8, .78]].forEach((p, i) => {
    const t = ramp(P, at('insiders', .15 + i * .1), at('insiders', .35 + i * .1)); if (t <= 0) return;
    figure(cw * p[1], chh * p[2], fs(1.8), GREY, a * t);
    text(p[0], cw * p[1], chh * p[2] + fs(5.4), { size: 2, align: 'center', fill: GREY, a: a * t });
  });
  text('PASSWORD + LOCKED SCREEN', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREEN, a: a * held });
  chip('PEOPLE YOU KNOW CAN ATTACK TOO', fs(3), fs(4.5), { size: 3, a });
}
function sStates(P) {
  const a = win(P, at('states', 0), at('states', .25), at('readers', 0), at('readers', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  // bank thief left
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .12, chh * .3, cw * .24, chh * .36); ctx.globalAlpha = 1;
  text('BANK', cw * .24, chh * .5, { size: 3, align: 'center', fill: PALE, a });
  figure(cw * .24, chh * .82, fs(2), RED, a);
  envelope(cw * .24, chh * .2, fs(4), RED, a);
  // government eye right
  const open = ramp(P, at('states', .3), at('states', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.ellipse(cw * .72, chh * .42, fs(7), fs(4) * (.3 + .7 * open), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .72, chh * .42, fs(1.6), RED, a);
  text('THIEVES', cw * .24, chh * .95, { size: 2.4, align: 'center', fill: RED, a });
  text('GOVERNMENTS', cw * .72, chh * .62, { size: 2.4, align: 'center', fill: RED, a });
  chip('MONEY AND POWER ALSO WATCH', fs(3), fs(4.5), { size: 3, a });
}
function sReaders(P) {
  const a = win(P, at('readers', 0), at('readers', .25), at('use', 0), at('use', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const who = [['JOURNALIST', AMBER], ['BLOGGER', GLOW], ['DIPLOMAT', PALE], ['ACTIVIST', GREEN], ['USER', GREY]];
  who.forEach((w, i) => {
    const t = ramp(P, at('readers', .12 + i * .13), at('readers', .32 + i * .13)); if (t <= 0) return;
    const x = cw * (.14 + i * .18);
    figure(x, chh * .62, fs(2.4), w[1], a * t);
    text(w[0], x, chh * .78, { size: 2, align: 'center', fill: w[1], a: a * t });
  });
  text('WHO NEEDS THIS MANUAL?', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('PROTECT YOURSELF AND YOUR SOURCES', cw / 2, chh * .34, { size: 2.5, align: 'center', fill: GREY, a });
  chip('MANY READERS, ONE REASON', fs(3), fs(4.5), { size: 3, a });
}
function sUse(P) {
  const a = ramp(P, at('use', 0), at('use', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  book(cw * .32, chh * .48, fs(15), '#2c3a44', a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('use', .2 + i * .12), at('use', .4 + i * .12)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = GREEN;
    ctx.fillRect(cw * (.56 + i * .09), chh * (.74 - i * .1), cw * .08, chh * (.08 + i * .1)); ctx.globalAlpha = 1;
  }
  figure(cw * .86, chh * .42, fs(2), PALE, a);
  text('STEP BY STEP', cw * .72, chh * .24, { size: 3, align: 'center', fill: GREEN, a });
  text('ONLY YOU CAN ASSESS YOUR RISKS', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('USE IT, UPDATE IT, CONTRIBUTE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sInfancy(P); sEverywhere(P); sGap(P); sManual(P); sAbsolute(P); sAssess(P);
  sUndirected(P); sGuide(P); sDirected(P); sInsiders(P); sStates(P); sReaders(P); sUse(P);
  paperTop(.6);
});
