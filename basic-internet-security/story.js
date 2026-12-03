/* story.js — Basic Internet Security, chapter 1 "Introduction": one scene per step, drawn from P alone. */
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

function sSpeed(P) {
  const a = win(P, at('speed', 0), at('speed', .2), at('risk', 0), at('risk', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .46;
  const pts = [[.2, .25], [.8, .22], [.14, .62], [.86, .6], [.34, .78], [.68, .8]];
  pts.forEach((p, i) => {
    const t = ramp(P, at('speed', .1 + i * .1), at('speed', .3 + i * .1)); if (t <= 0) return;
    link(cx, cy, cw * p[0], chh * p[1], GLOW, a * t * .7);
    node(cw * p[0], chh * p[1], fs(1.1), GLOW, a * t);
  });
  figure(cx, cy + fs(3.4), fs(2.6), PALE, a);
  text('NEW TOOLS, NEW POSSIBILITIES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE DIGITAL WORLD, AT SPEED', fs(3), fs(4.5), { size: 3, a });
}
function sRisk(P) {
  const a = win(P, at('risk', 0), at('risk', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const cx = cw * .5, cy = chh * .46;
  const pts = [[.2, .25], [.8, .22], [.14, .62], [.86, .6]];
  pts.forEach(p => { link(cx, cy, cw * p[0], chh * p[1], GREY, a * .6); node(cw * p[0], chh * p[1], fs(1.1), GREY, a); });
  const watch = ramp(P, at('risk', .25), at('risk', .7));
  [[.3, .3], [.7, .34], [.5, .68]].forEach((p, i) => {
    const t = ramp(P, at('risk', .3 + i * .15), at('risk', .5 + i * .15)); if (t <= 0) return;
    dot(cw * p[0], chh * p[1], fs(1.5), RED, a * t * watch);
    dot(cw * p[0], chh * p[1], fs(.55), DEEP, a * t * watch);
  });
  figure(cx, cy + fs(3.4), fs(2.6), PALE, a);
  text('YOUR DATA CAN BE MISUSED', cw / 2, chh * .16, { size: 3, align: 'center', fill: RED, a });
  chip('EXPOSED, SOMETIMES UNINTENDED', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const labels = ['YOURSELF', 'YOUR SOURCES', 'YOUR FRIENDS'];
  labels.forEach((s, i) => {
    const t = ramp(P, at('questions', .15 + i * .18), at('questions', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * (.62 - .1 * t);
    figure(x, y + fs(2.6), fs(2.2), i === 1 ? AMBER : PALE, a * t);
    text('?', x, y - fs(4.4), { size: 5, align: 'center', fill: GLOW, a: a * t });
    text(s, x, y + fs(6.4), { size: 2.4, align: 'center', fill: GREY, a: a * t });
  });
  text('HOW DO YOU PROTECT THEM?', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('CHOOSE YOUR LEVEL OF SAFETY', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('leak', 0), at('leak', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .58;
  figure(cw * .2, y + fs(3), fs(2.6), PALE, a);
  figure(cw * .8, y + fs(3), fs(2.6), PALE, a);
  const travel = ramp(P, at('trust', .2), at('trust', .8));
  const ex = cw * (.2 + .6 * travel);
  envelope(ex, y - fs(2), fs(6), GLOW, a);
  link(cw * .2, y - fs(2), cw * .8, y - fs(2), GREY, a * .4, true);
  text('KNOW THE CARRIER', cw * .2, y + fs(8), { size: 2.4, align: 'center', fill: GREY, a });
  text('KNOW THE TOOL', cw * .8, y + fs(8), { size: 2.4, align: 'center', fill: GREY, a });
  chip('TRUST IS A RELATION', fs(3), fs(4.5), { size: 3, a });
}
function sLeak(P) {
  const a = win(P, at('leak', 0), at('leak', .25), at('principles', 0), at('principles', .25)); if (a <= 0) return;
  bg('#141018', DEEP);
  const y = chh * .5;
  figure(cw * .18, y + fs(3), fs(2.6), PALE, a);
  figure(cw * .82, y + fs(3), fs(2.6), PALE, a);
  envelope(cw * .5, y - fs(2), fs(6), AMBER, a);
  const drip = ramp(P, at('leak', .3), at('leak', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('leak', .3 + i * .12), at('leak', .45 + i * .12)); if (t <= 0) continue;
    dot(cw * (.47 + i * .02), y + fs(1 + i * 2.2 * drip), fs(.5), RED, a * t);
  }
  figure(cw * .5, chh * .92, fs(2.2), RED, a * drip);
  text('A THIRD READER', cw * .5, chh * .97, { size: 2.4, align: 'center', fill: RED, a: a * drip });
  chip('TECHNOLOGY CAN LEAK', fs(3), fs(4.5), { size: 3, a });
}
function sPrinciples(P) {
  const a = win(P, at('principles', 0), at('principles', .25), at('layers', 0), at('layers', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['1', 'NO METHOD IS', 'ENTIRELY SECURE'], ['2', 'UNDERSTAND HOW', 'IT WORKS'], ['3', 'USE TECHNOLOGY', 'TO STAY SAFER']];
  items.forEach((it, i) => {
    const t = ramp(P, at('principles', .15 + i * .18), at('principles', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .52;
    ring(x, y, fs(5.2), i === 0 ? AMBER : GLOW, 2.5, a * t);
    text(it[0], x, y + fs(1.6), { size: 5, align: 'center', fill: PALE, a: a * t });
    text(it[1], x, y + fs(9), { size: 2.3, align: 'center', fill: GREY, a: a * t });
    text(it[2], x, y + fs(11.6), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  chip('THREE PRINCIPLES', fs(3), fs(4.5), { size: 3, a });
}
function sLayers(P) {
  const a = win(P, at('layers', 0), at('layers', .25), at('outdated', 0), at('outdated', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  // laptop
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cx - fs(5), cy - fs(3.4), fs(10), fs(6.4));
  ctx.fillStyle = GLOW; ctx.fillRect(cx - fs(4.4), cy - fs(2.8), fs(8.8), fs(5.2));
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(cx - fs(6), cy + fs(3), fs(12), fs(1)); ctx.globalAlpha = 1;
  const cols = [GREEN, GLOW, AMBER];
  cols.forEach((c, i) => {
    const t = ramp(P, at('layers', .2 + i * .18), at('layers', .4 + i * .18)); if (t <= 0) return;
    ring(cx, cy, fs(8.5 + i * 3.4), c, 2, a * t * .8);
  });
  lock(cx, cy - fs(.4), fs(1.6), DEEP, a);
  text('LAYER BY LAYER', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('KNOW THE LIMITS OF EACH', fs(3), fs(4.5), { size: 3, a });
}
function sOutdated(P) {
  const a = win(P, at('outdated', 0), at('outdated', .25), at('opensource', 0), at('opensource', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const flip = ramp(P, at('outdated', .3), at('outdated', .8));
  const x = cw * .34, y = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - fs(6), y - fs(7), fs(12), fs(14));
  ctx.fillStyle = flip > .5 ? RED : '#39434d'; ctx.fillRect(x - fs(6), y - fs(7), fs(12), fs(3)); ctx.globalAlpha = 1;
  text(flip > .5 ? '2012' : '2011', x, y + fs(1.5), { size: 5, align: 'center', fill: PALE, a });
  const col = flip > .5 ? RED : GREEN;
  lock(cw * .72, chh * .46, fs(3.4), col, a);
  text(flip > .5 ? 'A THREAT TOMORROW' : 'A SOLUTION TODAY', cw * .72, chh * .68, { size: 2.6, align: 'center', fill: col, a });
  chip('ADVICE HAS A SHELF LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sOpensource(P) {
  const a = win(P, at('opensource', 0), at('opensource', .25), at('workshop', 0), at('workshop', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  // open book
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.moveTo(cx, cy - fs(5)); ctx.quadraticCurveTo(cx - fs(8), cy - fs(7), cx - fs(11), cy - fs(5));
  ctx.lineTo(cx - fs(11), cy + fs(6)); ctx.quadraticCurveTo(cx - fs(6), cy + fs(4), cx, cy + fs(6));
  ctx.quadraticCurveTo(cx + fs(6), cy + fs(4), cx + fs(11), cy + fs(6));
  ctx.lineTo(cx + fs(11), cy - fs(5)); ctx.quadraticCurveTo(cx + fs(8), cy - fs(7), cx, cy - fs(5)); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cx, cy - fs(5)); ctx.lineTo(cx, cy + fs(6)); ctx.stroke(); ctx.globalAlpha = 1;
  const hands = ramp(P, at('opensource', .3), at('opensource', .8));
  [[.16, .3], [.84, .3], [.16, .78], [.84, .78]].forEach((p, i) => {
    const t = ramp(P, at('opensource', .3 + i * .12), at('opensource', .5 + i * .12)); if (t <= 0) return;
    dot(cw * p[0], chh * p[1], fs(1.2), GLOW, a * t * hands);
    link(cw * p[0], chh * p[1], cx, cy, GLOW, a * t * .5, true);
  });
  text('FREE TO UPDATE, EXTEND, REDISTRIBUTE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('AN OPEN SOURCE BOOK', fs(3), fs(4.5), { size: 3, a });
}
function sWorkshop(P) {
  const a = ramp(P, at('workshop', 0), at('workshop', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const ty = chh * .62;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, ty, cw * .6, fs(1.2)); ctx.globalAlpha = 1;
  [[.3, PALE], [.42, GLOW], [.54, PALE], [.66, AMBER]].forEach((p, i) => {
    const t = ramp(P, at('workshop', .15 + i * .12), at('workshop', .35 + i * .12)); if (t <= 0) return;
    figure(cw * p[0], ty - fs(1), fs(2.4), p[1], a * t);
  });
  text('GREENHOST × FREE PRESS UNLIMITED', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('JOURNALISTS ASKED; THIS BOOK ANSWERS', cw / 2, chh * .4, { size: 2.6, align: 'center', fill: GREY, a });
  text('THE LEVEL STAYS YOURS', cw / 2, chh * .82, { size: 3.2, align: 'center', fill: GREEN, a });
  chip('BORN IN A WORKSHOP', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sSpeed(P); sRisk(P); sQuestions(P); sTrust(P); sLeak(P); sPrinciples(P); sLayers(P); sOutdated(P); sOpensource(P); sWorkshop(P); paperTop(.6); });
