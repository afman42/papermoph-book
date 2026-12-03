/* story.js — Defying Gravity, Chapter 66 "Hot Town, Summer In The City": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.6, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - s * .35, s * .7, s * .4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function book(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.1, y - s * 1.4, s * 2.2, s * 2.8);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - s * .95, y - s * 1.25, s * 1.9, s * 2.5); ctx.globalAlpha = 1;
}
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * .8, y - s * 1.4, s * 1.6, s * 2.8);
  ctx.fillStyle = GLOW; ctx.fillRect(x - s * .55, y - s * 1, s * 1.1, s * 1.4); ctx.globalAlpha = 1;
}
function sub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(x, y, s * 2.4, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function coat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .9, y - s * 1.4, s * 1.8, s * 2.8);
  ctx.fillStyle = AMBER; ctx.fillRect(x + s * .2, y - s * .8, s * .5, s * .4); ctx.globalAlpha = 1;
}

function sPayphone(P) {
  const a = win(P, at('payphone', 0), at('payphone', .25), at('tula', 0), at('tula', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .46, fs(3), a);
  figure(cw * .5, chh * .88, fs(2.2), PINK, a);
  text('I JUST WANTED TO REMIND YOU. I LOVE YOU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE FARM · CAMP PEARY', fs(3), fs(4.5), { size: 3, a });
}

function sTula(P) {
  const a = win(P, at('tula', 0), at('tula', .25), at('sally', 0), at('sally', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  figure(cw * .42, chh * .84, fs(2.4), PINK, a);
  figure(cw * .6, chh * .84, fs(2.4), AMBER, a);
  text('TULA, FREE UNTIL OCTOBER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A VISIT TO FILL THE VOID', fs(3), fs(4.5), { size: 3, a });
}

function sSally(P) {
  const a = win(P, at('sally', 0), at('sally', .25), at('chauffeur', 0), at('chauffeur', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  dot(cw * .5, chh * .36, fs(2.4), AMBER, a);
  figure(cw * .4, chh * .86, fs(2.2), PALE, a);
  figure(cw * .6, chh * .86, fs(2.2), PINK, a);
  text('THE OLD PRODIGY, DOING WELL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AUNT SALLY · DEVON HORSE SHOW', fs(3), fs(4.5), { size: 3, a });
}

function sChauffeur(P) {
  const a = win(P, at('chauffeur', 0), at('chauffeur', .25), at('elaine', 0), at('elaine', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  car(cw * (.3 + .35 * ramp(P, at('chauffeur', .15), at('chauffeur', .9))), chh * .72, fs(2.8), RED, a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('NOW I KNOW WHAT TAFT FELT LIKE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LINDA, DESIGNATED DRIVER', fs(3), fs(4.5), { size: 3, a });
}

function sElaine(P) {
  const a = win(P, at('elaine', 0), at('elaine', .25), at('nick', 0), at('nick', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  hotel(cw * .5, chh * .48, fs(3), a);
  figure(cw * .42, chh * .88, fs(2), PALE, a);
  figure(cw * .6, chh * .88, fs(2), GLOW, a);
  text('ELAINE AND IAN ARRIVE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JUNE 13 · TOP HONORS, VMI', fs(3), fs(4.5), { size: 3, a });
}

function sNick(P) {
  const a = win(P, at('nick', 0), at('nick', .25), at('massive', 0), at('massive', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  figure(cw * .5, chh * .8, fs(3), AMBER, a);
  fan(cw * .78, chh * .32, fs(1.8), ramp(P, at('nick', .1), at('nick', .95)), a);
  text('THIS IS MY FIRST REAL JOB', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NICK PUSCHECK, BOYISH AND CHARMING', fs(3), fs(4.5), { size: 3, a });
}

function sMassive(P) {
  const a = win(P, at('massive', 0), at('massive', .25), at('storage', 0), at('storage', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  fan(cw * .5, chh * .44, fs(3.6), ramp(P, at('massive', .1), at('massive', .95)), a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('20 WIRE FRAMES · 120 PIECES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IT TAKES UP THE WHOLE WALL', fs(3), fs(4.5), { size: 3, a });
}

function sStorage(P) {
  const a = win(P, at('storage', 0), at('storage', .25), at('nuts', 0), at('nuts', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  doc(cw * .32, chh * .28, cw * .36, chh * .4, a);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('NOT ONE TEST UNTIL IT’S SETTLED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RYAN AND CHRISTY’S · BRYN MAWR', fs(3), fs(4.5), { size: 3, a });
}

function sNuts(P) {
  const a = win(P, at('nuts', 0), at('nuts', .25), at('fox', 0), at('fox', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  phone(cw * .5, chh * .42, fs(2.6), a);
  figure(cw * .5, chh * .86, fs(2.6), RED, a);
  text('THIS HAS EVERYTHING TO DO WITH IT!', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NUTS!', fs(3), fs(4.5), { size: 3, a });
}

function sFox(P) {
  const a = win(P, at('fox', 0), at('fox', .25), at('listen', 0), at('listen', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  figure(cw * .4, chh * .84, fs(2.6), AMBER, a);
  figure(cw * .6, chh * .84, fs(2.2), PINK, a);
  text('GOLDIE KEPT FOX COMPOSED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THAT’S WHAT MY ROLE SEEMS TO BE', fs(3), fs(4.5), { size: 3, a });
}

function sListen(P) {
  const a = win(P, at('listen', 0), at('listen', .25), at('weekend', 0), at('weekend', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  fan(cw * .5, chh * .44, fs(3.4), ramp(P, at('listen', .1), at('listen', .95)), a);
  figure(cw * .38, chh * .88, fs(2), AMBER, a);
  figure(cw * .62, chh * .88, fs(2), PINK, a);
  text('WHAT DID YOU HEAR?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LISTEN UP FOLKS! A NEW AGE IS HERE!', fs(3), fs(4.5), { size: 3, a });
}

function sWeekend(P) {
  const a = win(P, at('weekend', 0), at('weekend', .25), at('lion', 0), at('lion', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  car(cw * .5, chh * .68, fs(2.8), GLOW, a);
  figure(cw * .36, chh * .88, fs(2), PALE, a);
  figure(cw * .64, chh * .88, fs(2), AMBER, a);
  text('THEY LIFTED THE CAR INTO PLACE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MORGAN AND JUAN · THE CLUTCH-LESS VW', fs(3), fs(4.5), { size: 3, a });
}

function sLion(P) {
  const a = win(P, at('lion', 0), at('lion', .25), at('cutlass', 0), at('cutlass', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  dot(cw * .5, chh * .3, fs(1.8), AMBER, a);
  figure(cw * .42, chh * .84, fs(2.4), PINK, a);
  figure(cw * .6, chh * .84, fs(2.4), GLOW, a);
  text('90% BIOLOGICAL · 10% PURE MAGIC', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BESIDE OUR LION', fs(3), fs(4.5), { size: 3, a });
}

function sCutlass(P) {
  const a = ramp(P, at('cutlass', 0), at('cutlass', .3)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .7, a);
  sub(cw * .5, chh * .52, fs(3.2), a);
  figure(cw * .5, chh * .9, fs(2), GREY, a);
  text('MISCELLANEOUS SERVICE FROM THE PIER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('USS CUTLASS · SS-478', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPayphone(P); sTula(P); sSally(P); sChauffeur(P); sElaine(P); sNick(P); sMassive(P); sStorage(P); sNuts(P); sFox(P); sListen(P); sWeekend(P); sLion(P); sCutlass(P);
  paperTop(.6);
});
