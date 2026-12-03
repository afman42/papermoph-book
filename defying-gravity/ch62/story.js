/* story.js — Defying Gravity, Chapter 60 "No Need For Formalities": one scene per step, drawn from P alone. */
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
function cane(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .25, y - s * 2.4, s * .5, s * 4.4);
  ctx.fillStyle = '#8a5a3a'; ctx.beginPath(); ctx.arc(x + s * .4, y - s * 2.5, s * .55, 0, 7); ctx.fill();
  ctx.fillStyle = GREY; ctx.fillRect(x - s * .3, y + s * 1.9, s * .6, s * .3); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) ring(x, y - s * 1.4 + i * s * .8, s * .4, AMBER, 1.5, a * .8);
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function heli(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath(); ctx.ellipse(x, y, s * 1.7, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x + s * 1.4, y - s * .15, s * 1.6, s * .2);
  ctx.strokeStyle = PALE; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath(); ctx.moveTo(x - s * 1.8, y - s * .85); ctx.lineTo(x + s * 1.8, y - s * .85); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .1, s * .25, GLOW, a);
}
function plane(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .3, y - s * .3); ctx.lineTo(x + s * .5, y - s * 1.4); ctx.lineTo(x + s * .9, y - s * .3); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 2, y); ctx.lineTo(x - s * 2.7, y - s * .9); ctx.lineTo(x - s * 1.6, y - s * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sAgenda(P) {
  const a = win(P, at('agenda', 0), at('agenda', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  doc(cw * .36, chh * .28, cw * .28, chh * .4, a);
  figure(cw * .5, chh * .9, fs(2.2), AMBER, a);
  text('“EVERYBODY HAS AN AGENDA…”', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('WHY HAVE YOU CONTACTED ME?', fs(3), fs(4.5), { size: 3, a });
}
function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('reverend', 0), at('reverend', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .44, a);
  text('“NO NEED FOR FORMALITIES”', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MARCH 15, 2004 · PAPERMAN', fs(3), fs(4.5), { size: 3, a });
}
function sReverend(P) {
  const a = win(P, at('reverend', 0), at('reverend', .25), at('pepperman', 0), at('pepperman', .25)); if (a <= 0) return;
  bg('#1c2a33', DEEP);
  plane(cw * .44, chh * .52, fs(3), a);
  for (let i = 0; i < 3; i++) dot(cw * (.3 + i * .04), chh * .44, fs(.3), RED, a);
  figure(cw * .72, chh * .86, fs(2.6), PALE, a);
  cane(cw * .78, chh * .62, fs(1.8), a);
  text('BELIZE · A BATTERED CESSNA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ENTER THE REVEREND', fs(3), fs(4.5), { size: 3, a });
}
function sPepperman(P) {
  const a = win(P, at('pepperman', 0), at('pepperman', .25), at('cooper', 0), at('cooper', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 5; i++) { ctx.globalAlpha = a * .5; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * (.12 + i * .16), chh * .2, cw * .1, chh * .06); ctx.globalAlpha = 1; }
  figure(cw * .5, chh * .84, fs(3), AMBER, a);
  const t = ramp(P, at('pepperman', .25), at('pepperman', .85));
  plane(cw * (.2 + .55 * t), chh * .32, fs(1.8), a * t);
  text('FIVE STORIES BELOW GROUND', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PEPPERMAN, ROGUE WARRIOR', fs(3), fs(4.5), { size: 3, a });
}
function sCooper(P) {
  const a = win(P, at('cooper', 0), at('cooper', .25), at('emails', 0), at('emails', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .38, chh * .34, cw * .24, chh * .3); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) dot(cw * (.43 + i * .045), chh * .48, fs(.45), GLOW, a);
  figure(cw * .28, chh * .88, fs(2.4), GLOW, a);
  figure(cw * .72, chh * .88, fs(2.4), GREY, a);
  text('STEELY BLUE EYES, AN AURA OF DANGER', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('ERIC COOPER · SPY DUST', fs(3), fs(4.5), { size: 3, a });
}
function sEmails(P) {
  const a = win(P, at('emails', 0), at('emails', .25), at('cancer', 0), at('cancer', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('emails', .15 + i * .1), at('emails', .3 + i * .1)); if (t <= 0) continue;
    doc(cw * (.16 + i * .12), chh * (.3 + (i % 2) * .16), cw * .09, chh * .12, a * t);
  }
  text('MORE THAN TWO THOUSAND EMAILS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A MAN BELIEVED DEAD', fs(3), fs(4.5), { size: 3, a });
}
function sCancer(P) {
  const a = win(P, at('cancer', 0), at('cancer', .25), at('vision', 0), at('vision', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  waves(chh * .76, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .82, cw, chh * .18); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .9, fs(2.8), GREY, a);
  dot(cw * .82, chh * .2, fs(2.4), AMBER, a * .7);
  text('MAKING THE ROUNDS, SAYING GOODBYE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('CATALINA · MULTIPLE MYELOMA', fs(3), fs(4.5), { size: 3, a });
}
function sVision(P) {
  const a = win(P, at('vision', 0), at('vision', .25), at('father', 0), at('father', .25)); if (a <= 0) return;
  bg('#14101e', DEEP);
  const t = ramp(P, at('vision', .2), at('vision', .85));
  dot(cw * .5, chh * .4, fs(3 + 2 * t), GLOW, a * (.4 + .6 * t));
  figure(cw * .38, chh * .82, fs(2.4), AMBER, a);
  figure(cw * .5, chh * .86, fs(2.4), PALE, a);
  figure(cw * .62, chh * .82, fs(2.4), GLOW, a);
  text('“YOU ARE HEALED · YOU HAVE WORK YET TO DO”', cw / 2, chh * .14, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('ANOTHER DIMENSION', fs(3), fs(4.5), { size: 3, a });
}
function sFather(P) {
  const a = win(P, at('father', 0), at('father', .25), at('courier', 0), at('courier', .25)); if (a <= 0) return;
  bg('#181614', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .4, chh * .32, cw * .2, chh * .34); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .6, fs(2.2), PALE, a);
  text('HARVEY SCHATZKIN, 37 · 1958', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE SAME DISEASE', fs(3), fs(4.5), { size: 3, a });
}
function sCourier(P) {
  const a = win(P, at('courier', 0), at('courier', .25), at('cane', 0), at('cane', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  waves(chh * .82, a);
  figure(cw * .38, chh * .9, fs(2.4), PINK, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a3a'; ctx.fillRect(cw * .48, chh * .62, cw * .14, chh * .12); ctx.globalAlpha = 1;
  text('“TAKE CARE OF DESDEMONA FOR ME”', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A DELIVERY BY COURIER', fs(3), fs(4.5), { size: 3, a });
}
function sCane(P) {
  const a = win(P, at('cane', 0), at('cane', .25), at('redcar', 0), at('redcar', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  cane(cw * .5, chh * .52, fs(2.6), a);
  text('CARVED IVORY · HORN HANDLE', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE THUMP STICK', fs(3), fs(4.5), { size: 3, a });
}
function sRedcar(P) {
  const a = win(P, at('redcar', 0), at('redcar', .25), at('chopper', 0), at('chopper', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .76, cw, chh * .24); ctx.globalAlpha = 1;
  const t = ramp(P, at('redcar', .15), at('redcar', .85));
  car(cw * (.3 + .3 * t), chh * .72, fs(2.6), RED, a);
  car(cw * .18, chh * .72, fs(2.2), '#222222', a);
  car(cw * .84, chh * .72, fs(2.2), '#222222', a);
  dot(cw * (.3 + .3 * t), chh * .6, fs(.5), GLOW, a * t);
  text('“I DON’T DRIVE RED CARS”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE ATHENA TAG', fs(3), fs(4.5), { size: 3, a });
}
function sChopper(P) {
  const a = win(P, at('chopper', 0), at('chopper', .25), at('restaurant', 0), at('restaurant', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  const t = ramp(P, at('chopper', .15), at('chopper', .9));
  heli(cw * (.25 + .45 * t), chh * .4, fs(3), a);
  car(cw * .3, chh * .84, fs(2.2), RED, a);
  text('LEAVING NO TRACE, NOT EVEN A SHADOW', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('HOLLOMAN · A BLACK HELICOPTER', fs(3), fs(4.5), { size: 3, a });
}
function sRestaurant(P) {
  const a = win(P, at('restaurant', 0), at('restaurant', .25), at('pin', 0), at('pin', .25)); if (a <= 0) return;
  bg('#1c1620', DEEP);
  for (let i = 0; i < 4; i++) figure(cw * (.2 + i * .18), chh * .8, fs(2.2), GREY, a * .8);
  figure(cw * .82, chh * .78, fs(2.8), PALE, a);
  const t = ramp(P, at('restaurant', .3), at('restaurant', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .82, chh * .52); ctx.lineTo(cw * .84, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  text('SPOT THE JUNIOR BIRDMEN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“THAT WAS MORGAN”', fs(3), fs(4.5), { size: 3, a });
}
function sPin(P) {
  const a = ramp(P, at('pin', 0), at('pin', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  const t = ramp(P, at('pin', .2), at('pin', .8));
  dot(cw * .5, chh * .42, fs(2.2), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a3a'; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .56, chh * .46); ctx.lineTo(cw * .44, chh * .46); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .92, fs(2.4), GLOW, a);
  waves(chh * .86, a * t);
  text('“I CARRY YOUR DAD’S PIN UNDER MY COLLAR”', cw / 2, chh * .14, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('“YOU ARE ALREADY”', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAgenda(P); sLetter(P); sReverend(P); sPepperman(P); sCooper(P); sEmails(P); sCancer(P);
  sVision(P); sFather(P); sCourier(P); sCane(P); sRedcar(P); sChopper(P); sRestaurant(P); sPin(P);
  paperTop(.6);
});
