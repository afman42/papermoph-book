/* story.js — Defying Gravity, Chapter 25 "“We’Ve Never Heard Of The Guy”": one scene per step, drawn from P alone. */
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

function sPhantom(P) {
  const a = win(P, at('phantom', 0), at('phantom', .25), at('folder', 0), at('folder', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 3);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('MOSTLY NON-EXISTENT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A PHANTOM, A ZEPHYR, A GHOST', fs(3), fs(4.5), { size: 3, a });
}

function sFolder(P) {
  const a = win(P, at('folder', 0), at('folder', .25), at('admirals', 0), at('admirals', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('BEGINNING IN 1931', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE FAMILY ARCHIVES', fs(3), fs(4.5), { size: 3, a });
}

function sAdmirals(P) {
  const a = win(P, at('admirals', 0), at('admirals', .25), at('foia', 0), at('foia', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('admirals', .2), at('admirals', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('INDISPENSABLE / AN ACTUAL BOAT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TWO ADMIRALS ARGUE', fs(3), fs(4.5), { size: 3, a });
}

function sFoia(P) {
  const a = win(P, at('foia', 0), at('foia', .25), at('denied', 0), at('denied', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('foia', .2), at('foia', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('1932–1942, AND POSSIBLY BEYOND', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FOIA, SEPTEMBER 2004', fs(3), fs(4.5), { size: 3, a });
}

function sDenied(P) {
  const a = win(P, at('denied', 0), at('denied', .25), at('appeal', 0), at('appeal', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('denied', .2), at('denied', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('OR ANY OTHER RENDERING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('UNABLE TO FIND ANY RECORD', fs(3), fs(4.5), { size: 3, a });
}

function sAppeal(P) {
  const a = win(P, at('appeal', 0), at('appeal', .25), at('records', 0), at('records', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('appeal', .3), at('appeal', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('FINAL ADMINISTRATIVE ADJUDICATION', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 6, 2004: THE APPEAL', fs(3), fs(4.5), { size: 3, a });
}

function sRecords(P) {
  const a = win(P, at('records', 0), at('records', .25), at('wrongman', 0), at('wrongman', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('A THIN REPORT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE NATIONAL ARCHIVES', fs(3), fs(4.5), { size: 3, a });
}

function sWrongman(P) {
  const a = win(P, at('wrongman', 0), at('wrongman', .25), at('painter', 0), at('painter', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('NOT THE DROID WE WERE LOOKING FOR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE WRONG TOWNSEND BROWN', fs(3), fs(4.5), { size: 3, a });
}

function sPainter(P) {
  const a = win(P, at('painter', 0), at('painter', .25), at('ghost', 0), at('ghost', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('painter', .2), at('painter', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('HE HAS TO BE THERE SOMEWHERE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MS. PAINTER WALKS THE STACKS', fs(3), fs(4.5), { size: 3, a });
}

function sGhost(P) {
  const a = ramp(P, at('ghost', 0), at('ghost', .3)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('ghost', .2), at('ghost', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('CLASSIFIED? IT WOULD NOT BE THERE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WE MIGHT AS WELL CHASE A GHOST', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPhantom(P); sFolder(P); sAdmirals(P); sFoia(P); sDenied(P); sAppeal(P); sRecords(P); sWrongman(P); sPainter(P); sGhost(P);
  paperTop(.6);
});
