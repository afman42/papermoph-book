/* story.js — Defying Gravity, Chapter 27 "A Complete System": one scene per step, drawn from P alone. */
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

function sTug(P) {
  const a = win(P, at('tug', 0), at('tug', .25), at('almy', 0), at('almy', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 3);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('LABORATORY VS. DECK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A TUG-OF-WAR', fs(3), fs(4.5), { size: 3, a });
}

function sAlmy(P) {
  const a = win(P, at('almy', 0), at('almy', .25), at('bureau', 0), at('bureau', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('FIRST CLASS RESEARCH RESULTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CREATIVE INSTINCT', fs(3), fs(4.5), { size: 3, a });
}

function sBureau(P) {
  const a = win(P, at('bureau', 0), at('bureau', .25), at('proposal', 0), at('proposal', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('bureau', .2), at('bureau', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('OR LEAVE THE NAVY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NO SEA DUTY', fs(3), fs(4.5), { size: 3, a });
}

function sProposal(P) {
  const a = win(P, at('proposal', 0), at('proposal', .25), at('model', 0), at('model', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('proposal', .2), at('proposal', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('PROPULSION · PUMPING · FLOW', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AUGUST 5, 1932', fs(3), fs(4.5), { size: 3, a });
}

function sModel(P) {
  const a = win(P, at('model', 0), at('model', .25), at('silent', 0), at('silent', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('model', .2), at('model', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('REACTION INDUCED IN THE WATER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NO PROPELLER, NO MOVING PARTS', fs(3), fs(4.5), { size: 3, a });
}

function sSilent(P) {
  const a = win(P, at('silent', 0), at('silent', .25), at('pump', 0), at('pump', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('silent', .3), at('silent', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('BATTERY ENERGY → MOTION', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ABSOLUTELY NOISELESS', fs(3), fs(4.5), { size: 3, a });
}

function sPump(P) {
  const a = win(P, at('pump', 0), at('pump', .25), at('generator', 0), at('generator', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('A SILENT, NON-CORROSIVE PUMP', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HELD STATIONARY: A PUMP', fs(3), fs(4.5), { size: 3, a });
}

function sGenerator(P) {
  const a = win(P, at('generator', 0), at('generator', .25), at('system', 0), at('system', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('A FLOW METER, PERHAPS MORE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FORCED PAST IT: A GENERATOR', fs(3), fs(4.5), { size: 3, a });
}

function sSystem(P) {
  const a = win(P, at('system', 0), at('system', .25), at('senator', 0), at('senator', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('system', .2), at('system', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('NO MOVING PARTS, NO SOUND', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A COMPLETE SYSTEM', fs(3), fs(4.5), { size: 3, a });
}

function sSenator(P) {
  const a = win(P, at('senator', 0), at('senator', .25), at('bridge', 0), at('bridge', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('senator', .2), at('senator', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('NOT IN THE BEST INTERESTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A SENATOR AND A CONGRESSMAN', fs(3), fs(4.5), { size: 3, a });
}

function sBridge(P) {
  const a = win(P, at('bridge', 0), at('bridge', .25), at('retained', 0), at('retained', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('bridge', .2), at('bridge', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('REPORT TO NORFOLK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ORDERS TO THE USS BRIDGE', fs(3), fs(4.5), { size: 3, a });
}

function sRetained(P) {
  const a = ramp(P, at('retained', 0), at('retained', .3)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('retained', .3), at('retained', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('OF EXTREME IMPORTANCE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AT LAST, TAKEN SERIOUSLY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTug(P); sAlmy(P); sBureau(P); sProposal(P); sModel(P); sSilent(P); sPump(P); sGenerator(P); sSystem(P); sSenator(P); sBridge(P); sRetained(P);
  paperTop(.6);
});
