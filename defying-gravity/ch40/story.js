/* story.js — Defying Gravity, Chapter 38 "Parallel Lives": one scene per step, drawn from P alone. */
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
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x + s * .8, y - s * 1.2); ctx.lineTo(x + s * 1.3, y - s * 1.2); ctx.lineTo(x + s * .6, y); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * 2.2, y - s * .8, s * .5, s * .8); ctx.globalAlpha = 1;
}
function dolphin(x, y, s, col, a, t) {
  const yy = y - Math.sin(t * 3.14) * s * 1.4;
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, yy, s * 1.6, s * .45, -.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.4, yy - s * .2); ctx.lineTo(x + s * 2, yy - s * .8); ctx.lineTo(x + s * 2, yy + s * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function heart(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y + s * .9);
  ctx.bezierCurveTo(x - s * 1.6, y - s * .2, x - s * .7, y - s * 1.3, x, y - s * .35);
  ctx.bezierCurveTo(x + s * .7, y - s * 1.3, x + s * 1.6, y - s * .2, x, y + s * .9);
  ctx.fill(); ctx.globalAlpha = 1;
}

function sSummer(P) {
  const a = win(P, at('summer', 0), at('summer', .25), at('parallel', 0), at('parallel', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  dot(cw * .78, chh * .24, fs(3), AMBER, a * .9);
  ring(cw * .78, chh * .24, fs(4), AMBER, 2, a * .5);
  waves(chh * .8, a);
  figure(cw * .42, chh * .88, fs(2.4), AMBER, a);
  figure(cw * .58, chh * .88, fs(2.4), GLOW, a);
  heart(cw * .5, chh * .44, fs(1.8), RED, a);
  text('SUMMER 1965 · HOMESTEAD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('OUTRAGEOUSLY IN LOVE', fs(3), fs(4.5), { size: 3, a });
}

function sParallel(P) {
  const a = win(P, at('parallel', 0), at('parallel', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  const t = ramp(P, at('parallel', .2), at('parallel', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .4); ctx.lineTo(cw * (.15 + .7 * t), chh * .4); ctx.stroke();
  ctx.strokeStyle = GLOW; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .62); ctx.lineTo(cw * (.15 + .7 * t), chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  heart(cw * .5, chh * .51, fs(1.4), RED, a);
  text('CONVERGING ONLY IN THEIR HEARTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PARALLEL LIVES', fs(3), fs(4.5), { size: 3, a });
}

function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('marineland', 0), at('marineland', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .3, cw * .44, chh * .4); ctx.globalAlpha = 1;
  const t = ramp(P, at('lab', .2), at('lab', .85));
  dot(cw * .42, chh * .48, fs(1 + .6 * t), AMBER, a);
  figure(cw * .36, chh * .88, fs(2.4), PALE, a);
  figure(cw * .64, chh * .88, fs(2.4), GLOW, a);
  text('TALKING LATE INTO THE EVENINGS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE REMOTE LAB', fs(3), fs(4.5), { size: 3, a });
}

function sMarineland(P) {
  const a = win(P, at('marineland', 0), at('marineland', .25), at('tolstoy', 0), at('tolstoy', .25)); if (a <= 0) return;
  bg('#0e1c26', DEEP);
  waves(chh * .7, a);
  const t = ramp(P, at('marineland', .2), at('marineland', .85));
  dolphin(cw * .36, chh * .62, fs(2.2), GLOW, a, t);
  dolphin(cw * .62, chh * .66, fs(1.8), PALE, a, (t + .3) % 1);
  text('350 MILES UP THE COAST', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE WORLD’S FIRST OCEANARIUM', fs(3), fs(4.5), { size: 3, a });
}

function sTolstoy(P) {
  const a = win(P, at('tolstoy', 0), at('tolstoy', .25), at('russian', 0), at('russian', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438'; ctx.fillRect(cw * .3, chh * .6, cw * .4, chh * .06); ctx.globalAlpha = 1;
  figure(cw * .36, chh * .86, fs(2.4), PALE, a);
  figure(cw * .5, chh * .86, fs(2.4), AMBER, a);
  figure(cw * .64, chh * .86, fs(2.4), GLOW, a);
  text('AN ILLUSTRIOUS NAME', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“MY GRANDFATHER”', fs(3), fs(4.5), { size: 3, a });
}

function sRussian(P) {
  const a = win(P, at('russian', 0), at('russian', .25), at('test', 0), at('test', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  figure(cw * .38, chh * .82, fs(2.6), AMBER, a);
  figure(cw * .62, chh * .82, fs(2.6), GLOW, a);
  const t = ramp(P, at('russian', .2), at('russian', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .5); ctx.lineTo(cw * .5, chh * (.5 - .08 * t)); ctx.lineTo(cw * .58, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  text('OFF A CLIFF TOGETHER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A MENACING TONE', fs(3), fs(4.5), { size: 3, a });
}

function sTest(P) {
  const a = win(P, at('test', 0), at('test', .25), at('nassau', 0), at('nassau', .25)); if (a <= 0) return;
  bg('#14201a', DEEP);
  const t = ramp(P, at('test', .2), at('test', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .5); ctx.lineTo(cw * (.38 + .1 * t), chh * (.5 + .1 * t)); ctx.lineTo(cw * (.38 + .28 * t), chh * (.5 - .14 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .9, fs(2.4), GLOW, a);
  text('FEET BARELY TOUCHING THE GROUND', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ANOTHER TEST PASSED', fs(3), fs(4.5), { size: 3, a });
}

function sNassau(P) {
  const a = win(P, at('nassau', 0), at('nassau', .25), at('rootes', 0), at('rootes', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP); stars(a, 8);
  waves(chh * .82, a);
  const t = ramp(P, at('nassau', .2), at('nassau', .85));
  plane(cw * (.25 + .45 * t), chh * .42, fs(2.4), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .55); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * (.2 + .55 * t), chh * .48); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('MIAMI → NASSAU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE GREYCLIFF COMMAND CENTER', fs(3), fs(4.5), { size: 3, a });
}

function sRootes(P) {
  const a = win(P, at('rootes', 0), at('rootes', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  bg('#14141c', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2c38'; ctx.fillRect(cw * .36, chh * .2, cw * .28, chh * .56); ctx.globalAlpha = 1;
  const t = ramp(P, at('rootes', .2), at('rootes', .85));
  for (let i = 0; i < 6; i++) dot(cw * (.42 + (i % 3) * .08), chh * (.3 + Math.floor(i / 3) * .18), fs(.6), AMBER, a * (.4 + .6 * t));
  figure(cw * .5, chh * .9, fs(2.2), GLOW, a);
  text('ON THE SURFACE…', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE ROOTES BUILDING', fs(3), fs(4.5), { size: 3, a });
}

function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('offer', 0), at('offer', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const t = ramp(P, at('question', .25), at('question', .85));
  text('?', cw * .5, chh * .44, { size: 6 + 2 * t, align: 'center', fill: RED, a });
  figure(cw * .38, chh * .88, fs(2.4), PALE, a);
  figure(cw * .62, chh * .88, fs(2.4), GLOW, a);
  text('ONE QUESTION ONLY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“STILL ABOVE GROUND, I SEE…”', fs(3), fs(4.5), { size: 3, a });
}

function sOffer(P) {
  const a = win(P, at('offer', 0), at('offer', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  const cities = [[.2, .4], [.38, .55], [.55, .38], [.7, .55], [.84, .42]];
  const t = ramp(P, at('offer', .2), at('offer', .85));
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i < cities.length - 1; i++) { ctx.moveTo(cw * cities[i][0], chh * cities[i][1]); ctx.lineTo(cw * cities[i + 1][0], chh * cities[i + 1][1]); }
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < cities.length; i++) { const tt = ramp(P, at('offer', .15 + i * .1), at('offer', .3 + i * .1)); dot(cw * cities[i][0], chh * cities[i][1], fs(.9), AMBER, a * tt); }
  text('SPRING 1966 · CAMP PEARY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('INTERNATIONAL SECURITY AGENT', fs(3), fs(4.5), { size: 3, a });
}

function sWarning(P) {
  const a = win(P, at('warning', 0), at('warning', .25), at('josephine', 0), at('josephine', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  const t = ramp(P, at('warning', .2), at('warning', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .28); ctx.lineTo(cw * (.5 + .18 * t), chh * (.28 + .3 * t)); ctx.lineTo(cw * (.5 - .18 * t), chh * (.28 + .3 * t)); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  text('!', cw * .5, chh * .52, { size: 4, align: 'center', fill: RED, a: a * t });
  text('COMMIT NOW, OR WALK AWAY NOW', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A LIFE-LONG COMMITMENT', fs(3), fs(4.5), { size: 3, a });
}

function sJosephine(P) {
  const a = ramp(P, at('josephine', 0), at('josephine', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 13);
  figure(cw * .4, chh * .84, fs(2.6), PALE, a);
  figure(cw * .62, chh * .84, fs(2.6), GLOW, a);
  const t = ramp(P, at('josephine', .25), at('josephine', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * (.62 - .06 * t), chh * .86, cw * .1, chh * .06); ctx.globalAlpha = 1;
  heart(cw * .5, chh * .42, fs(1.6), RED, a * (1 - .5 * t));
  text('ARE YOU GOING TO MARRY LINDA?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('YOU HAVE TO LET LINDA GO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSummer(P); sParallel(P); sLab(P); sMarineland(P); sTolstoy(P); sRussian(P);
  sTest(P); sNassau(P); sRootes(P); sQuestion(P); sOffer(P); sWarning(P); sJosephine(P);
  paperTop(.6);
});
