/* story.js — Defying Gravity, Chapter 36 "The “Do You Love Me? Panic” Of ‘65": one scene per step, drawn from P alone. */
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
function phone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .9, y - s * 1.4, s * 1.8, s * 2.8);
  ctx.fillStyle = DEEP; ctx.fillRect(x - s * .55, y - s * 1.05, s * 1.1, s * .5);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x - s * .5 + c * s * .38, y - s * .35 + r * s * .4, s * .24, s * .24);
  ctx.globalAlpha = 1;
}
function truck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 2.6, y - s * 1.1, s * 3.2, s * 1.1);
  ctx.fillRect(x + s * .6, y - s * 1.6, s * 1.6, s * 1.6);
  ctx.fillRect(x + s * 2.2, y - s * 1.1, s * .6, s * 1.1);
  ctx.globalAlpha = 1;
  dot(x - s * 1.6, y + s * .15, s * .45, DEEP, a); dot(x + s * 1.6, y + s * .15, s * .45, DEEP, a);
  ring(x - s * 1.6, y + s * .15, s * .45, GREY, 2, a); ring(x + s * 1.6, y + s * .15, s * .45, GREY, 2, a);
}
function envelope(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y + h * .55); ctx.lineTo(x + w, y); ctx.stroke(); ctx.globalAlpha = 1;
}
function heart(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y + s * .9);
  ctx.bezierCurveTo(x - s * 1.6, y - s * .2, x - s * .7, y - s * 1.3, x, y - s * .35);
  ctx.bezierCurveTo(x + s * .7, y - s * 1.3, x + s * 1.6, y - s * .2, x, y + s * .9);
  ctx.fill(); ctx.globalAlpha = 1;
}

function sSpringbreak(P) {
  const a = win(P, at('springbreak', 0), at('springbreak', .25), at('calls', 0), at('calls', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  const t = ramp(P, at('springbreak', .2), at('springbreak', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .7); ctx.quadraticCurveTo(cw * .5, chh * .35, cw * (.15 + .55 * t), chh * .7 - chh * .25 * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .15, chh * .7, fs(.9), PALE, a);
  dot(cw * .7, chh * .45, fs(1.2), AMBER, a * t);
  text('VIRGINIA', cw * .15, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  text('ZANESVILLE', cw * .7, chh * .56, { size: 2.6, align: 'center', fill: AMBER, a: a * t });
  chip('NOT A PLACE — A PERSON', fs(3), fs(4.5), { size: 3, a });
}

function sCalls(P) {
  const a = win(P, at('calls', 0), at('calls', .25), at('mountain', 0), at('mountain', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  phone(cw * .5, chh * .5, fs(3), PALE, a);
  const t = ramp(P, at('calls', .25), at('calls', .85));
  for (let i = 0; i < 2; i++) ring(cw * .5, chh * .5, fs(3.5 + i * 2) * (0.6 + .4 * t), GLOW, 2, a * .7);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('MARCH 11, 1965', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TWO CALLS IN ONE NIGHT', fs(3), fs(4.5), { size: 3, a });
}

function sMountain(P) {
  const a = win(P, at('mountain', 0), at('mountain', .25), at('quarters', 0), at('quarters', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('mountain', .2), at('mountain', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c4a34'; ctx.beginPath();
  ctx.moveTo(cw * (.5 - .3 * t - .1), chh * .78); ctx.lineTo(cw * .5, chh * (.78 - .42 * t)); ctx.lineTo(cw * (.5 + .3 * t + .1), chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .92, fs(2.2), AMBER, a);
  text('NASSAU · THE REMOTE LAB STAYS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE MOUNTAIN IS COMING TO ME', fs(3), fs(4.5), { size: 3, a });
}

function sQuarters(P) {
  const a = win(P, at('quarters', 0), at('quarters', .25), at('gossip', 0), at('gossip', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  phone(cw * .34, chh * .52, fs(2.4), PALE, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('quarters', .2 + i * .08), at('quarters', .35 + i * .08)); if (t <= 0) continue;
    dot(cw * (.58 + (i % 3) * .1), chh * (.4 + Math.floor(i / 3) * .18), fs(1.1), AMBER, a * t);
    ring(cw * (.58 + (i % 3) * .1), chh * (.4 + Math.floor(i / 3) * .18), fs(1.1), '#8a6a1f', 1.5, a * t);
  }
  text('WE COULD TALK UNTIL DAWN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A SACK FULL OF QUARTERS', fs(3), fs(4.5), { size: 3, a });
}

function sGossip(P) {
  const a = win(P, at('gossip', 0), at('gossip', .25), at('truck', 0), at('truck', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  figure(cw * .38, chh * .8, fs(2.6), GREY, a);
  figure(cw * .62, chh * .8, fs(2.6), GREY, a);
  const t = ramp(P, at('gossip', .2), at('gossip', .85));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.44 + i * .06), y = chh * (.42 - i * .05);
    ctx.globalAlpha = a * (.4 + .6 * t); ctx.fillStyle = '#39424d'; ctx.fillRect(x, y, cw * .1, chh * .07); ctx.globalAlpha = 1;
  }
  text('TSK TSK, ISN’T IT TERRIBLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A FEEDING FRENZY', fs(3), fs(4.5), { size: 3, a });
}

function sTruck(P) {
  const a = win(P, at('truck', 0), at('truck', .25), at('motel', 0), at('motel', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP); stars(a, 6);
  const t = ramp(P, at('truck', .2), at('truck', .85));
  truck(cw * (.3 + .25 * t), chh * .62, fs(2.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * (.3 + .25 * t) - fs(6), chh * .62 - fs(3.4), fs(7), fs(.6)); ctx.globalAlpha = 1;
  text('CRIB · BICYCLE · MOTORCYCLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('UNDER A TARP', fs(3), fs(4.5), { size: 3, a });
}

function sMotel(P) {
  const a = win(P, at('motel', 0), at('motel', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  bg('#1c1a14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2a20'; ctx.fillRect(cw * .18, chh * .34, cw * .64, chh * .36); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .44, chh * .46, cw * .12, chh * .24); ctx.globalAlpha = 1;
  truck(cw * .78, chh * .86, fs(1.6), GREY, a);
  figure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('WHAT SINGLE GUY WOULD HAVE A RIDE LIKE THAT?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“ARE YOU REALLY MARRIED?”', fs(3), fs(4.5), { size: 3, a });
}

function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('toobig', 0), at('toobig', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  truck(cw * .5, chh * .62, fs(2.8), PALE, a);
  const t = ramp(P, at('question', .25), at('question', .85));
  heart(cw * .5, chh * .36, fs(1.6 + .8 * t), RED, a);
  figure(cw * .42, chh * .9, fs(2.2), AMBER, a);
  figure(cw * .58, chh * .9, fs(2.2), GLOW, a);
  text('8:30 · IN BY NINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CAN I TELL YOU THAT I LOVE YOU?', fs(3), fs(4.5), { size: 3, a });
}

function sToobig(P) {
  const a = win(P, at('toobig', 0), at('toobig', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const t = ramp(P, at('toobig', .2), at('toobig', .85));
  heart(cw * .5, chh * .42, fs(2.4), RED, a * (1 - .5 * t));
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .47, chh * .42); ctx.lineTo(cw * .53, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * (.42 - .08 * t), chh * .88, fs(2.2), AMBER, a);
  figure(cw * .58, chh * .88, fs(2.2), GLOW, a);
  text('GOOD NIGHT. SEE YOU IN NASSAU.', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TOO BIG A WORD', fs(3), fs(4.5), { size: 3, a });
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('explain', 0), at('explain', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .42, a);
  const t = ramp(P, at('letter', .3), at('letter', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let x = 0; x <= cw * .8; x += 8) { const yy = chh * .82 + Math.sin(x * .05 + t * 3) * fs(.5); x === 0 ? ctx.moveTo(cw * .1 + x, yy) : ctx.lineTo(cw * .1 + x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('PULL MYSELF OUT OF THE WATER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A FRESH STACK OF QUARTERS', fs(3), fs(4.5), { size: 3, a });
}

function sExplain(P) {
  const a = win(P, at('explain', 0), at('explain', .25), at('reply', 0), at('reply', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  envelope(cw * .3, chh * .36, cw * .4, chh * .26, a);
  const t = ramp(P, at('explain', .3), at('explain', .85));
  heart(cw * .5, chh * .49, fs(1.2 + .5 * t), RED, a);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('DEAR MORGAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IT JUST DOESN’T FIT MY SOUL', fs(3), fs(4.5), { size: 3, a });
}

function sReply(P) {
  const a = win(P, at('reply', 0), at('reply', .25), at('panic', 0), at('panic', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .42, a);
  const t = ramp(P, at('reply', .3), at('reply', .85));
  text('?', cw * .5, chh * .5, { size: 5 + 2 * t, align: 'center', fill: GLOW, a: a * t });
  figure(cw * .5, chh * .88, fs(2.2), GLOW, a);
  text('WRITE BACK?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WILL THAT MAKE ALL OF THIS GO AWAY?', fs(3), fs(4.5), { size: 3, a });
}

function sPanic(P) {
  const a = ramp(P, at('panic', 0), at('panic', .3)); if (a <= 0) return;
  bg('#14201a', DEEP);
  envelope(cw * .28, chh * .34, cw * .44, chh * .28, a);
  const t = ramp(P, at('panic', .25), at('panic', .85));
  heart(cw * .5, chh * .48, fs(1.4 + .6 * t), RED, a);
  figure(cw * .42, chh * .9, fs(2.2), AMBER, a);
  figure(cw * .58, chh * .9, fs(2.2), GLOW, a);
  text('LATE APRIL · AIR MAIL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IGNORING IT WOULD HAVE MEANT LOSING YOU', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSpringbreak(P); sCalls(P); sMountain(P); sQuarters(P); sGossip(P); sTruck(P);
  sMotel(P); sQuestion(P); sToobig(P); sLetter(P); sExplain(P); sReply(P); sPanic(P);
  paperTop(.6);
});
